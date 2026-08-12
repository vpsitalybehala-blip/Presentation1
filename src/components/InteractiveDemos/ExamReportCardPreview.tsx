import React, { useState } from 'react';
import { FileSpreadsheet, Award, CheckCircle2, FileText, BarChart2 } from 'lucide-react';

export const ExamReportCardPreview: React.FC = () => {
  const [selectedStudent, setSelectedStudent] = useState<'Aarav Sharma (Science)' | 'Ananya Roy (Commerce)' | 'Rohan Verma (Arts)'>('Aarav Sharma (Science)');

  const studentData = {
    'Aarav Sharma (Science)': {
      rollNo: 'HS-2026-1201',
      classSection: 'Class 12-A (PCM + CS)',
      stream: 'Science',
      subjects: [
        { name: 'Physics', theory: 62, practical: 28, maxTheory: 70, maxPractical: 30 },
        { name: 'Chemistry', theory: 65, practical: 29, maxTheory: 70, maxPractical: 30 },
        { name: 'Mathematics', theory: 88, practical: 0, maxTheory: 100, maxPractical: 0 },
        { name: 'Computer Science', theory: 67, practical: 29, maxTheory: 70, maxPractical: 30 },
        { name: 'English Core', theory: 84, practical: 0, maxTheory: 100, maxPractical: 0 }
      ]
    },
    'Ananya Roy (Commerce)': {
      rollNo: 'HS-2026-1245',
      classSection: 'Class 12-C (Accounts + Eco)',
      stream: 'Commerce',
      subjects: [
        { name: 'Accountancy', theory: 72, practical: 19, maxTheory: 80, maxPractical: 20 },
        { name: 'Business Studies', theory: 75, practical: 19, maxTheory: 80, maxPractical: 20 },
        { name: 'Economics', theory: 70, practical: 18, maxTheory: 80, maxPractical: 20 },
        { name: 'Applied Mathematics', theory: 82, practical: 0, maxTheory: 100, maxPractical: 0 },
        { name: 'English Core', theory: 89, practical: 0, maxTheory: 100, maxPractical: 0 }
      ]
    },
    'Rohan Verma (Arts)': {
      rollNo: 'HS-2026-1289',
      classSection: 'Class 12-E (Humanities)',
      stream: 'Arts',
      subjects: [
        { name: 'History', theory: 74, practical: 18, maxTheory: 80, maxPractical: 20 },
        { name: 'Political Science', theory: 76, practical: 19, maxTheory: 80, maxPractical: 20 },
        { name: 'Psychology', theory: 60, practical: 28, maxTheory: 70, maxPractical: 30 },
        { name: 'Sociology', theory: 78, practical: 18, maxTheory: 80, maxPractical: 20 },
        { name: 'English Core', theory: 86, practical: 0, maxTheory: 100, maxPractical: 0 }
      ]
    }
  };

  const current = studentData[selectedStudent];

  // Calculate totals
  let totalObtained = 0;
  let totalMax = 0;

  current.subjects.forEach((s) => {
    totalObtained += s.theory + s.practical;
    totalMax += s.maxTheory + s.maxPractical;
  });

  const percentage = ((totalObtained / totalMax) * 100).toFixed(1);

  return (
    <div id="exam-report-card-container" className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-5 text-slate-100 shadow-2xl backdrop-blur-md">
      <div id="exam-header" className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-white flex items-center gap-2">
              Higher Secondary Board Exam & Report Card Generator
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">CBSE / State Format</span>
            </h4>
            <p className="text-xs text-slate-400">Theory/Practical mark splits, automatic CGPA, and print-ready report card</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {(Object.keys(studentData) as (keyof typeof studentData)[]).map((st) => (
          <button
            key={st}
            id={`btn-student-${st.split(' ')[0].toLowerCase()}`}
            onClick={() => setSelectedStudent(st)}
            className={`text-xs px-3 py-2 rounded-xl border font-semibold transition-all ${
              selectedStudent === st
                ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Report Card Paper View */}
      <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-3 gap-2">
          <div>
            <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">Class 12 Board Progress Card</span>
            <h5 className="text-base font-bold text-white">{selectedStudent.split(' ')[0]} {selectedStudent.split(' ')[1]}</h5>
            <p className="text-xs text-slate-400">{current.classSection} • Roll No: {current.rollNo}</p>
          </div>
          <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 p-2.5 rounded-xl text-right">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Overall Aggregate</span>
            <span className="text-xl font-black text-amber-300 font-mono">{percentage}%</span>
            <span className="text-[10px] block text-emerald-400 font-semibold">Grade: A1 (Passed)</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-300 border-collapse">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-semibold uppercase text-[10px]">
                <th className="p-2.5">Subject</th>
                <th className="p-2.5">Theory (Obt/Max)</th>
                <th className="p-2.5">Practical (Obt/Max)</th>
                <th className="p-2.5">Total Marks</th>
                <th className="p-2.5">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {current.subjects.map((sub, idx) => {
                const subTotal = sub.theory + sub.practical;
                const subMax = sub.maxTheory + sub.maxPractical;
                const pct = (subTotal / subMax) * 100;
                let grade = 'A1';
                if (pct < 90 && pct >= 80) grade = 'A2';
                else if (pct < 80 && pct >= 70) grade = 'B1';
                else if (pct < 70) grade = 'B2';

                return (
                  <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                    <td className="p-2.5 font-semibold text-white">{sub.name}</td>
                    <td className="p-2.5 font-mono">{sub.theory} / {sub.maxTheory}</td>
                    <td className="p-2.5 font-mono">{sub.maxPractical > 0 ? `${sub.practical} / ${sub.maxPractical}` : 'N/A'}</td>
                    <td className="p-2.5 font-mono font-bold text-amber-300">{subTotal} / {subMax}</td>
                    <td className="p-2.5 font-bold text-emerald-400">{grade}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center pt-2 text-xs text-slate-400">
          <span className="flex items-center gap-1.5 text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Digital Signature Verified by Principal & Board Controller
          </span>
          <button className="px-3 py-1.5 bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/40 rounded-lg flex items-center gap-1.5 font-medium transition-all">
            <FileText className="w-3.5 h-3.5" /> Download CBSE Report Card PDF
          </button>
        </div>
      </div>
    </div>
  );
};
