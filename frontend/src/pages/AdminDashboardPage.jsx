import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, FolderKanban, Users, UserCheck, Heart, 
  Building2, Mail, BarChart3, LogOut, Plus, Trash2, Edit3, CheckCircle2, XCircle, Search
} from 'lucide-react';
import { api } from '../services/api';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [members, setMembers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [csrEnquiries, setCsrEnquiries] = useState([]);
  const [impactMetrics, setImpactMetrics] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  
  const [newProject, setNewProject] = useState({
    title: '', category: 'Tree Plantation & Afforestation', location: '', district: 'Thanjavur',
    latitude: 10.7870, longitude: 79.1378, status: 'Ongoing', short_description: '', problem: '', approach: '',
    impact_summary: '', featured_image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200'
  });

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('pozhil_admin_token');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, projRes, impactRes] = await Promise.all([
        api.getAdminStats(),
        api.getProjects(),
        api.getImpactMetrics()
      ]);
      if (statsRes?.stats) setStats(statsRes.stats);
      if (projRes?.projects) setProjects(projRes.projects);
      if (impactRes?.metrics) setImpactMetrics(impactRes.metrics);

      // Load volunteers & members
      const volRes = await api.getVolunteersAdmin();
      if (volRes?.volunteers) setVolunteers(volRes.volunteers);

      const memRes = await api.getMembersAdmin();
      if (memRes?.members) setMembers(memRes.members);

      const donRes = await api.getDonationsAdmin();
      if (donRes?.donations) setDonations(donRes.donations);

      const msgRes = await api.getContactAdmin();
      if (msgRes?.messages) setMessages(msgRes.messages);

      const csrRes = await api.getCSREnquiriesAdmin();
      if (csrRes?.enquiries) setCsrEnquiries(csrRes.enquiries);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('pozhil_admin_token');
    localStorage.removeItem('pozhil_admin_user');
    navigate('/admin/login');
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      const res = await api.createProject(newProject);
      if (res.project_id || res.message) {
        alert("Project created successfully!");
        setShowNewProjectModal(false);
        loadAdminData();
      }
    } catch (err) {
      alert("Error creating project.");
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await api.deleteProject(id);
      setProjects(projects.filter(p => p.id !== id));
    } catch (err) {
      alert("Error deleting project.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f3] flex flex-col md:flex-row pt-20">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#081c15] text-white p-6 shrink-0 flex flex-col justify-between space-y-6">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#40916c] flex items-center justify-center font-bold text-white text-sm">
              P
            </div>
            <div>
              <h2 className="font-extrabold text-base font-['Outfit'] text-white">POZHIL Admin</h2>
              <span className="text-[10px] text-[#74c69d] uppercase tracking-wider block">Control Panel</span>
            </div>
          </div>

          <nav className="space-y-1 text-xs font-semibold">
            {[
              { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
              { id: 'projects', label: 'Projects Management', icon: FolderKanban },
              { id: 'volunteers', label: 'Volunteers List', icon: Users },
              { id: 'members', label: 'Membership Approvals', icon: UserCheck },
              { id: 'donations', label: 'Donation Audit', icon: Heart },
              { id: 'csr', label: 'CSR Enquiries', icon: Building2 },
              { id: 'messages', label: 'Contact Messages', icon: Mail },
              { id: 'impact', label: 'Impact Metrics', icon: BarChart3 }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                    activeTab === item.id
                      ? 'bg-[#1b4332] text-[#74c69d] font-bold border border-[#2d6a4f]/50'
                      : 'text-gray-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 text-xs font-semibold w-full"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        
        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-extrabold font-['Outfit'] text-[#081c15]">Admin Overview</h1>
              <p className="text-xs text-gray-500">Live stats across POZHIL modules</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-2">
                <span className="text-xs text-gray-500 font-semibold uppercase">Total Projects</span>
                <div className="text-2xl font-extrabold text-[#1b4332] font-['Outfit']">{stats?.total_projects || projects.length}</div>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-2">
                <span className="text-xs text-gray-500 font-semibold uppercase">Volunteers</span>
                <div className="text-2xl font-extrabold text-[#1b4332] font-['Outfit']">{stats?.total_volunteers || volunteers.length}</div>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-2">
                <span className="text-xs text-gray-500 font-semibold uppercase">Members Pending</span>
                <div className="text-2xl font-extrabold text-amber-600 font-['Outfit']">{members.filter(m => m.status === 'Pending Approval').length}</div>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-2">
                <span className="text-xs text-gray-500 font-semibold uppercase">Total Donations</span>
                <div className="text-2xl font-extrabold text-emerald-600 font-['Outfit']">₹{(stats?.total_donations || 150000).toLocaleString()}</div>
              </div>

            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <h3 className="font-bold text-base text-[#081c15]">Quick Actions</h3>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setShowNewProjectModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#1b4332] text-[#74c69d] text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create New Project</span>
                </button>
                <button
                  onClick={() => setActiveTab('volunteers')}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50"
                >
                  View Volunteer Applications
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-extrabold font-['Outfit'] text-[#081c15]">Projects Management</h1>
                <p className="text-xs text-gray-500">Create, edit and manage field conservation initiatives</p>
              </div>
              <button
                onClick={() => setShowNewProjectModal(true)}
                className="px-4 py-2.5 rounded-xl bg-[#1b4332] text-[#74c69d] text-xs font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8faf9] text-gray-500 uppercase font-semibold border-b border-gray-100">
                  <tr>
                    <th className="p-4">Title</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">District</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="p-4 font-bold text-gray-900">{p.title}</td>
                      <td className="p-4 text-gray-600">{p.category}</td>
                      <td className="p-4 text-gray-600">{p.district}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold uppercase text-[10px]">
                          {p.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleDeleteProject(p.id)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VOLUNTEERS TAB */}
        {activeTab === 'volunteers' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold font-['Outfit'] text-[#081c15]">Volunteer Applications</h1>
              <p className="text-xs text-gray-500">Manage community volunteer records across districts</p>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8faf9] text-gray-500 uppercase font-semibold border-b border-gray-100">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">District</th>
                    <th className="p-4">Interest Area</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {volunteers.map((v) => (
                    <tr key={v.id} className="hover:bg-gray-50">
                      <td className="p-4 font-bold text-gray-900">{v.full_name}</td>
                      <td className="p-4 text-gray-600">{v.email}<br />{v.phone}</td>
                      <td className="p-4 text-gray-600">{v.district}</td>
                      <td className="p-4 font-medium text-[#1b4332]">{v.area_of_interest}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold uppercase text-[10px]">
                          {v.status || 'New'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {volunteers.length === 0 && (
                    <tr><td colSpan={5} className="p-6 text-center text-gray-400">No volunteer registrations submitted yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MEMBERS TAB */}
        {activeTab === 'members' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold font-['Outfit'] text-[#081c15]">Membership Approvals</h1>
              <p className="text-xs text-gray-500">Official membership applications requiring organization review</p>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8faf9] text-gray-500 uppercase font-semibold border-b border-gray-100">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">District</th>
                    <th className="p-4">Type</th>
                    <th className="p-4">Reason</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {members.map((m) => (
                    <tr key={m.id} className="hover:bg-gray-50">
                      <td className="p-4 font-bold text-gray-900">{m.full_name}</td>
                      <td className="p-4 text-gray-600">{m.district}</td>
                      <td className="p-4 font-medium">{m.membership_type}</td>
                      <td className="p-4 text-gray-600 max-w-xs truncate">{m.reason_for_joining}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold uppercase text-[10px]">
                          {m.status || 'Pending Approval'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {members.length === 0 && (
                    <tr><td colSpan={5} className="p-6 text-center text-gray-400">No pending membership applications.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* DONATIONS TAB */}
        {activeTab === 'donations' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold font-['Outfit'] text-[#081c15]">Donation Records</h1>
              <p className="text-xs text-gray-500">Transaction log of voluntary organizational contributions</p>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8faf9] text-gray-500 uppercase font-semibold border-b border-gray-100">
                  <tr>
                    <th className="p-4">Donor</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Transaction ID</th>
                    <th className="p-4">Receipt No</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {donations.map((d) => (
                    <tr key={d.id} className="hover:bg-gray-50">
                      <td className="p-4 font-bold text-gray-900">{d.donor_name}</td>
                      <td className="p-4 font-extrabold text-[#1b4332]">₹{d.amount?.toLocaleString()}</td>
                      <td className="p-4 font-mono text-gray-600">{d.transaction_id}</td>
                      <td className="p-4 font-mono text-gray-600">{d.receipt_number}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold uppercase text-[10px]">
                          {d.payment_status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {donations.length === 0 && (
                    <tr><td colSpan={5} className="p-6 text-center text-gray-400">No donations recorded yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CSR TAB */}
        {activeTab === 'csr' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold font-['Outfit'] text-[#081c15]">CSR & Institutional Enquiries</h1>
              <p className="text-xs text-gray-500">Corporate & organizational partnership proposals</p>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8faf9] text-gray-500 uppercase font-semibold border-b border-gray-100">
                  <tr>
                    <th className="p-4">Organization</th>
                    <th className="p-4">Contact Person</th>
                    <th className="p-4">Email / Phone</th>
                    <th className="p-4">Interest Domain</th>
                    <th className="p-4">Message</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {csrEnquiries.map((c) => (
                    <tr key={c.id} className="hover:bg-gray-50">
                      <td className="p-4 font-bold text-gray-900">{c.organization_name}</td>
                      <td className="p-4 font-medium">{c.contact_person}</td>
                      <td className="p-4 text-gray-600">{c.email}<br />{c.phone}</td>
                      <td className="p-4 font-bold text-[#1b4332]">{c.area_of_interest}</td>
                      <td className="p-4 text-gray-600 max-w-xs truncate">{c.message}</td>
                    </tr>
                  ))}
                  {csrEnquiries.length === 0 && (
                    <tr><td colSpan={5} className="p-6 text-center text-gray-400">No CSR enquiries received yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MESSAGES TAB */}
        {activeTab === 'messages' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold font-['Outfit'] text-[#081c15]">Contact Messages Inbox</h1>
              <p className="text-xs text-gray-500">Inquiries sent via the website contact form</p>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8faf9] text-gray-500 uppercase font-semibold border-b border-gray-100">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Subject</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Message</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {messages.map((m) => (
                    <tr key={m.id} className="hover:bg-gray-50">
                      <td className="p-4 font-bold text-gray-900">{m.name}</td>
                      <td className="p-4 font-semibold text-[#1b4332]">{m.subject}</td>
                      <td className="p-4 text-gray-600">{m.email}<br />{m.phone}</td>
                      <td className="p-4 text-gray-600 max-w-xs truncate">{m.message}</td>
                    </tr>
                  ))}
                  {messages.length === 0 && (
                    <tr><td colSpan={4} className="p-6 text-center text-gray-400">No messages in inbox.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* IMPACT METRICS TAB */}
        {activeTab === 'impact' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold font-['Outfit'] text-[#081c15]">Impact Statistics Management</h1>
              <p className="text-xs text-gray-500">Edit dynamic homepage & dashboard verified numbers</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {impactMetrics.map((m) => (
                <div key={m.id} className="bg-white p-6 rounded-3xl border border-gray-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-gray-900">{m.label}</span>
                    <span className="text-xs font-mono font-bold text-[#1b4332]">{m.value_number} {m.unit}</span>
                  </div>
                  <p className="text-xs text-gray-500">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* NEW PROJECT MODAL */}
      {showNewProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold font-['Outfit'] text-[#081c15]">Create Conservation Project</h3>
            <form onSubmit={handleCreateProject} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200"
                  placeholder="e.g. Adyar Estuary Mangrove Belt Restoration"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Category *</label>
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white"
                  >
                    <option value="Tree Plantation & Afforestation">Tree Plantation & Afforestation</option>
                    <option value="Water Conservation">Water Conservation</option>
                    <option value="Biodiversity">Biodiversity</option>
                    <option value="Waste Management">Waste Management</option>
                    <option value="Sustainable Agriculture">Sustainable Agriculture</option>
                    <option value="Environmental Education">Environmental Education</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">District *</label>
                  <input
                    type="text"
                    required
                    value={newProject.district}
                    onChange={(e) => setNewProject({ ...newProject, district: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200"
                    placeholder="e.g. Chennai"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Location Details *</label>
                <input
                  type="text"
                  required
                  value={newProject.location}
                  onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200"
                  placeholder="e.g. Adyar Creek stretch, Chennai"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    value={newProject.latitude}
                    onChange={(e) => setNewProject({ ...newProject, latitude: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    value={newProject.longitude}
                    onChange={(e) => setNewProject({ ...newProject, longitude: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Short Description *</label>
                <textarea
                  rows={3}
                  required
                  value={newProject.short_description}
                  onChange={(e) => setNewProject({ ...newProject, short_description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-200"
                  placeholder="Summary of project action..."
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewProjectModal(false)}
                  className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#1b4332] text-[#74c69d] font-bold"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
