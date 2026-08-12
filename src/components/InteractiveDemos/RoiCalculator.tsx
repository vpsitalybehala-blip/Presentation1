import React, { useState } from 'react';
import { TrendingUp, DollarSign, Clock, FileText, CheckCircle2 } from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [students, setStudents] = useState<number>(1200);
  const [staff, setStaff] = useState<number>(85);

  // Financial Estimates (in USD or INR equivalent)
  const paperSavingsAnnual = students * 18; // approx 18 per student in paper/printing/receipt books/report cards
  const staffHoursSavedAnnual = staff * 24 + students * 1.5; // hours saved
  const staffHoursCostValue = Math.round(staffHoursSavedAnnual * 12); // $12/hr value of reclaimed time
  const feeDefaulterInterestGain = Math.round(students * 15); // accelerated cashflow gain

  const totalAnnualSavings = paperSavingsAnnual + staffHoursCostValue + feeDefaulterInterestGain;
  const estimatedPlatformCost = Math.round(students * 8 + staff * 12);
  const netROI = totalAnnualSavings - estimatedPlatformCost;
  const paybackMonths = Math.max(1, Math.round((estimatedPlatformCost / totalAnnualSavings) * 12 * 10) / 10);

  return (
    <div id="roi-calculator-container" className="bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-5 text-slate-100 shadow-2xl backdrop-blur-md">
      <div id="roi-header" className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-white flex items-center gap-2">
              School Board ROI & Financial Savings Estimator
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Custom Projections</span>
            </h4>
            <p className="text-xs text-slate-400">Adjust student and staff capacity to project institutional savings</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Sliders */}
        <div className="md:col-span-5 space-y-5 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-slate-300">Total Student Strength</label>
              <span className="text-sm font-bold text-amber-400">{students.toLocaleString()} Students</span>
            </div>
            <input
              type="range"
              min="200"
              max="5000"
              step="50"
              value={students}
              onChange={(e) => setStudents(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>200</span>
              <span>2,500</span>
              <span>5,000</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-slate-300">Teaching & Non-Teaching Staff</label>
              <span className="text-sm font-bold text-orange-400">{staff.toLocaleString()} Staff Members</span>
            </div>
            <input
              type="range"
              min="15"
              max="350"
              step="5"
              value={staff}
              onChange={(e) => setStaff(Number(e.target.value))}
              className="w-full accent-orange-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>15</span>
              <span>180</span>
              <span>350</span>
            </div>
          </div>

          <div className="p-3 bg-blue-950/30 border border-blue-800/40 rounded-xl text-xs text-blue-200">
            <p className="font-semibold mb-1">Platform Investment Estimate:</p>
            <p className="font-mono text-sm text-white font-bold">${estimatedPlatformCost.toLocaleString()} / year</p>
            <p className="text-[10px] text-slate-400 mt-1">Includes unlimited HRMS + SMS modules, server hosting, mobile app, and 24/7 support.</p>
          </div>
        </div>

        {/* Results */}
        <div className="md:col-span-7 bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wide border-b border-slate-800 pb-2 block">Projected Annual Financial Impact</span>

            <div className="grid grid-cols-3 gap-2">
              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center">
                <FileText className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 block">Paper Savings</span>
                <span className="text-sm font-bold text-white font-mono">${paperSavingsAnnual.toLocaleString()}</span>
              </div>

              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center">
                <Clock className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 block">Hours Reclaimed</span>
                <span className="text-sm font-bold text-white font-mono">{Math.round(staffHoursSavedAnnual).toLocaleString()} hrs</span>
              </div>

              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center">
                <DollarSign className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 block">Cashflow Gain</span>
                <span className="text-sm font-bold text-white font-mono">${feeDefaulterInterestGain.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-950/60 via-teal-950/40 to-slate-900 border border-emerald-500/40 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Gross Annual Savings</span>
                <span className="text-2xl font-black text-white font-mono">${totalAnnualSavings.toLocaleString()}</span>
                <span className="text-[10px] text-emerald-300 block font-semibold">Net Annual Gain: +${netROI.toLocaleString()}</span>
              </div>

              <div className="text-right bg-slate-900/80 px-3 py-2 rounded-xl border border-emerald-500/30">
                <span className="text-[10px] text-slate-400 block font-semibold">Payback Period</span>
                <span className="text-lg font-black text-amber-300 font-mono">{paybackMonths} Months</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
