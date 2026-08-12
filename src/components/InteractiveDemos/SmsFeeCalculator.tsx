import React, { useState } from 'react';
import { CreditCard, CheckCircle2, ShieldAlert, Sparkles, Building2, Bus, BookOpen } from 'lucide-react';

export const SmsFeeCalculator: React.FC = () => {
  const [stream, setStream] = useState<'Science' | 'Commerce' | 'Arts'>('Science');
  const [includeTransport, setIncludeTransport] = useState<boolean>(true);
  const [transportRoute, setTransportRoute] = useState<'Zone A (0-5km)' | 'Zone B (5-12km)' | 'Zone C (12km+)'>('Zone B (5-12km)');
  const [includeHostel, setIncludeHostel] = useState<boolean>(false);
  const [scholarshipPercent, setScholarshipPercent] = useState<number>(10);
  const [installmentPlan, setInstallmentPlan] = useState<'Annual' | '2 Terms' | '4 Quarters'>('2 Terms');

  // Base tuition & lab fee by stream
  let tuitionFee = 45000;
  let labFee = 12000;

  if (stream === 'Science') {
    tuitionFee = 55000;
    labFee = 18000; // Physics, Chemistry, Bio/CS labs
  } else if (stream === 'Commerce') {
    tuitionFee = 48000;
    labFee = 8000; // Tally / Computer lab
  } else {
    tuitionFee = 42000;
    labFee = 5000; // Media / Psychology lab
  }

  // Transport calculation
  let transportFee = 0;
  if (includeTransport) {
    if (transportRoute === 'Zone A (0-5km)') transportFee = 12000;
    else if (transportRoute === 'Zone B (5-12km)') transportFee = 18000;
    else transportFee = 24000;
  }

  // Hostel
  const hostelFee = includeHostel ? 60000 : 0;

  // Development & exam fee
  const devFee = 10000;

  // Gross
  const grossAnnualFee = tuitionFee + labFee + devFee + transportFee + hostelFee;

  // Discount
  const discountAmount = Math.round((tuitionFee * scholarshipPercent) / 100);
  const totalAnnualFee = grossAnnualFee - discountAmount;

  // Installment
  let installmentCount = 1;
  if (installmentPlan === '2 Terms') installmentCount = 2;
  else if (installmentPlan === '4 Quarters') installmentCount = 4;

  const perInstallmentAmount = Math.round(totalAnnualFee / installmentCount);

  return (
    <div id="sms-fee-calculator-container" className="bg-[#161e31] border border-white/10 rounded-2xl p-5 text-[#f8fafc] shadow-2xl backdrop-blur-md">
      <div id="fee-header" className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fb923c] to-[#ea580c] flex items-center justify-center text-[#0c1222] font-bold shadow-lg shadow-[#fb923c]/20">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg text-white flex items-center gap-2">
              Interactive SMS Student Fee Engine
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase tracking-wide">Class 11 & 12 Demo</span>
            </h4>
            <p className="text-xs text-slate-400">Custom stream tuition, lab, transport, hostel & installment breakdown</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Stream & Options Inputs */}
        <div className="md:col-span-6 space-y-4 bg-[#0c1222] p-4 rounded-xl border border-white/5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">1. Higher Secondary Stream</label>
            <div className="grid grid-cols-3 gap-2">
              {(['Science', 'Commerce', 'Arts'] as const).map((s) => (
                <button
                  key={s}
                  id={`btn-stream-${s.toLowerCase()}`}
                  onClick={() => setStream(s)}
                  className={`text-xs py-2.5 px-3 rounded-xl font-bold flex flex-col items-center justify-center gap-1 border transition-all ${
                    stream === s
                      ? 'bg-gradient-to-br from-orange-500/30 to-amber-500/20 border-orange-500 text-orange-300 shadow-lg shadow-orange-500/10'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800">
            <div>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-300 cursor-pointer mb-2">
                <input
                  type="checkbox"
                  checked={includeTransport}
                  onChange={(e) => setIncludeTransport(e.target.checked)}
                  className="w-4 h-4 accent-orange-500 rounded cursor-pointer"
                />
                <Bus className="w-3.5 h-3.5 text-orange-400" /> Transport Route
              </label>
              {includeTransport && (
                <select
                  value={transportRoute}
                  onChange={(e) => setTransportRoute(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 text-xs text-slate-200 rounded-lg p-2 focus:border-orange-500 focus:outline-none"
                >
                  <option value="Zone A (0-5km)">Zone A (0-5km) - ₹12,000</option>
                  <option value="Zone B (5-12km)">Zone B (5-12km) - ₹18,000</option>
                  <option value="Zone C (12km+)">Zone C (12km+) - ₹24,000</option>
                </select>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-300 cursor-pointer mb-2">
                <input
                  type="checkbox"
                  checked={includeHostel}
                  onChange={(e) => setIncludeHostel(e.target.checked)}
                  className="w-4 h-4 accent-orange-500 rounded cursor-pointer"
                />
                <Building2 className="w-3.5 h-3.5 text-blue-400" /> Campus Hostel
              </label>
              {includeHostel && (
                <div className="text-xs text-blue-300 bg-blue-900/30 border border-blue-800/60 p-2 rounded-lg font-mono">
                  Hostel & Mess: +₹60,000/yr
                </div>
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800">
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-slate-300">Merit / Staff Child Discount</label>
              <span className="text-xs font-bold text-emerald-400">{scholarshipPercent}% Waiver</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={scholarshipPercent}
              onChange={(e) => setScholarshipPercent(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          <div className="pt-2 border-t border-slate-800">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Installment Plan</label>
            <div className="grid grid-cols-3 gap-2">
              {(['Annual', '2 Terms', '4 Quarters'] as const).map((plan) => (
                <button
                  key={plan}
                  onClick={() => setInstallmentPlan(plan)}
                  className={`text-xs py-1.5 rounded-lg border font-medium ${
                    installmentPlan === plan
                      ? 'bg-blue-600/20 border-blue-500 text-blue-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  {plan}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Calculation Output */}
        <div className="md:col-span-6 bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wide">Fee Breakdown ({stream} Stream)</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30">Auto Reconciled</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Tuition Fee ({stream}):</span>
                <span className="font-mono">₹{tuitionFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Lab & Practicals Fee:</span>
                <span className="font-mono">₹{labFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Development & Exam Charges:</span>
                <span className="font-mono">₹{devFee.toLocaleString()}</span>
              </div>
              {includeTransport && (
                <div className="flex justify-between text-slate-300">
                  <span>Transport ({transportRoute.split(' ')[0]}):</span>
                  <span className="font-mono">₹{transportFee.toLocaleString()}</span>
                </div>
              )}
              {includeHostel && (
                <div className="flex justify-between text-slate-300">
                  <span>Hostel & Boarding:</span>
                  <span className="font-mono">₹{hostelFee.toLocaleString()}</span>
                </div>
              )}
              {scholarshipPercent > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>Merit Concession ({scholarshipPercent}% on Tuition):</span>
                  <span className="font-mono">-₹{discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="border-t border-slate-800 pt-2 flex justify-between font-bold text-white text-sm">
                <span>Net Annual Fee:</span>
                <span className="font-mono text-orange-400">₹{totalAnnualFee.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-slate-900 border border-blue-500/30">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-blue-300 font-semibold">{installmentPlan} Payment Schedule</p>
                <p className="text-xl font-bold text-white font-mono">
                  ₹{perInstallmentAmount.toLocaleString()} <span className="text-xs font-normal text-slate-400">/ installment</span>
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] px-2 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 font-medium">
                  <CheckCircle2 className="w-3 h-3" /> Auto Receipt Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
