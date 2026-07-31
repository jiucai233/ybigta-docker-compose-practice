
import React from 'react';
import { GuessRecord } from '../types';
import { CheckCircle2, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

interface DataListProps {
  participants: GuessRecord[];
  isLoading: boolean;
}

export const DataList: React.FC<DataListProps> = ({ participants, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-500 font-medium">기록 조회 중...</p>
      </div>
    );
  }

  if (participants.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
        <p className="text-slate-400">아직 도전 기록이 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">플레이어</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">Guess</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">결과</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">차이</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">시간</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {participants.map((p) => (
            <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-4 py-4 font-semibold text-slate-700">
                {p.name} <span className="text-xs font-normal text-slate-400 ml-1">({p.department})</span>
              </td>
              <td className="px-4 py-4 text-center font-mono text-lg font-bold text-slate-800">{p.guess}</td>
              <td className="px-4 py-4">
                <div className="flex justify-center">
                  {p.result === 'CORRECT' ? (
                    <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-emerald-200">
                      <CheckCircle2 className="w-3 h-3" /> 정답
                    </span>
                  ) : p.result === 'TOO_HIGH' ? (
                    <span className="flex items-center gap-1 text-rose-600 bg-rose-50 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-rose-200">
                      <ArrowUpCircle className="w-3 h-3" /> High
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-amber-600 bg-amber-50 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-amber-200">
                      <ArrowDownCircle className="w-3 h-3" /> Low
                    </span>
                  )}
                </div>
              </td>
              <td className="px-4 py-4 text-center text-slate-500 font-mono">{p.distance}</td>
              <td className="px-4 py-4 text-right text-xs text-slate-400 font-mono">
                {p.createdAt ? new Date(p.createdAt).toLocaleTimeString() : '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
