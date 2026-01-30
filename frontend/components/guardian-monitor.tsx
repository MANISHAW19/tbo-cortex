"use client";

import { ShieldCheck, Leaf, TrendingUp, AlertCircle } from "lucide-react";

interface GuardianProps {
  stats: any;
}

export function GuardianMonitor({ stats }: GuardianProps) {
  return (
    <div className="h-full bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-16 border-b bg-gray-900 flex items-center px-4 gap-2">
        <ShieldCheck className="text-green-400" size={20} />
        <h2 className="font-bold text-white tracking-wide">GUARDIAN</h2>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        
        {/* Metric 1: Savings */}
        <div className="bg-green-50 p-4 rounded-xl border border-green-100">
          <div className="flex items-center gap-2 text-green-700 mb-1">
            <TrendingUp size={16} />
            <span className="text-xs font-bold uppercase">Session Savings</span>
          </div>
          <div className="text-3xl font-bold text-gray-800">
            ${stats ? stats.savings : "0"}
          </div>
          <div className="text-xs text-gray-500 mt-1">vs. Market Average</div>
        </div>

        {/* Metric 2: Sustainability */}
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
          <div className="flex items-center gap-2 text-blue-700 mb-1">
            <Leaf size={16} />
            <span className="text-xs font-bold uppercase">Eco Score</span>
          </div>
          <div className="text-2xl font-bold text-gray-800">
            {stats ? stats.co2_score : "--"}
          </div>
          <div className="text-xs text-gray-500 mt-1">Carbon Offset Active</div>
        </div>

        {/* Metric 3: Policy */}
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
           <div className="flex items-center gap-2 text-gray-600 mb-2">
            <AlertCircle size={16} />
            <span className="text-xs font-bold uppercase">Policy Check</span>
          </div>
          {stats?.policy_check ? (
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-200">
                  PASSED
              </span>
          ) : (
             <span className="text-gray-400 text-sm italic">Waiting for input...</span>
          )}
        </div>

      </div>
      
      <div className="mt-auto p-4 bg-gray-50 text-center text-[10px] text-gray-400 uppercase tracking-widest font-semibold">
        TBO Financial Engine
      </div>
    </div>
  );
}