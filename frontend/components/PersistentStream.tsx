
import React, { useMemo } from 'react';
import { Database, Zap, Clock, CheckCircle2, TrendingUp, Users } from 'lucide-react';
import { PersistentEvent, GuessRecord, UserStats } from '../types';

interface PersistentStreamProps {
  events: PersistentEvent[];
}

export const PersistentStream: React.FC<PersistentStreamProps> = ({ events }) => {
  const pgEvents = events.filter(e => e.target === 'POSTGRESQL');
  
  // Aggregate stats from events for the "Redis" view simulation
  const aggregatedStats = useMemo(() => {
    const statsMap: Record<string, UserStats> = {};
    
    // We process all events to build the current state of "Redis" analytics
    pgEvents.forEach(event => {
      const data = JSON.parse(event.data) as GuessRecord;
      const key = `${data.name}-${data.department}`;
      
      if (!statsMap[key]) {
        statsMap[key] = {
          name: data.name,
          department: data.department,
          totalAttempts: 0,
          correctAnswers: 0,
          accuracyRate: 0,
          lastActive: event.timestamp
        };
      }
      
      statsMap[key].totalAttempts += 1;
      if (data.result === 'CORRECT') {
        statsMap[key].correctAnswers += 1;
      }
      statsMap[key].accuracyRate = Math.round((statsMap[key].correctAnswers / statsMap[key].totalAttempts) * 100);
      statsMap[key].lastActive = event.timestamp;
    });

    return Object.values(statsMap).sort((a, b) => b.totalAttempts - a.totalAttempts);
  }, [events]);

  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-600 border-2 border-dashed border-slate-800 rounded-xl">
        <Database className="w-12 h-12 mb-3 opacity-20" />
        <p className="text-sm">파이프라인이 비어있습니다. 데이터를 입력하여 분석을 시작하세요!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* PostgreSQL: RAW Transaction Log */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-400">
            <Database className="w-4 h-4" />
            <h4 className="text-sm font-bold uppercase tracking-wider">PostgreSQL (Raw History)</h4>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Table: game_history</span>
        </div>
        
        <div className="bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto max-h-[400px] custom-scrollbar">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-slate-800/80 sticky top-0 z-10">
                <tr>
                  <th className="px-3 py-2 text-slate-400 font-bold uppercase">Time</th>
                  <th className="px-3 py-2 text-slate-400 font-bold uppercase">User</th>
                  <th className="px-3 py-2 text-slate-400 font-bold uppercase">Guess</th>
                  <th className="px-3 py-2 text-slate-400 font-bold uppercase">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {pgEvents.map((event) => {
                  const data = JSON.parse(event.data) as GuessRecord;
                  return (
                    <tr key={event.id} className="hover:bg-slate-800/50 transition-colors animate-in fade-in slide-in-from-left-2 duration-300">
                      <td className="px-3 py-3 text-slate-500 font-mono">{event.timestamp}</td>
                      <td className="px-3 py-3 text-slate-200">
                        <span className="font-bold">{data.name}</span>
                      </td>
                      <td className="px-3 py-3 font-mono font-bold text-indigo-400">{data.guess}</td>
                      <td className="px-3 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${
                          data.result === 'CORRECT' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' : 'text-slate-400 border-slate-700 bg-slate-800'
                        }`}>
                          {data.result}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Redis: Real-time Analytics (Aggregated Stats) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-400">
            <Zap className="w-4 h-4" />
            <h4 className="text-sm font-bold uppercase tracking-wider">Redis Real-time Analytics</h4>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-500 font-mono">In-Memory Aggregation</span>
          </div>
        </div>

        <div className="bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto max-h-[400px] custom-scrollbar">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-slate-800/80 sticky top-0 z-10">
                <tr>
                  <th className="px-3 py-2 text-slate-400 font-bold uppercase">User (Dept)</th>
                  <th className="px-3 py-2 text-slate-400 font-bold uppercase text-center">Attempts</th>
                  <th className="px-3 py-2 text-slate-400 font-bold uppercase text-center">Correct</th>
                  <th className="px-3 py-2 text-slate-400 font-bold uppercase">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {aggregatedStats.map((stat, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                    <td className="px-3 py-3">
                      <div className="text-slate-200 font-bold">{stat.name}</div>
                      <div className="text-[9px] text-slate-500">{stat.department}</div>
                    </td>
                    <td className="px-3 py-3 text-center text-indigo-400 font-mono font-bold">{stat.totalAttempts}</td>
                    <td className="px-3 py-3 text-center text-emerald-400 font-mono font-bold">{stat.correctAnswers}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden min-w-[60px]">
                          <div 
                            className="h-full bg-amber-500 transition-all duration-1000" 
                            style={{ width: `${stat.accuracyRate}%` }}
                          />
                        </div>
                        <span className="font-mono text-amber-400 font-bold">{stat.accuracyRate}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {aggregatedStats.length === 0 && (
              <div className="py-20 text-center text-slate-700 italic border border-dashed border-slate-800 rounded-xl m-2">
                Waiting for streaming data...
              </div>
            )}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0f172a;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}} />
    </div>
  );
};
