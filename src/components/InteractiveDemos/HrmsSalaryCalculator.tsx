import React, { useState } from 'react';
import { Calculator, DollarSign, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { SalaryBreakdown } from '../../types';

export const HrmsSalaryCalculator: React.FC = () => {
  const [designation, setDesignation] = useState<'Senior PGT (Class 11-12)' | 'TGT Teacher' | 'Lab Assistant' | 'Administrative Officer'>('Senior PGT (Class 11-12)');
  const [basePay, setBasePay] = useState<number>(55000);
  const [includeSpecialAllowance, setIncludeSpecialAllowance] = useState<boolean>(true);
  const [taxRegime, setTaxRegime] = useState<'New Regime (115BAC)' | 'Old Regime'>('New Regime (115BAC)');

  // Calculations
  const hra = Math.round(basePay * 0.24); // 24% HRA
  const da = Math.round(basePay * 0.38); // 38% DA
  const specialAllowance = includeSpecialAllowance ? 8500 : 0; // Board Exam invigilation / Lab duty
  const grossPay = basePay + hra + da + specialAllowance;

  // Deductions
  const epfDeduction = Math.min(Math.round(basePay * 0.12), 1800);
  const professionalTax = 200;
  
  // Tax estimation
  const annualGross = grossPay * 12;
  let estimatedAnnualTax = 0;
  if (taxRegime === 'New Regime (115BAC)') {
    if (annualGross > 1000000) {
      estimatedAnnualTax = (annualGross - 1000000) * 0.15 + 60000;
    } else if (annualGross > 700000) {
      estimatedAnnualTax = (annualGross - 700000) * 0.10 + 30000;
    } else {
      estimatedAnnualTax = 0; // Standard rebate up to 7L
    }
  } else {
    // Old regime with standard 1.5L 80C deduction
    const taxableOld = Math.max(0, annualGross - 150000 - 50000);
    if (taxableOld > 1000000) {
      estimatedAnnualTax = (taxableOld - 1000000) * 0.30 + 112500;
    } else if (taxableOld > 500000) {
      estimatedAnnualTax = (taxableOld - 500000) * 0.20 + 12500;
    } else {
      estimatedAnnualTax = 0;
    }
  }

  const monthlyTds = Math.round(estimatedAnnualTax / 12);
  const netSalary = grossPay - epfDeduction - professionalTax - monthlyTds;

  const handleDesignationChange = (deg: 'Senior PGT (Class 11-12)' | 'TGT Teacher' | 'Lab Assistant' | 'Administrative Officer') => {
    setDesignation(deg);
    if (deg === 'Senior PGT (Class 11-12)') setBasePay(55000);
    else if (deg === 'TGT Teacher') setBasePay(42000);
    else if (deg === 'Lab Assistant') setBasePay(28000);
    else setBasePay(35000);
  };

  return (
    <div id="hrms-salary-calculator-container" className="bg-[#161e31] border border-white/10 rounded-2xl p-5 text-[#f8fafc] shadow-2xl backdrop-blur-md">
      <div id="calculator-header" className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fb923c] to-[#ea580c] flex items-center justify-center text-[#0c1222] font-bold shadow-lg shadow-[#fb923c]/20">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg text-white flex items-center gap-2">
              Interactive HRMS Payroll & Tax Engine
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#fb923c]/20 text-[#fb923c] border border-[#fb923c]/30 uppercase tracking-wide">Live Simulation</span>
            </h4>
            <p className="text-xs text-slate-400">Simulate faculty basic pay, allowances, EPF, and dual-tax proration</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="md:col-span-5 space-y-4 bg-[#0c1222] p-4 rounded-xl border border-white/5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Faculty Grade / Designation</label>
            <div className="grid grid-cols-2 gap-2">
              {(['Senior PGT (Class 11-12)', 'TGT Teacher', 'Lab Assistant', 'Administrative Officer'] as const).map((deg) => (
                <button
                  key={deg}
                  id={`btn-designation-${deg.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => handleDesignationChange(deg)}
                  className={`text-xs px-2.5 py-2 rounded-lg text-left transition-all font-medium border ${
                    designation === deg
                      ? 'bg-[#fb923c]/20 border-[#fb923c] text-[#fb923c] font-semibold shadow-sm'
                      : 'bg-[#161e31] border-white/5 text-slate-400 hover:border-white/15'
                  }`}
                >
                  {deg}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-slate-300">Base Salary Grade</label>
              <span className="text-sm font-bold text-[#fb923c]">₹{basePay.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="20000"
              max="100000"
              step="1000"
              value={basePay}
              onChange={(e) => setBasePay(Number(e.target.value))}
              className="w-full accent-[#fb923c] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>₹20,000</span>
              <span>₹60,000</span>
              <span>₹100,000</span>
            </div>
          </div>

          <div className="pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300 font-medium select-none">
              <input
                type="checkbox"
                checked={includeSpecialAllowance}
                onChange={(e) => setIncludeSpecialAllowance(e.target.checked)}
                className="w-4 h-4 accent-[#fb923c] rounded cursor-pointer"
              />
              <span>Include Board Exam Duty & Special Lab Allowance (+₹8,500)</span>
            </label>
          </div>

          <div className="pt-2 border-t border-white/10">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Income Tax Regime</label>
            <div className="grid grid-cols-2 gap-2">
              {(['New Regime (115BAC)', 'Old Regime'] as const).map((reg) => (
                <button
                  key={reg}
                  id={`btn-tax-regime-${reg.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setTaxRegime(reg)}
                  className={`text-xs py-2 px-2 rounded-lg text-center font-medium border transition-all ${
                    taxRegime === reg
                      ? 'bg-blue-600/20 border-blue-500 text-blue-300 font-semibold'
                      : 'bg-[#161e31] border-white/5 text-slate-400'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results & Payslip View */}
        <div className="md:col-span-7 bg-[#0c1222] p-4 rounded-xl border border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#fb923c]" />
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wide">Live Monthly Payslip Breakdown</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">Auto-Calculated</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              {/* Earnings */}
              <div className="space-y-1.5 bg-[#161e31] p-3 rounded-lg border border-white/5">
                <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Gross Earnings
                </p>
                <div className="flex justify-between text-slate-300">
                  <span>Basic Pay:</span>
                  <span className="font-mono">₹{basePay.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>HRA (24%):</span>
                  <span className="font-mono">₹{hra.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>DA (38%):</span>
                  <span className="font-mono">₹{da.toLocaleString()}</span>
                </div>
                {includeSpecialAllowance && (
                  <div className="flex justify-between text-slate-300">
                    <span>Special Duty:</span>
                    <span className="font-mono">₹{specialAllowance.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-emerald-400 border-t border-white/10 pt-1.5">
                  <span>Total Gross:</span>
                  <span className="font-mono">₹{grossPay.toLocaleString()}</span>
                </div>
              </div>

              {/* Deductions */}
              <div className="space-y-1.5 bg-[#161e31] p-3 rounded-lg border border-white/5">
                <p className="text-[11px] font-bold text-rose-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Monthly Deductions
                </p>
                <div className="flex justify-between text-slate-300">
                  <span>EPF (12%):</span>
                  <span className="font-mono">₹{epfDeduction.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Prof Tax:</span>
                  <span className="font-mono">₹{professionalTax}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>TDS Tax:</span>
                  <span className="font-mono">₹{monthlyTds.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-rose-400 border-t border-white/10 pt-1.5">
                  <span>Total Deductions:</span>
                  <span className="font-mono">₹{(epfDeduction + professionalTax + monthlyTds).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Net Pay Callout */}
          <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-[#fb923c]/20 via-[#ea580c]/20 to-blue-600/20 border border-[#fb923c]/40 flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#fb923c] font-semibold">Take-Home Monthly Salary (Net Disbursal)</p>
              <p className="text-2xl font-black text-white font-mono flex items-center gap-1">
                ₹{netSalary.toLocaleString()}
                <span className="text-xs font-normal text-slate-400">/ month</span>
              </p>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <DollarSign className="w-3.5 h-3.5" /> Ready for Bank NEFT
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
