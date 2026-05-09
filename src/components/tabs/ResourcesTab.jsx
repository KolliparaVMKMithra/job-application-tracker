import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Copy, Check } from 'lucide-react';

export default function ResourcesTab({ resources, setResources }) {
  const [activeSection, setActiveSection] = useState('templates');
  const [copied, setCopied] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({});

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleAddTemplate = () => {
    if (!formData.title || !formData.content) {
      alert('Please fill in all fields');
      return;
    }

    if (activeSection === 'templates') {
      setResources(prev => ({
        ...prev,
        referralTemplates: [
          ...prev.referralTemplates,
          { id: Date.now().toString(), ...formData, createdAt: new Date().toISOString() },
        ],
      }));
    } else if (activeSection === 'coverLetters') {
      setResources(prev => ({
        ...prev,
        coverLetterTemplates: [
          ...prev.coverLetterTemplates,
          { id: Date.now().toString(), ...formData, createdAt: new Date().toISOString() },
        ],
      }));
    } else if (activeSection === 'prepNotes') {
      setResources(prev => ({
        ...prev,
        prepNotes: [
          ...prev.prepNotes,
          { id: Date.now().toString(), ...formData, createdAt: new Date().toISOString() },
        ],
      }));
    } else if (activeSection === 'stickyNotes') {
      setResources(prev => ({
        ...prev,
        stickyNotes: [
          ...prev.stickyNotes,
          { id: Date.now().toString(), content: formData.content, createdAt: new Date().toISOString() },
        ],
      }));
    }

    setFormData({});
    setShowAddForm(false);
  };

  const handleDeleteItem = (id) => {
    if (activeSection === 'templates') {
      setResources(prev => ({
        ...prev,
        referralTemplates: prev.referralTemplates.filter(t => t.id !== id),
      }));
    } else if (activeSection === 'coverLetters') {
      setResources(prev => ({
        ...prev,
        coverLetterTemplates: prev.coverLetterTemplates.filter(t => t.id !== id),
      }));
    } else if (activeSection === 'prepNotes') {
      setResources(prev => ({
        ...prev,
        prepNotes: prev.prepNotes.filter(t => t.id !== id),
      }));
    } else if (activeSection === 'stickyNotes') {
      setResources(prev => ({
        ...prev,
        stickyNotes: prev.stickyNotes.filter(t => t.id !== id),
      }));
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'templates':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Referral Message Templates
            </h3>
            {resources.referralTemplates.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No templates yet. Create your first one!</p>
            ) : (
              <div className="space-y-3">
                {resources.referralTemplates.map(template => (
                  <div
                    key={template.id}
                    className="card border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {template.title}
                      </h4>
                      <div className="flex gap-2">
                        <button
                          onClick={() => copyToClipboard(template.content, template.id)}
                          className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400"
                          title="Copy"
                        >
                          {copied === template.id ? <Check size={18} /> : <Copy size={18} />}
                        </button>
                        <button
                          onClick={() => handleDeleteItem(template.id)}
                          className="text-gray-500 hover:text-red-600 dark:hover:text-red-400"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap text-sm">
                      {template.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'resumes':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Resume Versions
            </h3>
            {resources.resumeVersions.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No resume versions yet.</p>
            ) : (
              <div className="space-y-3">
                {resources.resumeVersions.map(resume => (
                  <div
                    key={resume.id}
                    className="card border border-gray-200 dark:border-gray-700 p-3 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {resume.title}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {resume.link || resume.description}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteItem(resume.id)}
                      className="text-gray-500 hover:text-red-600 dark:hover:text-red-400"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'coverLetters':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Cover Letter Templates
            </h3>
            {resources.coverLetterTemplates.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No cover letters yet. Create your first one!</p>
            ) : (
              <div className="space-y-3">
                {resources.coverLetterTemplates.map(letter => (
                  <div
                    key={letter.id}
                    className="card border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {letter.title}
                      </h4>
                      <div className="flex gap-2">
                        <button
                          onClick={() => copyToClipboard(letter.content, letter.id)}
                          className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400"
                          title="Copy"
                        >
                          {copied === letter.id ? <Check size={18} /> : <Copy size={18} />}
                        </button>
                        <button
                          onClick={() => handleDeleteItem(letter.id)}
                          className="text-gray-500 hover:text-red-600 dark:hover:text-red-400"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap text-sm">
                      {letter.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'prepNotes':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Prep Notes
            </h3>
            {resources.prepNotes.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No prep notes yet. Create your first one!</p>
            ) : (
              <div className="space-y-3">
                {resources.prepNotes.map(note => (
                  <div
                    key={note.id}
                    className="card border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {note.title}
                      </h4>
                      <div className="flex gap-2">
                        <button
                          onClick={() => copyToClipboard(note.content, note.id)}
                          className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400"
                          title="Copy"
                        >
                          {copied === note.id ? <Check size={18} /> : <Copy size={18} />}
                        </button>
                        <button
                          onClick={() => handleDeleteItem(note.id)}
                          className="text-gray-500 hover:text-red-600 dark:hover:text-red-400"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap text-sm">
                      {note.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'stickyNotes':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Sticky Notes
            </h3>
            {resources.stickyNotes.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No sticky notes yet. Create your first one!</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {resources.stickyNotes.map(sticky => (
                  <div
                    key={sticky.id}
                    className="bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg p-4 relative"
                    style={{
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1), -2px 2px 4px rgba(0, 0, 0, 0.05)',
                      transform: `rotate(${Math.random() * 6 - 3}deg)`,
                    }}
                  >
                    <p className="text-gray-900 dark:text-gray-100 text-sm whitespace-pre-wrap mb-3">
                      {sticky.content}
                    </p>
                    <button
                      onClick={() => handleDeleteItem(sticky.id)}
                      className="absolute top-2 right-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
        {[
          { id: 'templates', label: '💬 Referral Templates' },
          { id: 'resumes', label: '📄 Resumes' },
          { id: 'coverLetters', label: '📝 Cover Letters' },
          { id: 'prepNotes', label: '📚 Prep Notes' },
          { id: 'stickyNotes', label: '📌 Sticky Notes' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveSection(tab.id);
              setShowAddForm(false);
            }}
            className={`px-4 py-3 font-medium border-b-2 transition-all ${
              activeSection === tab.id
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="card">
        {/* Add Button */}
        <div className="mb-6 flex gap-3">
          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className="btn btn-primary flex items-center gap-2"
            >
              <Plus size={18} />
              Add New
            </button>
          )}
        </div>

        {/* Add Form */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/50">
            <div className="space-y-3">
              {activeSection !== 'stickyNotes' && (
                <input
                  type="text"
                  placeholder="Title"
                  className="input-field"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              )}
              <textarea
                placeholder={
                  activeSection === 'stickyNotes'
                    ? 'Write your note...'
                    : 'Content...'
                }
                className="input-field h-32 resize-none"
                value={formData.content || ''}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              />
              <div className="flex gap-3">
                <button
                  onClick={handleAddTemplate}
                  className="btn btn-primary flex-1"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setFormData({});
                  }}
                  className="btn btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        {renderSection()}
      </div>
    </div>
  );
}
