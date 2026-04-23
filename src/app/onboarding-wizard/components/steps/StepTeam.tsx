'use client';

import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Plus, Trash2, Mail } from 'lucide-react';
import { WizardData } from '../OnboardingWizardScreen';

interface Props {
  data: WizardData;
  updateData: (patch: Partial<WizardData>) => void;
  onNext: () => void;
  onBack: () => void;
  isFirst: boolean;
  isLast: boolean;
  onComplete: () => void;
  isCompleting: boolean;
}

const ROLES = [
  { value: 'org-admin', label: 'Organization Admin' },
  { value: 'asset-manager', label: 'Asset Manager' },
  { value: 'front-desk', label: 'Front Desk Staff' },
  { value: 'housekeeping', label: 'Housekeeping Supervisor' },
  { value: 'accountant', label: 'Accountant' },
  { value: 'hr-manager', label: 'HR Manager' },
];

interface TeamMember {
  id: string;
  email: string;
  role: string;
}

export default function StepTeam({ data, updateData, onNext, onBack }: Props) {
  const [members, setMembers] = useState<TeamMember[]>(
    data.teamMembers.length
      ? data.teamMembers.map((m, i) => ({ ...m, id: `member-${i}` }))
      : []
  );
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('asset-manager');
  const [emailError, setEmailError] = useState('');

  const addMember = () => {
    if (!newEmail || !/^\S+@\S+\.\S+$/.test(newEmail)) {
      setEmailError('Enter a valid email address');
      return;
    }
    if (members.find((m) => m.email === newEmail)) {
      setEmailError('This email has already been added');
      return;
    }
    setMembers((prev) => [
      ...prev,
      { id: `member-${Date.now()}`, email: newEmail, role: newRole },
    ]);
    setNewEmail('');
    setEmailError('');
  };

  const removeMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const handleContinue = () => {
    updateData({ teamMembers: members.map(({ email, role }) => ({ email, role })) });
    onNext();
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 bg-[#f5f5f5] rounded-full px-3 py-1.5 text-xs font-semibold text-[#555] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111]" />
          Step 6 of 9
        </div>
        <h1 className="text-3xl font-bold text-[#111] tracking-tight">Set up your team</h1>
        <p className="mt-2 text-[#888] text-base">Invite team members now or skip and add them after launch.</p>
      </div>

      {/* Add member form */}
      <div className="bg-[#f5f5f5] rounded-2xl p-5 space-y-3">
        <div className="text-sm font-semibold text-[#333]">Invite a Team Member</div>
        <div className="flex gap-2.5">
          <div className="flex-1">
            <input
              type="email"
              value={newEmail}
              onChange={(e) => { setNewEmail(e.target.value); setEmailError(''); }}
              placeholder="colleague@yourcompany.co.ke"
              className={`w-full border rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${emailError ? 'border-red-400' : 'border-[#eee]'}`}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addMember())}
            />
          </div>
          <select
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
            className="border border-[#eee] rounded-xl px-3 py-3 text-sm text-[#111] outline-none bg-white focus:border-[#111] appearance-none"
          >
            {ROLES.map((r) => (
              <option key={`role-${r.value}`} value={r.value}>{r.label}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={addMember}
            className="bg-[#111] text-white px-4 py-3 rounded-xl hover:bg-[#333] active:scale-[0.98] transition-all flex items-center gap-1.5 text-sm font-semibold flex-shrink-0"
          >
            <Plus size={16} />
            Add
          </button>
        </div>
        {emailError && <p className="text-xs text-red-500 font-medium">{emailError}</p>}
      </div>

      {/* Members list */}
      {members.length > 0 ? (
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#aaa] uppercase tracking-widest mb-2">
            Pending Invites ({members.length})
          </div>
          {members.map((member) => (
            <div key={member.id} className="flex items-center gap-3 p-3.5 border border-[#eee] rounded-xl bg-white group">
              <div className="w-9 h-9 rounded-full bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                <Mail size={15} className="text-[#888]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[#111] truncate">{member.email}</div>
                <div className="text-xs text-[#888]">{ROLES.find((r) => r.value === member.role)?.label}</div>
              </div>
              <button
                type="button"
                onClick={() => removeMember(member.id)}
                className="opacity-0 group-hover:opacity-100 text-[#bbb] hover:text-red-500 transition-all p-1.5 rounded-lg hover:bg-red-50"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 border-2 border-dashed border-[#eee] rounded-2xl">
          <div className="w-12 h-12 rounded-full bg-[#f5f5f5] flex items-center justify-center mx-auto mb-3">
            <Mail size={20} className="text-[#bbb]" />
          </div>
          <div className="text-sm font-semibold text-[#333]">No team members added yet</div>
          <div className="text-xs text-[#aaa] mt-1">You can always invite your team from the organization console</div>
        </div>
      )}

      <div className="flex items-center justify-between pt-4">
        <button type="button" onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-[#888] hover:text-[#111] transition-colors">
          <ArrowLeft size={16} />
          Back
        </button>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleContinue}
            className="text-sm font-semibold text-[#888] hover:text-[#111] transition-colors px-4 py-3.5"
          >
            Skip for now
          </button>
          <button
            onClick={handleContinue}
            className="bg-[#111] text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#333] active:scale-[0.99] transition-all duration-150 flex items-center gap-2"
          >
            Continue
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}