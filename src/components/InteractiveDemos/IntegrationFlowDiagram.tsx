import React, { useState } from 'react';
import { Workflow, UserCheck, CreditCard, ArrowRightLeft, ShieldCheck, Database, Laptop, RefreshCw } from 'lucide-react';

export const IntegrationFlowDiagram: React.FC = () => {
  const [activeNode, setActiveNode] = useState<'schedule' | 'staff-concession' | 'attendance' | 'finance'>('schedule');

  const nodes = [
    {
      id: 'schedule',
      title: '1. Faculty Timetable Allocation',
      source: 'HRMS Staff Database',
      destination: 'SMS Class Schedule & Substitute Engine',
      description: 'When a PGT Physics teacher applies for leave in HRMS, the system immediately checks SMS class timetables, alerts the Academic Head, and auto-suggests available free-period teachers for Class 12 Science.',
      benefits: ['Zero empty classroom periods', 'Automated substitution logs', 'Teacher workload balancing']
    },
    {
      id: 'staff-concession',
      title: '2. Staff Child Fee Waiver Sync',
      source: 'SMS Student Fee Ledger',
      destination: 'HRMS Payroll & Tax (Form 16) Engine',
      description: 'Fee concessions granted to staff children in SMS are automatically reported to HRMS Payroll as perquisite/tax benefits, ensuring 100% compliance with income tax rules without manual accounting entries.',
      benefits: ['Instant cross-system ledger posting', 'Perquisite tax compliance', 'Eliminates dual data entry']
    },
    {
      id: 'attendance',
      title: '3. Unified Biometric Gate Attendance',
      source: 'Gate Hardware / RFID Terminal',
      destination: 'HRMS Staff Payroll & SMS Parent App',
      description: 'Single biometric hardware terminal logs both staff and student entry. Staff logs route to HRMS for late-mark/payroll calculations, while student logs trigger instant SMS/WhatsApp alerts to parents.',
      benefits: ['Single hardware infrastructure', 'Sub-second parent notification', 'Foolproof attendance accuracy']
    },
    {
      id: 'finance',
      title: '4. Executive Financial Board Ledger',
      source: 'SMS Fee Revenue + HRMS Salary Expense',
      destination: 'Management Board Real-Time Dashboard',
      description: 'Executive management views live net cashflow, comparing student fee collection progress in SMS against upcoming staff payroll liabilities in HRMS in a single consolidated report.',
      benefits: ['Complete fiscal visibility', 'Working capital forecasting', 'One-click Board PDF reports']
    }
  ];

  const current = nodes.find((n) => n.id === activeNode) || nodes[0];

  return (
    <div id="integration-flow-container" className="bg-slate-900/90 border border-blue-500/30 rounded-2xl p-5 text-slate-100 shadow-2xl backdrop-blur-md">
      <div id="integration-header" className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Workflow className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-white flex items-center gap-2">
              HRMS + SMS Unified Integration Engine
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">Bi-Directional Sync</span>
            </h4>
            <p className="text-xs text-slate-400">Click any flow node below to see live cross-system data synchronization</p>
          </div>
        </div>
      </div>

      {/* Nodes Selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
        {nodes.map((node) => (
          <button
            key={node.id}
            id={`node-${node.id}`}
            onClick={() => setActiveNode(node.id as any)}
            className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
              activeNode === node.id
                ? 'bg-gradient-to-br from-blue-600/30 via-indigo-600/20 to-orange-500/10 border-blue-400 text-white shadow-lg shadow-blue-500/10'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] uppercase font-bold text-amber-400">Integration Node</span>
              <RefreshCw className={`w-3 h-3 ${activeNode === node.id ? 'animate-spin text-blue-400' : 'text-slate-600'}`} />
            </div>
            <p className="text-xs font-bold line-clamp-1">{node.title}</p>
          </button>
        ))}
      </div>

      {/* Detailed Interactive Flow Panel */}
      <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-5 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Source Module</p>
              <p className="text-sm font-bold text-amber-300">{current.source}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-blue-400 font-mono text-xs bg-blue-950/80 px-4 py-2 rounded-full border border-blue-800 animate-pulse">
            <ArrowRightLeft className="w-4 h-4" /> Real-time API Sync <ArrowRightLeft className="w-4 h-4" />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="p-3 bg-orange-500/10 border border-orange-500/30 rounded-xl text-orange-400">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Destination Module</p>
              <p className="text-sm font-bold text-orange-300">{current.destination}</p>
            </div>
          </div>
        </div>

        <div>
          <h5 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
            <Database className="w-4 h-4 text-blue-400" /> Operational Impact & Process Automation:
          </h5>
          <p className="text-xs text-slate-300 leading-relaxed mb-4 bg-slate-900/40 p-3 rounded-lg border border-slate-800">
            {current.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {current.benefits.map((b, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-950/30 border border-emerald-800/40 p-2.5 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
