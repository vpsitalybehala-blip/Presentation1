import React, { useState } from 'react';
import { X, Building2, User, Users, Calendar, GraduationCap } from 'lucide-react';
import { SchoolConfig } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  config: SchoolConfig;
  onSave: (newConfig: SchoolConfig) => void;
}

export const SchoolConfigModal: React.FC<Props> = ({ isOpen, onClose, config, onSave }) => {
  const [formData, setFormData] = useState<SchoolConfig>(config);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div id="school-config-modal-backdrop" className="fixed inset-0 bg-[#0c1222]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div id="school-config-modal-box" className="bg-[#161e31] border border-white/10 rounded-2xl w-full max-w-md p-6 text-[#f8fafc] shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-[#1e293b] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fb923c] to-[#ea580c] flex items-center justify-center text-[#0c1222] font-bold shadow-lg">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-white">Client & Presentation Setup</h3>
            <p className="text-xs text-slate-400">Customize target school details for your sales proposal</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#fb923c]" /> School / Institution Name
            </label>
            <input
              type="text"
              value={formData.schoolName}
              onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
              className="w-full bg-[#0c1222] border border-white/10 rounded-xl p-2.5 text-slate-100 focus:border-[#fb923c] focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-blue-400" /> Presenter Name
              </label>
              <input
                type="text"
                value={formData.presenterName}
                onChange={(e) => setFormData({ ...formData, presenterName: e.target.value })}
                className="w-full bg-[#0c1222] border border-white/10 rounded-xl p-2.5 text-slate-100 focus:border-[#fb923c] focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Presenter Role</label>
              <input
                type="text"
                value={formData.presenterRole}
                onChange={(e) => setFormData({ ...formData, presenterRole: e.target.value })}
                className="w-full bg-[#0c1222] border border-white/10 rounded-xl p-2.5 text-slate-100 focus:border-[#fb923c] focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#fb923c]" /> Student Count
              </label>
              <input
                type="number"
                value={formData.studentCount}
                onChange={(e) => setFormData({ ...formData, studentCount: Number(e.target.value) })}
                className="w-full bg-[#0c1222] border border-white/10 rounded-xl p-2.5 text-slate-100 focus:border-[#fb923c] focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Staff Count</label>
              <input
                type="number"
                value={formData.staffCount}
                onChange={(e) => setFormData({ ...formData, staffCount: Number(e.target.value) })}
                className="w-full bg-[#0c1222] border border-white/10 rounded-xl p-2.5 text-slate-100 focus:border-[#fb923c] focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" /> Academic Year
              </label>
              <input
                type="text"
                value={formData.academicYear}
                onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                className="w-full bg-[#0c1222] border border-white/10 rounded-xl p-2.5 text-slate-100 focus:border-[#fb923c] focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Affiliation Board</label>
              <select
                value={formData.boardType}
                onChange={(e) => setFormData({ ...formData, boardType: e.target.value })}
                className="w-full bg-[#0c1222] border border-white/10 rounded-xl p-2.5 text-slate-100 focus:border-[#fb923c] focus:outline-none"
              >
                <option value="CBSE">CBSE</option>
                <option value="ICSE / ISC">ICSE / ISC</option>
                <option value="State Higher Secondary Board">State Higher Secondary Board</option>
                <option value="IB / Cambridge">IB / Cambridge</option>
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#1e293b] text-slate-300 font-semibold hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#fb923c] to-[#ea580c] text-[#0c1222] font-bold hover:brightness-110 shadow-lg shadow-[#fb923c]/20 transition-all"
            >
              Apply Personalization
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
