'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Save, Upload, Plus, Trash2, Edit3, Lock, Eye, EyeOff } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  description: string;
  image: string;
}

interface TeamMember {
  id: string;
  name: string;
  position: string;
  image: string;
}

interface Stats {
  projectsCompleted: number;
  yearsExperience: number;
  happyClients: number;
  successRate: number;
}

interface ContactInfo {
  address: string;
  phone: string;
  email: string;
}

interface SocialLinks {
  facebook: string;
  instagram: string;
  twitter: string;
  youtube: string;
  behance: string;
}

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('projects');
  
  // Admin credentials (in a real app, this would be handled by a backend)
  const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
  };
  
  // Sample data - in real app, this would come from a database
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      title: 'Modern Villa Residence',
      category: 'Residential',
      location: 'California',
      year: '2024',
      description: 'A stunning contemporary villa featuring clean lines and sustainable materials.',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'
    }
  ]);

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Alex Rodriguez',
      position: 'Principal Architect',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg'
    }
  ]);

  const [stats, setStats] = useState<Stats>({
    projectsCompleted: 150,
    yearsExperience: 12,
    happyClients: 200,
    successRate: 95
  });

  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    address: '123 Design Street, Suite 456, New York, NY 10001',
    phone: '+1 (555) 123-4567',
    email: 'info@26asdesign.com'
  });

  const [socialLinks, setSocialLinks] = useState<SocialLinks>({
    facebook: 'https://facebook.com/26asdesign',
    instagram: 'https://instagram.com/26asdesign',
    twitter: 'https://twitter.com/26asdesign',
    youtube: 'https://youtube.com/@26asdesign',
    behance: 'https://behance.net/26asdesign'
  });

  const [newProject, setNewProject] = useState<Omit<Project, 'id'>>({
    title: '',
    category: '',
    location: '',
    year: '',
    description: '',
    image: ''
  });

  const [newTeamMember, setNewTeamMember] = useState<Omit<TeamMember, 'id'>>({
    name: '',
    position: '',
    image: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    
    if (loginData.username === ADMIN_CREDENTIALS.username && 
        loginData.password === ADMIN_CREDENTIALS.password) {
      setIsAuthenticated(true);
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginData({ username: '', password: '' });
    setLoginError('');
  };

  const handleAddProject = () => {
    if (newProject.title && newProject.category) {
      setProjects([...projects, { ...newProject, id: Date.now().toString() }]);
      setNewProject({ title: '', category: '', location: '', year: '', description: '', image: '' });
      alert('Project added successfully!');
    }
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
    alert('Project deleted successfully!');
  };

  const handleAddTeamMember = () => {
    if (newTeamMember.name && newTeamMember.position) {
      setTeamMembers([...teamMembers, { ...newTeamMember, id: Date.now().toString() }]);
      setNewTeamMember({ name: '', position: '', image: '' });
      alert('Team member added successfully!');
    }
  };

  const handleDeleteTeamMember = (id: string) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id));
    alert('Team member deleted successfully!');
  };

  const handleSaveStats = () => {
    alert('Statistics updated successfully!');
  };

  const handleSaveContactInfo = () => {
    alert('Contact information updated successfully!');
  };

  const handleSaveSocialLinks = () => {
    alert('Social media links updated successfully!');
  };

  // Login Form
  if (!isAuthenticated) {
    return (
      <>
        <Navigation />
        <main className="pt-24 min-h-screen bg-black text-white flex items-center justify-center">
          <div className="max-w-md w-full mx-4">
            <div className="bg-gray-900 p-8 rounded-lg shadow-2xl border border-yellow-400/20">
              <div className="text-center mb-8">
                <Lock className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h1 className="text-3xl font-light text-yellow-400 mb-2">Admin Login</h1>
                <p className="text-gray-400">Enter your credentials to access the admin panel</p>
              </div>
              
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    value={loginData.username}
                    onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors text-white"
                    placeholder="Enter username"
                  />
                </div>
                
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      required
                      className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors text-white pr-12"
                      placeholder="Enter password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                
                {loginError && (
                  <div className="text-red-400 text-sm text-center bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                    {loginError}
                  </div>
                )}
                
                <button
                  type="submit"
                  className="w-full bg-yellow-400 text-black px-6 py-3 rounded-lg font-medium hover:bg-yellow-500 transition-colors flex items-center justify-center space-x-2"
                >
                  <Lock className="w-5 h-5" />
                  <span>Login to Admin Panel</span>
                </button>
              </form>
              
              <div className="mt-6 text-center text-sm text-gray-400">
                <p>Demo Credentials:</p>
                <p>Username: <span className="text-yellow-400">admin</span></p>
                <p>Password: <span className="text-yellow-400">admin123</span></p>
              </div>
            </div>
          </div>
        </main>
      </>
    );
  }

  const tabs = [
    { id: 'projects', label: 'Projects' },
    { id: 'team', label: 'Team Members' },
    { id: 'stats', label: 'Statistics' },
    { id: 'contact', label: 'Contact Info' },
    { id: 'social', label: 'Social Media' }
  ];

  return (
    <>
      <Navigation />
      <main className="pt-24 min-h-screen bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-light mb-4 text-yellow-400">Admin Panel</h1>
              <p className="text-gray-300">Manage your website content and settings</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-gray-700 mb-8">
            <nav className="flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-yellow-400 text-yellow-400'
                      : 'border-transparent text-gray-300 hover:text-white hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="space-y-8">
              <div className="bg-gray-900 p-6 rounded-lg">
                <h2 className="text-2xl font-medium mb-6 text-yellow-400">Add New Project</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Project Title"
                    value={newProject.title}
                    onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  >
                    <option value="">Select Category</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Location"
                    value={newProject.location}
                    onChange={(e) => setNewProject({...newProject, location: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                  <input
                    type="text"
                    placeholder="Year"
                    value={newProject.year}
                    onChange={(e) => setNewProject({...newProject, year: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                  <input
                    type="url"
                    placeholder="Image URL"
                    value={newProject.image}
                    onChange={(e) => setNewProject({...newProject, image: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                  <textarea
                    placeholder="Project Description"
                    value={newProject.description}
                    onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white resize-none"
                    rows={3}
                  />
                </div>
                <button
                  onClick={handleAddProject}
                  className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded-lg font-medium flex items-center space-x-2 hover:bg-yellow-500"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add Project</span>
                </button>
              </div>

              <div className="bg-gray-900 p-6 rounded-lg">
                <h2 className="text-2xl font-medium mb-6 text-yellow-400">Existing Projects</h2>
                <div className="space-y-4">
                  {projects.map((project) => (
                    <div key={project.id} className="flex items-center justify-between p-4 bg-black rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img src={project.image} alt={project.title} className="w-16 h-16 object-cover rounded" />
                        <div>
                          <h3 className="font-medium text-white">{project.title}</h3>
                          <p className="text-gray-400">{project.category} • {project.location}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteProject(project.id)}
                        className="text-red-400 hover:text-red-300 p-2"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Team Members Tab */}
          {activeTab === 'team' && (
            <div className="space-y-8">
              <div className="bg-gray-900 p-6 rounded-lg">
                <h2 className="text-2xl font-medium mb-6 text-yellow-400">Add New Team Member</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={newTeamMember.name}
                    onChange={(e) => setNewTeamMember({...newTeamMember, name: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                  <input
                    type="text"
                    placeholder="Position"
                    value={newTeamMember.position}
                    onChange={(e) => setNewTeamMember({...newTeamMember, position: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                  <input
                    type="url"
                    placeholder="Profile Image URL"
                    value={newTeamMember.image}
                    onChange={(e) => setNewTeamMember({...newTeamMember, image: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white md:col-span-2"
                  />
                </div>
                <button
                  onClick={handleAddTeamMember}
                  className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded-lg font-medium flex items-center space-x-2 hover:bg-yellow-500"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add Team Member</span>
                </button>
              </div>

              <div className="bg-gray-900 p-6 rounded-lg">
                <h2 className="text-2xl font-medium mb-6 text-yellow-400">Team Members</h2>
                <div className="space-y-4">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-4 bg-black rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img src={member.image} alt={member.name} className="w-16 h-16 object-cover rounded-full" />
                        <div>
                          <h3 className="font-medium text-white">{member.name}</h3>
                          <p className="text-gray-400">{member.position}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteTeamMember(member.id)}
                        className="text-red-400 hover:text-red-300 p-2"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Statistics Tab */}
          {activeTab === 'stats' && (
            <div className="bg-gray-900 p-6 rounded-lg">
              <h2 className="text-2xl font-medium mb-6 text-yellow-400">Update Statistics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Projects Completed</label>
                  <input
                    type="number"
                    value={stats.projectsCompleted}
                    onChange={(e) => setStats({...stats, projectsCompleted: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Years Experience</label>
                  <input
                    type="number"
                    value={stats.yearsExperience}
                    onChange={(e) => setStats({...stats, yearsExperience: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Happy Clients</label>
                  <input
                    type="number"
                    value={stats.happyClients}
                    onChange={(e) => setStats({...stats, happyClients: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Success Rate (%)</label>
                  <input
                    type="number"
                    max="100"
                    value={stats.successRate}
                    onChange={(e) => setStats({...stats, successRate: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
              </div>
              <button
                onClick={handleSaveStats}
                className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded-lg font-medium flex items-center space-x-2 hover:bg-yellow-500"
              >
                <Save className="w-5 h-5" />
                <span>Save Statistics</span>
              </button>
            </div>
          )}

          {/* Contact Info Tab */}
          {activeTab === 'contact' && (
            <div className="bg-gray-900 p-6 rounded-lg">
              <h2 className="text-2xl font-medium mb-6 text-yellow-400">Update Contact Information</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Office Address</label>
                  <textarea
                    value={contactInfo.address}
                    onChange={(e) => setContactInfo({...contactInfo, address: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white resize-none"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
              </div>
              <button
                onClick={handleSaveContactInfo}
                className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded-lg font-medium flex items-center space-x-2 hover:bg-yellow-500"
              >
                <Save className="w-5 h-5" />
                <span>Save Contact Info</span>
              </button>
            </div>
          )}

          {/* Social Media Tab */}
          {activeTab === 'social' && (
            <div className="bg-gray-900 p-6 rounded-lg">
              <h2 className="text-2xl font-medium mb-6 text-yellow-400">Update Social Media Links</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Facebook URL</label>
                  <input
                    type="url"
                    value={socialLinks.facebook}
                    onChange={(e) => setSocialLinks({...socialLinks, facebook: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Instagram URL</label>
                  <input
                    type="url"
                    value={socialLinks.instagram}
                    onChange={(e) => setSocialLinks({...socialLinks, instagram: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Twitter/X URL</label>
                  <input
                    type="url"
                    value={socialLinks.twitter}
                    onChange={(e) => setSocialLinks({...socialLinks, twitter: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">YouTube URL</label>
                  <input
                    type="url"
                    value={socialLinks.youtube}
                    onChange={(e) => setSocialLinks({...socialLinks, youtube: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Behance URL</label>
                  <input
                    type="url"
                    value={socialLinks.behance}
                    onChange={(e) => setSocialLinks({...socialLinks, behance: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white"
                  />
                </div>
              </div>
              <button
                onClick={handleSaveSocialLinks}
                className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded-lg font-medium flex items-center space-x-2 hover:bg-yellow-500"
              >
                <Save className="w-5 h-5" />
                <span>Save Social Links</span>
              </button>
            </div>
          )}
        </div>
      </main>
    </>
  );
}