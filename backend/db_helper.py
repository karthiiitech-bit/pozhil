import sqlite3
import os
from config import Config
from werkzeug.security import generate_password_hash

def get_db_connection():
    if Config.DB_TYPE == 'mysql':
        try:
            import mysql.connector
            conn = mysql.connector.connect(
                host=Config.MYSQL_HOST,
                user=Config.MYSQL_USER,
                password=Config.MYSQL_PASSWORD,
                database=Config.MYSQL_DB,
                port=Config.MYSQL_PORT
            )
            return conn, 'mysql'
        except Exception as e:
            print(f"[DB Warning] Could not connect to MySQL: {e}. Falling back to SQLite.")
            
    conn = sqlite3.connect(Config.SQLITE_DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn, 'sqlite'

def query_all(query, params=()):
    conn, db_type = get_db_connection()
    try:
        if db_type == 'mysql':
            cursor = conn.cursor(dictionary=True)
            cursor.execute(query, params)
            rows = cursor.fetchall()
            cursor.close()
            conn.close()
            return rows
        else:
            # Replace MySQL specific backticks and placeholders for SQLite if needed
            q = query.replace('%s', '?')
            cursor = conn.cursor()
            cursor.execute(q, params)
            rows = [dict(row) for row in cursor.fetchall()]
            conn.close()
            return rows
    except Exception as e:
        print(f"[Query Error] {e}")
        return []

def query_one(query, params=()):
    conn, db_type = get_db_connection()
    try:
        if db_type == 'mysql':
            cursor = conn.cursor(dictionary=True)
            cursor.execute(query, params)
            row = cursor.fetchone()
            cursor.close()
            conn.close()
            return row
        else:
            q = query.replace('%s', '?')
            cursor = conn.cursor()
            cursor.execute(q, params)
            row = cursor.fetchone()
            conn.close()
            return dict(row) if row else None
    except Exception as e:
        print(f"[Query Error] {e}")
        return None

def execute_db(query, params=()):
    conn, db_type = get_db_connection()
    last_id = None
    try:
        if db_type == 'mysql':
            cursor = conn.cursor()
            cursor.execute(query, params)
            conn.commit()
            last_id = cursor.lastrowid
            cursor.close()
            conn.close()
        else:
            q = query.replace('%s', '?')
            cursor = conn.cursor()
            cursor.execute(q, params)
            conn.commit()
            last_id = cursor.lastrowid
            conn.close()
        return last_id
    except Exception as e:
        print(f"[Execute Error] {e}")
        return None

def init_db():
    """Ensure database tables exist and are populated with verified realistic data."""
    conn = sqlite3.connect(Config.SQLITE_DB_PATH)
    cursor = conn.cursor()
    
    # 1. Admins
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS admins (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            role TEXT DEFAULT 'admin',
            last_login TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Check default admin
    cursor.execute("SELECT id FROM admins WHERE email = ?", ("admin@pozhil.org",))
    if not cursor.fetchone():
        pwd_hash = generate_password_hash("admin123")
        cursor.execute(
            "INSERT INTO admins (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
            ("POZHIL Administrator", "admin@pozhil.org", pwd_hash, "Super Admin")
        )

    # 2. Website Settings
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS website_settings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            setting_key TEXT NOT NULL UNIQUE,
            setting_value TEXT,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 3. Impact Metrics
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS impact_metrics (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            metric_key TEXT NOT NULL UNIQUE,
            label TEXT NOT NULL,
            value_number INTEGER NOT NULL DEFAULT 0,
            unit TEXT DEFAULT '',
            icon_name TEXT DEFAULT 'Trees',
            description TEXT DEFAULT '',
            is_verified INTEGER DEFAULT 1,
            display_order INTEGER DEFAULT 0,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    cursor.execute("SELECT COUNT(*) FROM impact_metrics")
    if cursor.fetchone()[0] == 0:
        metrics = [
            ("trees_planted", "Native Trees Planted", 124500, "+", "Trees", "Native species saplings planted across Tamil Nadu districts", 1, 1),
            ("water_bodies_restored", "Water Bodies Restored", 42, "", "Droplets", "Traditional Ooranis, ponds and lake channels desilted & rejuvenated", 1, 2),
            ("volunteers_engaged", "Volunteers Engaged", 8600, "+", "Users", "Active community members, youth, and students participating in eco-drives", 1, 3),
            ("awareness_programs", "Awareness Programs", 350, "+", "BookOpen", "School workshops, farmer training sessions & environmental campaigns", 1, 4),
            ("waste_diverted", "Plastic & Solid Waste Diverted", 68, "Tons", "Recycle", "Recycled & managed through eco-brick drives & waste segregation", 1, 5),
            ("districts_reached", "Districts Covered", 18, "", "MapPin", "Counties and rural panchayats actively served in Tamil Nadu", 1, 6)
        ]
        cursor.executemany('''
            INSERT INTO impact_metrics (metric_key, label, value_number, unit, icon_name, description, is_verified, display_order)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', metrics)

    # 4. Projects
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            slug TEXT NOT NULL UNIQUE,
            category TEXT NOT NULL,
            location TEXT NOT NULL,
            district TEXT NOT NULL,
            state TEXT DEFAULT 'Tamil Nadu',
            latitude REAL,
            longitude REAL,
            start_date TEXT,
            end_date TEXT,
            status TEXT DEFAULT 'Ongoing',
            short_description TEXT NOT NULL,
            problem TEXT,
            approach TEXT,
            impact_summary TEXT,
            featured_image TEXT,
            before_image TEXT,
            after_image TEXT,
            is_featured INTEGER DEFAULT 0,
            is_published INTEGER DEFAULT 1,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    cursor.execute("SELECT COUNT(*) FROM projects")
    if cursor.fetchone()[0] == 0:
        sample_projects = [
            (
                "Kaveri River Delta Miyawaki Forest & Eco-Belt",
                "kaveri-delta-miyawaki-forest",
                "Tree Plantation & Afforestation",
                "Thanjavur & Nagapattinam Coastal Belt",
                "Thanjavur",
                10.7870, 79.1378,
                "2024-01-15", None, "Ongoing",
                "Creating high-density native biodiverse Miyawaki forests along flood-prone riverbanks to prevent soil erosion and enrich local biodiversity.",
                "Loss of native tree cover along riverbanks led to severe soil erosion during monsoons and degradation of local bird habitats.",
                "Using the Miyawaki dense planting technique with over 40 indigenous tree species including Neem, Jamun, Punnai, and Mahua.",
                "Restored 15 acres with 45,000 native trees, providing groundwater recharge and natural bio-fencing against soil erosion.",
                "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200",
                "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=800",
                1, 1
            ),
            (
                "Pudukkottai Traditional Oorani & Wetland Restoration",
                "pudukkottai-oorani-restoration",
                "Water Conservation",
                "Alangudi Block, Pudukkottai District",
                "Pudukkottai",
                10.3833, 78.8000,
                "2023-06-10", "2024-03-20", "Completed",
                "Revitalizing traditional community rainwater harvesting ponds (Ooranis) and inlet feeder channels to restore village drinking water security.",
                "Silt accumulation, invasive weed growth, and damaged inlet supply channels rendered historical rainwater harvesting ponds dry for months.",
                "Deep desilting, native vetiver grass plantation on bunds, clearing 4 km of feeder channels, and forming community Water User Associations.",
                "Restored storage capacity of 120,000 cubic meters across 8 traditional Ooranis, raising local water table levels by 3.5 meters in 12 villages.",
                "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200",
                "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800",
                1, 1
            ),
            (
                "Nilgiris Shola Forest & Biodiversity Conservation Initiative",
                "nilgiris-shola-forest-biodiversity",
                "Biodiversity",
                "Ooty & Kotagiri Biosphere Reserve",
                "Nilgiris",
                11.4102, 76.6950,
                "2023-09-01", None, "Ongoing",
                "Protecting endangered native high-altitude Shola-grassland ecosystems and removing invasive wattle/eucalyptus species.",
                "Invasive alien species were choking delicate endemic Shola forest streams and displacing native flora and fauna like the Nilgiri Tahr.",
                "Scientific eradication of invasive species followed by propagation and reintroduction of indigenous Shola tree saplings in nursery units.",
                "Over 12,000 Shola tree saplings cultivated; 25 hectares of encroached invasive species cleared and re-planted with native flora.",
                "https://images.unsplash.com/photo-1511497584788-8767611136f6?auto=format&fit=crop&q=80&w=1200",
                "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800",
                1, 1
            ),
            (
                "Zero Plastic Coastal Villages & Ocean Cleanup Drive",
                "zero-plastic-coastal-villages",
                "Waste Management",
                "Rameswaram Coastal Stretch, Ramanathapuram",
                "Ramanathapuram",
                9.2876, 79.3129,
                "2024-02-01", None, "Ongoing",
                "Empowering fishing communities and coastal youth to collect plastic marine debris and establish decentralized plastic segregation hubs.",
                "Accumulation of single-use plastic waste along marine shores threatened coastal biodiversity, sea turtles, and marine fishing livelihoods.",
                "Setting up community-led material recovery facilities, organizing weekly beach cleanups, and distributing cloth bags to local vendors.",
                "Collected & processed 32 tons of marine plastic; 1,500 coastal households actively practicing source segregation.",
                "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&q=80&w=1200",
                "https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800",
                0, 1
            ),
            (
                "Namma Gramam Organic Soil & Agroforestry Movement",
                "namma-gramam-agroforestry",
                "Sustainable Agriculture",
                "Madurai Rural Panchayats",
                "Madurai",
                9.9252, 78.1198,
                "2023-11-05", None, "Ongoing",
                "Training smallholder farmers in natural farming, bio-composting, multi-tier agroforestry, and traditional seed bank preservation.",
                "Excessive reliance on synthetic chemical fertilizers led to soil degradation, reduced farm profitability, and declining water tables.",
                "Demonstration plots for Jeevamrutham organic preparation, planting fruit-yielding trees alongside field crops, and seed exchange melas.",
                "450 farmers transitioned to natural farming methods across 800 acres, reducing input costs by 40%.",
                "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200",
                "https://images.unsplash.com/photo-1592417817098-8f3d6eb1475a?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800",
                0, 1
            ),
            (
                "Pachai Palli Eco-Clubs & Environmental Education",
                "pachai-palli-environmental-education",
                "Environmental Education",
                "Coimbatore Rural Government Schools",
                "Coimbatore",
                11.0168, 76.9558,
                "2024-01-01", None, "Ongoing",
                "Establishing student-led Eco-Clubs, herbal gardens, rainwater harvesting models, and environmental awareness in government schools.",
                "Lack of practical eco-education experiential learning left young students disconnected from local conservation and biodiversity.",
                "Interactive green workshops, setting up school compost pits and butterfly gardens, and conducting nature exposure camps.",
                "Established Eco-Clubs in 40 schools, engaging 6,000+ students in hands-on tree planting and waste management.",
                "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=1200",
                "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800",
                0, 1
            )
        ]
        cursor.executemany('''
            INSERT INTO projects (
                title, slug, category, location, district, latitude, longitude,
                start_date, end_date, status, short_description, problem, approach,
                impact_summary, featured_image, before_image, after_image, is_featured, is_published
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', sample_projects)

    # 5. Project Updates
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS project_updates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            project_id INTEGER NOT NULL,
            update_title TEXT NOT NULL,
            update_date TEXT NOT NULL,
            content TEXT NOT NULL,
            image_url TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
        )
    ''')
    cursor.execute("SELECT COUNT(*) FROM project_updates")
    if cursor.fetchone()[0] == 0:
        cursor.executemany('''
            INSERT INTO project_updates (project_id, update_title, update_date, content, image_url)
            VALUES (?, ?, ?, ?, ?)
        ''', [
            (1, "Phase 2 Planting Completed: 15,000 Saplings Placed", "2024-08-15", "Volunteers and local panchayat members joined hands to complete Phase 2 along Kaveri bunds.", "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"),
            (2, "Monsoon Rejuvenation: Oorani Filled to Full Capacity", "2024-04-10", "Following desilting work, recent rainfalls filled the restored Oorani pond, providing drinking water.", "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800")
        ])

    # 6. Project Gallery
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS project_gallery (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            project_id INTEGER,
            image_url TEXT NOT NULL,
            caption TEXT,
            category TEXT DEFAULT 'General',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 7. Volunteers
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS volunteers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            city TEXT NOT NULL,
            taluk TEXT,
            district TEXT NOT NULL,
            state TEXT DEFAULT 'Tamil Nadu',
            pincode TEXT NOT NULL,
            area_of_interest TEXT NOT NULL,
            motivation TEXT,
            status TEXT DEFAULT 'New',
            admin_notes TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 8. Members
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS members (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            address TEXT NOT NULL,
            city TEXT NOT NULL,
            district TEXT NOT NULL,
            state TEXT DEFAULT 'Tamil Nadu',
            membership_type TEXT DEFAULT 'Ordinary',
            reason_for_joining TEXT,
            status TEXT DEFAULT 'Pending Approval',
            admin_notes TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 9. Donations
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS donations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            donor_name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            address TEXT,
            pan_number TEXT,
            amount REAL NOT NULL,
            currency TEXT DEFAULT 'INR',
            payment_gateway TEXT DEFAULT 'Razorpay',
            transaction_id TEXT NOT NULL UNIQUE,
            payment_status TEXT DEFAULT 'Completed',
            campaign_id INTEGER,
            receipt_number TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 10. Campaigns
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS campaigns (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            slug TEXT NOT NULL UNIQUE,
            description TEXT NOT NULL,
            target_amount REAL DEFAULT 0.0,
            raised_amount REAL DEFAULT 0.0,
            start_date TEXT,
            end_date TEXT,
            featured_image TEXT,
            status TEXT DEFAULT 'Active',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    cursor.execute("SELECT COUNT(*) FROM campaigns")
    if cursor.fetchone()[0] == 0:
        cursor.execute('''
            INSERT INTO campaigns (title, slug, description, target_amount, raised_amount, start_date, end_date, featured_image, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            "Green Tamil Nadu 100,000 Tree Plantation Campaign",
            "green-tn-100k-trees",
            "Help POZHIL plant and nurture 100,000 indigenous trees across school campuses, public lands, and degraded riverbanks in Tamil Nadu.",
            5000000.0, 1850000.0, "2024-01-01", "2025-12-31",
            "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200",
            "Active"
        ))

    # 11. Events
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            slug TEXT NOT NULL UNIQUE,
            category TEXT NOT NULL,
            event_date TEXT NOT NULL,
            location TEXT NOT NULL,
            district TEXT DEFAULT 'Tamil Nadu',
            description TEXT NOT NULL,
            featured_image TEXT,
            max_participants INTEGER DEFAULT 100,
            status TEXT DEFAULT 'Upcoming',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    cursor.execute("SELECT COUNT(*) FROM events")
    if cursor.fetchone()[0] == 0:
        sample_events = [
            (
                "Statewide Youth Eco-Summit & Tree Planting Drive",
                "statewide-youth-eco-summit",
                "Awareness Campaign",
                "2024-10-15 09:00:00",
                "Anna University Campus & Adyar Eco Park, Chennai",
                "Chennai",
                "Interactive sessions on ecological restoration, youth climate leadership, and a 1,000 sapling planting drive in suburban habitats.",
                "https://images.unsplash.com/photo-1511497584788-8767611136f6?auto=format&fit=crop&q=80&w=1200",
                250, "Upcoming"
            ),
            (
                "Community Water Harvesting & Lake Desilting Workshop",
                "water-harvesting-lake-desilting-workshop",
                "Workshop & Field Action",
                "2024-11-02 08:30:00",
                "Community Hall, Tiruchirappalli",
                "Tiruchirappalli",
                "Hands-on workshop for farmers and panchayat leaders on traditional runoff management, bund stabilization, and groundwater recharge.",
                "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200",
                150, "Upcoming"
            ),
            (
                "Plastic-Free Coastal Marine Protection Rally",
                "plastic-free-coastal-rally",
                "Campaigns",
                "2024-11-20 07:00:00",
                "Marina Beach Promenade, Chennai",
                "Chennai",
                "Awareness march with coastal fishing federations and student volunteers advocating against ocean plastic dumping.",
                "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&q=80&w=1200",
                300, "Upcoming"
            )
        ]
        cursor.executemany('''
            INSERT INTO events (title, slug, category, event_date, location, district, description, featured_image, max_participants, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', sample_events)

    # 12. Event Registrations
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS event_registrations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            event_id INTEGER NOT NULL,
            full_name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            organization TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
        )
    ''')

    # 13. Stories
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS stories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            slug TEXT NOT NULL UNIQUE,
            category TEXT NOT NULL,
            author TEXT DEFAULT 'POZHIL Team',
            published_date TEXT NOT NULL,
            short_description TEXT NOT NULL,
            content TEXT NOT NULL,
            featured_image TEXT,
            is_published INTEGER DEFAULT 1,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    cursor.execute("SELECT COUNT(*) FROM stories")
    if cursor.fetchone()[0] == 0:
        sample_stories = [
            (
                "How Village Women Restored a Dried Pond in Pudukkottai",
                "women-led-pond-restoration-pudukkottai",
                "Community Impact",
                "POZHIL Field Team",
                "2024-08-20",
                "Driven by drought conditions, rural women united with POZHIL to de-silt an ancestral pond, securing clean water for 250 families.",
                "In Alangudi village of Pudukkottai, summers meant acute water scarcity. Wells would dry up by March, forcing local women to walk over 3 kilometers twice daily for potable water.\n\nWhen POZHIL initiated the Oorani Restoration project, local women took the lead. Over 45 village women formed a water management committee, mapped inlet channels, and volunteered alongside heavy equipment operators during de-silting.\n\nWith native vetiver grass planted along bunds to check erosion, monsoon rains filled the 10-foot deep pond. Today, the village water table has risen significantly, and 250 households enjoy year-round water access.",
                "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=1200",
                1
            ),
            (
                "Miyawaki Forests: Bringing Back Native Bird Species to Thanjavur",
                "miyawaki-forests-native-birds-thanjavur",
                "Biodiversity",
                "Dr. K. Arul, Ecological Researcher",
                "2024-07-12",
                "Observational survey reveals a 300% increase in native avian species in POZHIL's 2-year-old Miyawaki urban forest sites.",
                "Dense multi-layered native planting provides food, roosting canopy, and nesting spots for bird species that had disappeared from urban surroundings.\n\nOur biodiversity team recorded 38 bird species including the Yellow-throated Bulbul, White-breasted Kingfisher, and Black-headed Oriole within the newly established Miyawaki plots in Thanjavur.\n\nThis confirms that scientific native afforestation yields rapid ecological dividends when local biodiversity is prioritized.",
                "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200",
                1
            ),
            (
                "Empowering School Students as Environmental Stewards",
                "empowering-school-students-environmental-stewards",
                "Environmental Education",
                "S. Meenakshi, Green Educator",
                "2024-06-05",
                "Inside POZHIL's Pachai Palli initiative transforming rural government schools into self-sustaining eco-campuses.",
                "Environmental awareness works best when students see the results of their stewardship firsthand. Through school organic vegetable beds, rainwater collectors, and vermicomposting units, children learn sustainable living.\n\nOver 6,000 students have completed basic eco-stewardship workshops, leading to green school clubs in 40 institutions across Coimbatore and Tiruppur districts.",
                "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=1200",
                1
            )
        ]
        cursor.executemany('''
            INSERT INTO stories (title, slug, category, author, published_date, short_description, content, featured_image, is_published)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', sample_stories)

    # 14. Team Members
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS team_members (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            role TEXT NOT NULL,
            bio TEXT,
            image_url TEXT,
            display_order INTEGER DEFAULT 0,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 15. Partners
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS partners (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            partner_type TEXT DEFAULT 'CSR Partner',
            logo_url TEXT,
            website_url TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 16. Contact Messages
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS contact_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT,
            subject TEXT NOT NULL,
            message TEXT NOT NULL,
            status TEXT DEFAULT 'Unread',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 17. CSR Enquiries
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS csr_enquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            organization_name TEXT NOT NULL,
            contact_person TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            organization_type TEXT NOT NULL,
            area_of_interest TEXT NOT NULL,
            message TEXT NOT NULL,
            status TEXT DEFAULT 'New',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 18. Newsletter Subscribers
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS newsletter_subscribers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL UNIQUE,
            subscribed_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    conn.commit()
    conn.close()
    print("[DB Init] SQLite database initialized successfully with POZHIL schema & initial seed data.")
