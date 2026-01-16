"use client";

import { useState, useEffect } from 'react';
import { apiRequest } from '../../../lib/api';
import { Plus, Trash2, Save } from 'lucide-react';

export default function AdminSettings() {
  const [footerSettings, setFooterSettings] = useState({ sections: [] });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const [activeTab, setActiveTab] = useState('footer');
  // Whitelist state
  const [whitelist, setWhitelist] = useState({ emails: [] });
  const [newEmail, setNewEmail] = useState('');
  
  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const [footerData, whitelistData] = await Promise.all([
        apiRequest('/api/settings/footer', { method: 'GET' }).catch(() => null),
        apiRequest('/api/settings/admin-whitelist', { method: 'GET' }).catch(() => null)
      ]);
      
      if (footerData) setFooterSettings(footerData);
      if (whitelistData) setWhitelist(whitelistData);
    } catch (err) {
      console.error("Failed to fetch settings:", err);
      setMessage({ type: 'error', text: 'Failed to load settings.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage(null);
      
      if (activeTab === 'footer') {
        await apiRequest('/api/settings/footer', {
          method: 'PUT',
          body: JSON.stringify(footerSettings)
        });
      } else {
        await apiRequest('/api/settings/admin-whitelist', {
          method: 'PUT',
          body: JSON.stringify(whitelist)
        });
      }
      
      setMessage({ type: 'success', text: 'Settings saved successfully!' });
    } catch (err) {
      console.error("Failed to save settings:", err);
      setMessage({ type: 'error', text: 'Failed to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  // Footer Actions
  const addSection = () => {
    setFooterSettings({
      ...footerSettings,
      sections: [...footerSettings.sections, { title: "New Section", links: [] }]
    });
  };

  const removeSection = (index) => {
    const newSections = [...footerSettings.sections];
    newSections.splice(index, 1);
    setFooterSettings({ ...footerSettings, sections: newSections });
  };

  const updateSectionTitle = (index, title) => {
    const newSections = [...footerSettings.sections];
    newSections[index].title = title;
    setFooterSettings({ ...footerSettings, sections: newSections });
  };

  const addLink = (sectionIndex) => {
    const newSections = [...footerSettings.sections];
    newSections[sectionIndex].links.push({ label: "New Link", url: "#" });
    setFooterSettings({ ...footerSettings, sections: newSections });
  };

  const removeLink = (sectionIndex, linkIndex) => {
    const newSections = [...footerSettings.sections];
    newSections[sectionIndex].links.splice(linkIndex, 1);
    setFooterSettings({ ...footerSettings, sections: newSections });
  };

  const updateLink = (sectionIndex, linkIndex, field, value) => {
    const newSections = [...footerSettings.sections];
    newSections[sectionIndex].links[linkIndex][field] = value;
    setFooterSettings({ ...footerSettings, sections: newSections });
  };

  // Whitelist Actions
  const addEmail = () => {
    if (!newEmail || !newEmail.includes('@')) return;
    if (whitelist.emails.includes(newEmail)) return;
    
    setWhitelist({
      emails: [...whitelist.emails, newEmail]
    });
    setNewEmail('');
  };

  const removeEmail = (email) => {
    setWhitelist({
      emails: whitelist.emails.filter(e => e !== email)
    });
  };

  if (loading) return <div className="text-white">Loading settings...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-glass-border">
        <div>
          <h2 className="text-2xl font-bold text-white">Site Settings</h2>
          <p className="text-text-muted">Manage global application configurations.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg transition-colors disabled:opacity-50"
        >
          <Save size={18} />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {message && (
        <div className={`p-4 rounded-xl border ${message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
          {message.text}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-4 border-b border-white/10">
        <button
          onClick={() => setActiveTab('footer')}
          className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
            activeTab === 'footer' 
              ? 'text-primary border-primary' 
              : 'text-text-muted border-transparent hover:text-white'
          }`}
        >
          Footer Content
        </button>
        <button
          onClick={() => setActiveTab('whitelist')}
          className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
            activeTab === 'whitelist' 
              ? 'text-primary border-primary' 
              : 'text-text-muted border-transparent hover:text-white'
          }`}
        >
          Admin Whitelist
        </button>
      </div>

      {activeTab === 'footer' ? (
        <div className="space-y-6">
          {footerSettings.sections.map((section, sIndex) => (
            <div key={sIndex} className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <input
                  type="text"
                  value={section.title}
                  onChange={(e) => updateSectionTitle(sIndex, e.target.value)}
                  className="bg-transparent text-xl font-semibold text-white border-b border-white/10 focus:border-primary outline-none px-2 py-1 w-full mr-4"
                  placeholder="Section Title"
                />
                <button
                  onClick={() => removeSection(sIndex)}
                  className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                  title="Remove Section"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="space-y-3">
                {section.links.map((link, lIndex) => (
                  <div key={lIndex} className="flex gap-4 items-center bg-black/20 p-3 rounded-lg">
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        value={link.label}
                        onChange={(e) => updateLink(sIndex, lIndex, 'label', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-1.5 text-sm text-white focus:border-primary outline-none"
                        placeholder="Link Label"
                      />
                      <input
                        type="text"
                        value={link.url}
                        onChange={(e) => updateLink(sIndex, lIndex, 'url', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-1.5 text-sm text-text-muted focus:border-primary outline-none font-mono"
                        placeholder="URL (e.g., #contact or https://...)"
                      />
                    </div>
                    <button
                      onClick={() => removeLink(sIndex, lIndex)}
                      className="text-text-muted hover:text-red-400 p-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addLink(sIndex)}
                  className="w-full py-2 flex items-center justify-center gap-2 text-sm text-primary hover:bg-primary/10 rounded-lg border border-dashed border-primary/30 transition-colors"
                >
                  <Plus size={16} /> Add Link
                </button>
              </div>
            </div>
          ))}

          <button
            onClick={addSection}
            className="w-full py-4 flex items-center justify-center gap-2 text-white bg-white/5 hover:bg-white/10 rounded-xl border border-glass-border transition-colors font-medium"
          >
            <Plus size={20} /> Add New Section
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-blue-500/10 border border-blue-500/30 p-6 rounded-xl">
             <h3 className="text-lg font-semibold text-blue-300 mb-2">How this works</h3>
             <p className="text-blue-200/70 text-sm">
               Add email addresses to this list to grant them Admin privileges upon registration.
               Users not on this list will automatically be assigned the <strong>User</strong> role.
             </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-xl p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Whitelisted Emails</h3>
            
            <div className="flex gap-3 mb-6">
              <input 
                type="email" 
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Enter email address (e.g. admin@example.com)"
                className="flex-1 bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-primary outline-none"
                onKeyDown={(e) => e.key === 'Enter' && addEmail()}
              />
              <button 
                onClick={addEmail}
                className="px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                <Plus size={18} /> Add
              </button>
            </div>

            <div className="space-y-2">
              {whitelist.emails.length === 0 ? (
                <p className="text-text-muted text-center py-4 italic">No emails in whitelist.</p>
              ) : (
                whitelist.emails.map((email, index) => (
                  <div key={index} className="flex justify-between items-center bg-black/20 p-3 rounded-lg border border-white/5">
                    <span className="text-white font-mono">{email}</span>
                    <button 
                      onClick={() => removeEmail(email)}
                      className="text-text-muted hover:text-red-400 p-1 hover:bg-red-500/10 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
