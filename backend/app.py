from flask import Flask, request, jsonify
from flask_cors import CORS
from config import Config
from db_helper import init_db, query_all, query_one, execute_db
from werkzeug.security import check_password_hash, generate_password_hash
import jwt
import datetime
import os
import re

app = Flask(__name__)
app.config.from_object(Config)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Ensure DB initialized
init_db()

# Ensure Upload folder exists
os.makedirs(Config.UPLOAD_FOLDER, exist_ok=True)

# Helper function to generate slug
def slugify(text):
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[\s_-]+', '-', text)
    return text.strip('-')

# Auth Decorator
def token_required(f):
    def decorator(*args, **kwargs):
        token = None
        auth_header = request.headers.get('Authorization')
        if auth_header and auth_header.startswith('Bearer '):
            token = auth_header.split(' ')[1]
            
        if not token:
            return jsonify({'message': 'Authorization token required'}), 401
            
        try:
            data = jwt.decode(token, Config.JWT_SECRET, algorithms=['HS256'])
            admin = query_one("SELECT id, name, email, role FROM admins WHERE id = ?", (data['admin_id'],))
            if not admin:
                return jsonify({'message': 'Invalid token user'}), 401
            request.current_admin = admin
        except Exception as e:
            return jsonify({'message': 'Token invalid or expired', 'error': str(e)}), 401
            
        return f(*args, **kwargs)
    decorator.__name__ = f.__name__
    return decorator

# ================= AUTH API =================

@app.route('/api/auth/login', methods=['POST'])
def admin_login():
    data = request.get_json() or {}
    email = data.get('email', '').strip()
    password = data.get('password', '').strip()
    
    if not email or not password:
        return jsonify({'message': 'Email and password are required'}), 400
        
    admin = query_one("SELECT * FROM admins WHERE email = ?", (email,))
    if not admin:
        return jsonify({'message': 'Invalid credentials'}), 401
        
    if not check_password_hash(admin['password_hash'], password):
        return jsonify({'message': 'Invalid credentials'}), 401
        
    # Update last login
    now_str = datetime.datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S')
    execute_db("UPDATE admins SET last_login = ? WHERE id = ?", (now_str, admin['id']))
    
    # Generate JWT
    payload = {
        'admin_id': admin['id'],
        'email': admin['email'],
        'exp': datetime.datetime.utcnow() + datetime.timedelta(days=7)
    }
    token = jwt.encode(payload, Config.JWT_SECRET, algorithm='HS256')
    
    return jsonify({
        'message': 'Login successful',
        'token': token,
        'admin': {
            'id': admin['id'],
            'name': admin['name'],
            'email': admin['email'],
            'role': admin['role']
        }
    })

@app.route('/api/auth/me', methods=['GET'])
@token_required
def get_current_admin():
    return jsonify({'admin': request.current_admin})

# ================= IMPACT METRICS API =================

@app.route('/api/impact', methods=['GET'])
def get_impact_metrics():
    metrics = query_all("SELECT * FROM impact_metrics ORDER BY display_order ASC")
    return jsonify({'metrics': metrics})

@app.route('/api/impact/<int:metric_id>', methods=['PUT'])
@token_required
def update_impact_metric(metric_id):
    data = request.get_json() or {}
    val = data.get('value_number')
    label = data.get('label')
    unit = data.get('unit', '')
    desc = data.get('description', '')
    
    execute_db('''
        UPDATE impact_metrics
        SET value_number = ?, label = ?, unit = ?, description = ?
        WHERE id = ?
    ''', (val, label, unit, desc, metric_id))
    
    return jsonify({'message': 'Impact metric updated successfully'})

# ================= PROJECTS API =================

@app.route('/api/projects', methods=['GET'])
def get_projects():
    category = request.args.get('category')
    status = request.args.get('status')
    featured = request.args.get('featured')
    
    sql = "SELECT * FROM projects WHERE is_published = 1"
    params = []
    
    if category:
        sql += " AND category = ?"
        params.append(category)
    if status:
        sql += " AND status = ?"
        params.append(status)
    if featured:
        sql += " AND is_featured = 1"
        
    sql += " ORDER BY id DESC"
    projects = query_all(sql, params)
    return jsonify({'projects': projects})

@app.route('/api/projects/admin/all', methods=['GET'])
@token_required
def get_all_projects_admin():
    projects = query_all("SELECT * FROM projects ORDER BY id DESC")
    return jsonify({'projects': projects})

@app.route('/api/projects/<slug_or_id>', methods=['GET'])
def get_project_detail(slug_or_id):
    if slug_or_id.isdigit():
        project = query_one("SELECT * FROM projects WHERE id = ?", (int(slug_or_id),))
    else:
        project = query_one("SELECT * FROM projects WHERE slug = ?", (slug_or_id,))
        
    if not project:
        return jsonify({'message': 'Project not found'}), 404
        
    updates = query_all("SELECT * FROM project_updates WHERE project_id = ? ORDER BY update_date DESC", (project['id'],))
    gallery = query_all("SELECT * FROM project_gallery WHERE project_id = ?", (project['id'],))
    related = query_all("SELECT id, title, slug, category, location, featured_image FROM projects WHERE category = ? AND id != ? LIMIT 3", (project['category'], project['id']))
    
    return jsonify({
        'project': project,
        'updates': updates,
        'gallery': gallery,
        'related': related
    })

@app.route('/api/projects', methods=['POST'])
@token_required
def create_project():
    data = request.get_json() or {}
    title = data.get('title', '').strip()
    category = data.get('category', '').strip()
    location = data.get('location', '').strip()
    district = data.get('district', '').strip()
    short_desc = data.get('short_description', '').strip()
    
    if not title or not category or not location or not district:
        return jsonify({'message': 'Title, category, location and district are required'}), 400
        
    slug = slugify(title)
    # Check slug collision
    existing = query_one("SELECT id FROM projects WHERE slug = ?", (slug,))
    if existing:
        slug = f"{slug}-{int(datetime.datetime.utcnow().timestamp())}"
        
    lat = data.get('latitude')
    lng = data.get('longitude')
    status = data.get('status', 'Ongoing')
    problem = data.get('problem', '')
    approach = data.get('approach', '')
    impact_summary = data.get('impact_summary', '')
    featured_img = data.get('featured_image', 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200')
    before_img = data.get('before_image')
    after_img = data.get('after_image')
    is_featured = 1 if data.get('is_featured') else 0
    is_published = 1 if data.get('is_published', True) else 0
    
    project_id = execute_db('''
        INSERT INTO projects (
            title, slug, category, location, district, state, latitude, longitude,
            start_date, status, short_description, problem, approach, impact_summary,
            featured_image, before_image, after_image, is_featured, is_published
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        title, slug, category, location, district, 'Tamil Nadu', lat, lng,
        data.get('start_date'), status, short_desc, problem, approach, impact_summary,
        featured_img, before_img, after_img, is_featured, is_published
    ))
    
    return jsonify({'message': 'Project created successfully', 'project_id': project_id, 'slug': slug}), 201

@app.route('/api/projects/<int:project_id>', methods=['PUT'])
@token_required
def update_project(project_id):
    data = request.get_json() or {}
    project = query_one("SELECT * FROM projects WHERE id = ?", (project_id,))
    if not project:
        return jsonify({'message': 'Project not found'}), 404
        
    title = data.get('title', project['title'])
    category = data.get('category', project['category'])
    location = data.get('location', project['location'])
    district = data.get('district', project['district'])
    short_desc = data.get('short_description', project['short_description'])
    status = data.get('status', project['status'])
    problem = data.get('problem', project['problem'])
    approach = data.get('approach', project['approach'])
    impact_summary = data.get('impact_summary', project['impact_summary'])
    featured_img = data.get('featured_image', project['featured_image'])
    before_img = data.get('before_image', project['before_image'])
    after_img = data.get('after_image', project['after_image'])
    is_featured = 1 if data.get('is_featured') else 0
    is_published = 1 if data.get('is_published') else 0
    lat = data.get('latitude', project['latitude'])
    lng = data.get('longitude', project['longitude'])
    
    execute_db('''
        UPDATE projects SET
            title = ?, category = ?, location = ?, district = ?, latitude = ?, longitude = ?,
            status = ?, short_description = ?, problem = ?, approach = ?, impact_summary = ?,
            featured_image = ?, before_image = ?, after_image = ?, is_featured = ?, is_published = ?
        WHERE id = ?
    ''', (
        title, category, location, district, lat, lng,
        status, short_desc, problem, approach, impact_summary,
        featured_img, before_img, after_img, is_featured, is_published, project_id
    ))
    
    return jsonify({'message': 'Project updated successfully'})

@app.route('/api/projects/<int:project_id>', methods=['DELETE'])
@token_required
def delete_project(project_id):
    execute_db("DELETE FROM projects WHERE id = ?", (project_id,))
    return jsonify({'message': 'Project deleted successfully'})

# ================= STORIES API =================

@app.route('/api/stories', methods=['GET'])
def get_stories():
    category = request.args.get('category')
    sql = "SELECT * FROM stories WHERE is_published = 1"
    params = []
    if category:
        sql += " AND category = ?"
        params.append(category)
    sql += " ORDER BY published_date DESC"
    stories = query_all(sql, params)
    return jsonify({'stories': stories})

@app.route('/api/stories/<slug_or_id>', methods=['GET'])
def get_story_detail(slug_or_id):
    if slug_or_id.isdigit():
        story = query_one("SELECT * FROM stories WHERE id = ?", (int(slug_or_id),))
    else:
        story = query_one("SELECT * FROM stories WHERE slug = ?", (slug_or_id,))
    if not story:
        return jsonify({'message': 'Story not found'}), 404
        
    related = query_all("SELECT id, title, slug, category, published_date, featured_image FROM stories WHERE id != ? LIMIT 3", (story['id'],))
    return jsonify({'story': story, 'related': related})

@app.route('/api/stories', methods=['POST'])
@token_required
def create_story():
    data = request.get_json() or {}
    title = data.get('title', '').strip()
    category = data.get('category', '').strip()
    short_desc = data.get('short_description', '').strip()
    content = data.get('content', '').strip()
    
    if not title or not content:
        return jsonify({'message': 'Title and content are required'}), 400
        
    slug = slugify(title)
    pub_date = data.get('published_date', datetime.date.today().isoformat())
    author = data.get('author', 'POZHIL Team')
    img = data.get('featured_image', 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200')
    
    story_id = execute_db('''
        INSERT INTO stories (title, slug, category, author, published_date, short_description, content, featured_image, is_published)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
    ''', (title, slug, category, author, pub_date, short_desc, content, img))
    
    return jsonify({'message': 'Story created successfully', 'story_id': story_id, 'slug': slug}), 201

# ================= EVENTS API =================

@app.route('/api/events', methods=['GET'])
def get_events():
    events = query_all("SELECT * FROM events ORDER BY event_date ASC")
    return jsonify({'events': events})

@app.route('/api/events/<slug_or_id>', methods=['GET'])
def get_event_detail(slug_or_id):
    if slug_or_id.isdigit():
        evt = query_one("SELECT * FROM events WHERE id = ?", (int(slug_or_id),))
    else:
        evt = query_one("SELECT * FROM events WHERE slug = ?", (slug_or_id,))
    if not evt:
        return jsonify({'message': 'Event not found'}), 404
    return jsonify({'event': evt})

@app.route('/api/events/<int:event_id>/register', methods=['POST'])
def register_event(event_id):
    data = request.get_json() or {}
    name = data.get('full_name', '').strip()
    email = data.get('email', '').strip()
    phone = data.get('phone', '').strip()
    org = data.get('organization', '').strip()
    
    if not name or not email or not phone:
        return jsonify({'message': 'Full name, email and phone are required'}), 400
        
    evt = query_one("SELECT * FROM events WHERE id = ?", (event_id,))
    if not evt:
        return jsonify({'message': 'Event not found'}), 404
        
    reg_id = execute_db('''
        INSERT INTO event_registrations (event_id, full_name, email, phone, organization)
        VALUES (?, ?, ?, ?, ?)
    ''', (event_id, name, email, phone, org))
    
    return jsonify({'message': 'Successfully registered for event!', 'registration_id': reg_id}), 201

@app.route('/api/events', methods=['POST'])
@token_required
def create_event():
    data = request.get_json() or {}
    title = data.get('title', '').strip()
    category = data.get('category', 'Awareness').strip()
    evt_date = data.get('event_date', '').strip()
    location = data.get('location', '').strip()
    desc = data.get('description', '').strip()
    
    if not title or not evt_date or not location:
        return jsonify({'message': 'Title, date and location are required'}), 400
        
    slug = slugify(title)
    img = data.get('featured_image', 'https://images.unsplash.com/photo-1511497584788-8767611136f6?auto=format&fit=crop&q=80&w=1200')
    
    evt_id = execute_db('''
        INSERT INTO events (title, slug, category, event_date, location, district, description, featured_image, max_participants, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Upcoming')
    ''', (title, slug, category, evt_date, location, data.get('district', 'Tamil Nadu'), desc, img, data.get('max_participants', 100)))
    
    return jsonify({'message': 'Event created successfully', 'event_id': evt_id, 'slug': slug}), 201

# ================= VOLUNTEER API =================

@app.route('/api/volunteers', methods=['POST'])
def register_volunteer():
    data = request.get_json() or {}
    name = data.get('full_name', '').strip()
    email = data.get('email', '').strip()
    phone = data.get('phone', '').strip()
    city = data.get('city', '').strip()
    taluk = data.get('taluk', '').strip()
    district = data.get('district', '').strip()
    pincode = data.get('pincode', '').strip()
    interest = data.get('area_of_interest', '').strip()
    motivation = data.get('motivation', '').strip()
    
    if not name or not email or not phone or not city or not district or not interest:
        return jsonify({'message': 'Required fields missing'}), 400
        
    vol_id = execute_db('''
        INSERT INTO volunteers (full_name, email, phone, city, taluk, district, pincode, area_of_interest, motivation, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')
    ''', (name, email, phone, city, taluk, district, pincode, interest, motivation))
    
    return jsonify({'message': 'Thank you! Your volunteer application has been submitted successfully.', 'volunteer_id': vol_id}), 201

@app.route('/api/volunteers', methods=['GET'])
@token_required
def get_volunteers_admin():
    volunteers = query_all("SELECT * FROM volunteers ORDER BY id DESC")
    return jsonify({'volunteers': volunteers})

@app.route('/api/volunteers/<int:vol_id>/status', methods=['PUT'])
@token_required
def update_volunteer_status(vol_id):
    data = request.get_json() or {}
    status = data.get('status')
    notes = data.get('admin_notes', '')
    
    execute_db("UPDATE volunteers SET status = ?, admin_notes = ? WHERE id = ?", (status, notes, vol_id))
    return jsonify({'message': 'Volunteer status updated'})

# ================= MEMBERSHIP API =================

@app.route('/api/members', methods=['POST'])
def register_member():
    data = request.get_json() or {}
    name = data.get('full_name', '').strip()
    email = data.get('email', '').strip()
    phone = data.get('phone', '').strip()
    address = data.get('address', '').strip()
    city = data.get('city', '').strip()
    district = data.get('district', '').strip()
    m_type = data.get('membership_type', 'Ordinary').strip()
    reason = data.get('reason_for_joining', '').strip()
    
    if not name or not email or not phone or not address or not city or not district:
        return jsonify({'message': 'Please fill all required membership details'}), 400
        
    member_id = execute_db('''
        INSERT INTO members (full_name, email, phone, address, city, district, state, membership_type, reason_for_joining, status)
        VALUES (?, ?, ?, ?, ?, ?, 'Tamil Nadu', ?, ?, 'Pending Approval')
    ''', (name, email, phone, address, city, district, m_type, reason))
    
    return jsonify({
        'message': 'Membership application received! It is pending official approval by the organization.',
        'member_id': member_id
    }), 201

@app.route('/api/members', methods=['GET'])
@token_required
def get_members_admin():
    members = query_all("SELECT * FROM members ORDER BY id DESC")
    return jsonify({'members': members})

@app.route('/api/members/<int:member_id>/status', methods=['PUT'])
@token_required
def update_member_status(member_id):
    data = request.get_json() or {}
    status = data.get('status')
    notes = data.get('admin_notes', '')
    
    execute_db("UPDATE members SET status = ?, admin_notes = ? WHERE id = ?", (status, notes, member_id))
    return jsonify({'message': 'Member status updated'})

# ================= DONATION API =================

@app.route('/api/donations', methods=['POST'])
def process_donation():
    data = request.get_json() or {}
    name = data.get('donor_name', '').strip()
    email = data.get('email', '').strip()
    phone = data.get('phone', '').strip()
    amount = float(data.get('amount', 0))
    address = data.get('address', '')
    pan = data.get('pan_number', '')
    
    if not name or not email or not phone or amount <= 0:
        return jsonify({'message': 'Donor details and valid amount are required'}), 400
        
    # Generate mock transaction ID & receipt number
    tx_id = f"POZHIL-TXN-{int(datetime.datetime.utcnow().timestamp())}"
    rcpt_no = f"PZH-RCPT-{int(datetime.datetime.utcnow().timestamp())}"
    
    donation_id = execute_db('''
        INSERT INTO donations (donor_name, email, phone, address, pan_number, amount, currency, payment_gateway, transaction_id, payment_status, receipt_number)
        VALUES (?, ?, ?, ?, ?, ?, 'INR', 'Razorpay', ?, 'Completed', ?)
    ''', (name, email, phone, address, pan, amount, tx_id, rcpt_no))
    
    return jsonify({
        'message': 'Donation transaction completed successfully. Thank you for supporting POZHIL!',
        'donation_id': donation_id,
        'transaction_id': tx_id,
        'receipt_number': rcpt_no,
        'amount': amount,
        'donor_name': name,
        'email': email,
        'date': datetime.date.today().isoformat()
    }), 201

@app.route('/api/donations', methods=['GET'])
@token_required
def get_donations_admin():
    donations = query_all("SELECT * FROM donations ORDER BY id DESC")
    return jsonify({'donations': donations})

# ================= CONTACT & CSR API =================

@app.route('/api/contact', methods=['POST'])
def submit_contact():
    data = request.get_json() or {}
    name = data.get('name', '').strip()
    email = data.get('email', '').strip()
    phone = data.get('phone', '').strip()
    subject = data.get('subject', '').strip()
    message = data.get('message', '').strip()
    
    if not name or not email or not subject or not message:
        return jsonify({'message': 'Please fill all required fields'}), 400
        
    msg_id = execute_db('''
        INSERT INTO contact_messages (name, email, phone, subject, message, status)
        VALUES (?, ?, ?, ?, ?, 'Unread')
    ''', (name, email, phone, subject, message))
    
    return jsonify({'message': 'Your message has been sent to POZHIL team. We will get back to you soon!', 'id': msg_id}), 201

@app.route('/api/contact', methods=['GET'])
@token_required
def get_contact_messages():
    msgs = query_all("SELECT * FROM contact_messages ORDER BY id DESC")
    return jsonify({'messages': msgs})

@app.route('/api/csr-enquiry', methods=['POST'])
def submit_csr_enquiry():
    data = request.get_json() or {}
    org_name = data.get('organization_name', '').strip()
    contact_person = data.get('contact_person', '').strip()
    email = data.get('email', '').strip()
    phone = data.get('phone', '').strip()
    org_type = data.get('organization_type', '').strip()
    area = data.get('area_of_interest', '').strip()
    msg = data.get('message', '').strip()
    
    if not org_name or not contact_person or not email or not phone:
        return jsonify({'message': 'Please fill all required partnership fields'}), 400
        
    enquiry_id = execute_db('''
        INSERT INTO csr_enquiries (organization_name, contact_person, email, phone, organization_type, area_of_interest, message, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'New')
    ''', (org_name, contact_person, email, phone, org_type, area, msg))
    
    return jsonify({'message': 'Thank you! Your partnership enquiry has been submitted. Our CSR team will reach out promptly.', 'id': enquiry_id}), 201

@app.route('/api/csr-enquiry', methods=['GET'])
@token_required
def get_csr_enquiries_admin():
    enquiries = query_all("SELECT * FROM csr_enquiries ORDER BY id DESC")
    return jsonify({'enquiries': enquiries})

@app.route('/api/newsletter', methods=['POST'])
def subscribe_newsletter():
    data = request.get_json() or {}
    email = data.get('email', '').strip()
    if not email:
        return jsonify({'message': 'Valid email required'}), 400
    try:
        execute_db("INSERT INTO newsletter_subscribers (email) VALUES (?)", (email,))
        return jsonify({'message': 'Thank you for subscribing to POZHIL green updates!'})
    except Exception:
        return jsonify({'message': 'You are already subscribed!'})

# ================= GALLERY API =================

@app.route('/api/gallery', methods=['GET'])
def get_gallery():
    category = request.args.get('category')
    sql = "SELECT * FROM project_gallery"
    params = []
    if category and category != 'All':
        sql += " WHERE category = ?"
        params.append(category)
    sql += " ORDER BY id DESC"
    gallery = query_all(sql, params)
    return jsonify({'gallery': gallery})

@app.route('/api/gallery', methods=['POST'])
@token_required
def add_gallery_photo():
    data = request.get_json() or {}
    url = data.get('image_url', '').strip()
    caption = data.get('caption', '')
    category = data.get('category', 'General')
    project_id = data.get('project_id')
    
    if not url:
        return jsonify({'message': 'Image URL is required'}), 400
        
    img_id = execute_db("INSERT INTO project_gallery (project_id, image_url, caption, category) VALUES (?, ?, ?, ?)", (project_id, url, caption, category))
    return jsonify({'message': 'Image added to gallery', 'id': img_id}), 201

# ================= ADMIN STATS API =================

@app.route('/api/admin/stats', methods=['GET'])
@token_required
def get_admin_dashboard_stats():
    projects_count = query_one("SELECT COUNT(*) as count FROM projects")['count']
    volunteers_count = query_one("SELECT COUNT(*) as count FROM volunteers")['count']
    members_count = query_one("SELECT COUNT(*) as count FROM members")['count']
    donations_sum = query_one("SELECT SUM(amount) as total FROM donations WHERE payment_status = 'Completed'")['total'] or 0
    events_count = query_one("SELECT COUNT(*) as count FROM events")['count']
    stories_count = query_one("SELECT COUNT(*) as count FROM stories")['count']
    contact_count = query_one("SELECT COUNT(*) as count FROM contact_messages WHERE status = 'Unread'")['count']
    csr_count = query_one("SELECT COUNT(*) as count FROM csr_enquiries WHERE status = 'New'")['count']
    
    return jsonify({
        'stats': {
            'total_projects': projects_count,
            'total_volunteers': volunteers_count,
            'total_members': members_count,
            'total_donations': donations_sum,
            'total_events': events_count,
            'total_stories': stories_count,
            'unread_contacts': contact_count,
            'new_csr_enquiries': csr_count
        }
    })

if __name__ == '__main__':
    print("Starting POZHIL Flask REST API Server on http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)
