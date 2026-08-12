import React, { useState } from 'react';
import { Smartphone, Bell, CheckCircle2, CreditCard, Award, MessageSquare, ShieldCheck, User } from 'lucide-react';

export const ParentPortalPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'alerts' | 'fees' | 'marks' | 'chat'>('alerts');

  return (
    <div id="parent-portal-container" className="bg-slate-900/90 border border-blue-500/30 rounded-2xl p-5 text-slate-100 shadow-2xl backdrop-blur-md">
      <div id="parent-header" className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-white flex items-center gap-2">
              Parent Mobile App & Portal Simulator
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">iOS & Android</span>
            </h4>
            <p className="text-xs text-slate-400">Real-time gate attendance alerts, online fee payment, and teacher chat</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Mobile Mockup */}
        <div className="md:col-span-6 mx-auto w-full max-w-[320px] bg-slate-950 border-4 border-slate-800 rounded-[36px] p-3 shadow-2xl relative overflow-hidden">
          {/* Phone Speaker Notch */}
          <div className="w-24 h-4 bg-slate-800 rounded-b-xl mx-auto mb-3"></div>

          {/* App Header */}
          <div className="bg-gradient-to-r from-blue-700 to-slate-900 p-3 rounded-2xl mb-3 flex items-center justify-between text-white border border-blue-600/30">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center text-xs">
                AS
              </div>
              <div>
                <p className="text-xs font-bold leading-none">Aarav Sharma</p>
                <p className="text-[10px] text-blue-200">Class 12-A • Science</p>
              </div>
            </div>
            <Bell className="w-4 h-4 text-amber-300 animate-bounce" />
          </div>

          {/* App Tabs */}
          <div className="grid grid-cols-4 gap-1 mb-3 bg-slate-900 p-1 rounded-xl text-[10px] text-center font-medium">
            <button
              onClick={() => setActiveTab('alerts')}
              className={`py-1.5 rounded-lg transition-all ${activeTab === 'alerts' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}
            >
              Alerts
            </button>
            <button
              onClick={() => setActiveTab('fees')}
              className={`py-1.5 rounded-lg transition-all ${activeTab === 'fees' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}
            >
              Pay Fees
            </button>
            <button
              onClick={() => setActiveTab('marks')}
              className={`py-1.5 rounded-lg transition-all ${activeTab === 'marks' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}
            >
              Result
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`py-1.5 rounded-lg transition-all ${activeTab === 'chat' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}
            >
              Teacher
            </button>
          </div>

          {/* Tab Content Box */}
          <div className="min-h-[220px] bg-slate-900/80 p-3 rounded-2xl border border-slate-800 space-y-2 text-xs">
            {activeTab === 'alerts' && (
              <div className="space-y-2">
                <div className="p-2.5 bg-emerald-950/40 border border-emerald-800/60 rounded-xl">
                  <div className="flex items-center justify-between text-emerald-300 font-bold text-[11px] mb-1">
                    <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Gate Entry Logged</span>
                    <span className="text-[9px] font-mono text-slate-400">08:12 AM</span>
                  </div>
                  <p className="text-[10px] text-slate-300">Aarav entered Main Gate via RFID ID #8841. Attendance updated.</p>
                </div>

                <div className="p-2.5 bg-amber-950/40 border border-amber-800/60 rounded-xl">
                  <div className="flex items-center justify-between text-amber-300 font-bold text-[11px] mb-1">
                    <span>Physics Lab Circular</span>
                    <span className="text-[9px] font-mono text-slate-400">Yesterday</span>
                  </div>
                  <p className="text-[10px] text-slate-300">Practical file submission deadline is Friday 4:00 PM for Class 12 Science.</p>
                </div>
              </div>
            )}

            {activeTab === 'fees' && (
              <div className="space-y-2">
                <div className="p-3 bg-gradient-to-br from-orange-950/60 to-slate-900 border border-orange-800/80 rounded-xl text-center">
                  <span className="text-[10px] text-orange-400 uppercase font-bold">Term 2 Fee Installment Due</span>
                  <p className="text-xl font-black text-white font-mono my-1">₹28,500</p>
                  <button className="w-full py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-lg text-xs shadow-lg shadow-orange-500/20">
                    Pay Now via UPI / Card
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'marks' && (
              <div className="space-y-2">
                <div className="p-2.5 bg-blue-950/40 border border-blue-800/60 rounded-xl">
                  <span className="text-[10px] text-blue-300 font-bold uppercase">Pre-Board 1 Result</span>
                  <div className="flex justify-between items-center my-1">
                    <span className="text-lg font-black text-white font-mono">92.4%</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-bold">Rank 2 in Class</span>
                  </div>
                  <p className="text-[10px] text-slate-400">Download Official PDF Report Card</p>
                </div>
              </div>
            )}

            {activeTab === 'chat' && (
              <div className="space-y-2">
                <div className="p-2 bg-slate-950 rounded-xl border border-slate-800">
                  <p className="text-[10px] font-bold text-amber-400">Dr. V. K. Nambiar (PGT Physics)</p>
                  <p className="text-[10px] text-slate-300 bg-slate-900 p-1.5 rounded my-1">Aarav performed exceptionally well in the Optics practical today!</p>
                  <span className="text-[8px] text-slate-500 block text-right">Read 10:45 AM</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sales Pitch Bullet List */}
        <div className="md:col-span-6 space-y-3">
          <h5 className="text-base font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            Why School Parents Love This Experience:
          </h5>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Peace of Mind:</strong> Parents know instantly when their child arrives safely at school via RFID gate scanning.</span>
            </li>
            <li className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Instant Payments:</strong> Zero queue standing at school counters. 1-tap payment receipts issued directly to mobile.</span>
            </li>
            <li className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>School Brand Prestige:</strong> White-labeled mobile app on iOS & Android with custom school logo and theme colors.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
