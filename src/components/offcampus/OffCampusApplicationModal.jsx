import React, { useState } from 'react';
import { X, ExternalLink, Copy, Check } from 'lucide-react';

export default function OffCampusApplicationModal({ application, onClose, onSave }) {
  const [formData, setFormData] = useState(application || {
    company: '',
    role: '',
    jdLink: '',
    portalLink: '',
    applicationDate: '',
    deadline: '',
    status: 'Applied',
    referral: {
      wasRequested: false,
      platform: '',
      personName: '',
      personLinkedIn: '',
      status: 'Requested',
      dateSent: '',
    },
    notes: '',
    attachments: [],
  });

  const [copied, setCopied] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleReferralChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      referral: {
        ...prev.referral,
        [field]: value,
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.role) {
      alert('Please fill in company and role');
      return;
    }
    onSave(formData);
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {application ? 'Edit Off-Campus Application' : 'Add Off-Campus Application'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                className="input-field"
                value={formData.company}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="role"
                placeholder="Role/Position"
                className="input-field"
                value={formData.role}
                onChange={handleInputChange}
                required
              />
              <input
                type="date"
                name="applicationDate"
                placeholder="Application Date"
                className="input-field"
                value={formData.applicationDate}
                onChange={handleInputChange}
              />
              <input
                type="date"
                name="deadline"
                placeholder="Application Deadline"
                className="input-field"
                value={formData.deadline}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Links</h3>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-900 dark:text-white">
                Job Description Link
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  name="jdLink"
                  placeholder="https://..."
                  className="input-field flex-1"
                  value={formData.jdLink}
                  onChange={handleInputChange}
                />
                {formData.jdLink && (
                  <a
                    href={formData.jdLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary p-2"
                    title="Open link"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-900 dark:text-white">
                Application Portal Link
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  name="portalLink"
                  placeholder="https://..."
                  className="input-field flex-1"
                  value={formData.portalLink}
                  onChange={handleInputChange}
                />
                {formData.portalLink && (
                  <a
                    href={formData.portalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary p-2"
                    title="Open link"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-900 dark:text-white">
              Application Status
            </label>
            <select
              name="status"
              className="input-field"
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value="Applied">Applied</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="OA">OA</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Referral Section */}
          <div className="space-y-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.referral.wasRequested}
                onChange={(e) => handleReferralChange('wasRequested', e.target.checked)}
                className="w-4 h-4"
              />
              <span className="font-semibold text-gray-900 dark:text-white">
                Was a referral requested?
              </span>
            </label>

            {formData.referral.wasRequested && (
              <div className="space-y-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-medium text-gray-900 dark:text-white">Referral Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Referral Person Name"
                    className="input-field"
                    value={formData.referral.personName}
                    onChange={(e) => handleReferralChange('personName', e.target.value)}
                  />
                  <input
                    type="url"
                    placeholder="LinkedIn Profile URL"
                    className="input-field"
                    value={formData.referral.personLinkedIn}
                    onChange={(e) => handleReferralChange('personLinkedIn', e.target.value)}
                  />
                  <select
                    className="input-field"
                    value={formData.referral.platform}
                    onChange={(e) => handleReferralChange('platform', e.target.value)}
                  >
                    <option value="">Select Platform</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Email">Email</option>
                    <option value="Cold DM">Cold DM</option>
                    <option value="Mutual Connection">Mutual Connection</option>
                    <option value="Other">Other</option>
                  </select>
                  <select
                    className="input-field"
                    value={formData.referral.status}
                    onChange={(e) => handleReferralChange('status', e.target.value)}
                  >
                    <option value="Requested">Requested</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="No Response">No Response</option>
                  </select>
                  <input
                    type="date"
                    className="input-field"
                    value={formData.referral.dateSent}
                    onChange={(e) => handleReferralChange('dateSent', e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-900 dark:text-white">
              Notes & Comments
            </label>
            <textarea
              name="notes"
              placeholder="Any additional notes about this application..."
              className="input-field h-24 resize-none"
              value={formData.notes}
              onChange={handleInputChange}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              {application ? 'Update' : 'Add'} Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
