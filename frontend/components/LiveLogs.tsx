
import React from 'react';
import { LogEntry } from '../types';

interface LiveLogsProps {
  logs: LogEntry[];
}

export const LiveLogs: React.FC<LiveLogsProps> = ({ logs }) => {
  return (
    <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs h-[200px] overflow-y-auto border border-slate-700 shadow-inner">
      {logs.length === 0 ? (
        <div className="flex items-center justify-center h-full text-slate-600">
          파이프라인 활동 대기 중...
        </div>
      ) : (
        <div className="space-y-1.5">
          {logs.map((log) => (
            <div key={log.id} className="flex gap-3 border-b border-slate-800 pb-1 last:border-0">
              <span className="text-slate-500 whitespace-nowrap">[{log.timestamp}]</span>
              <span className={`
                ${log.type === 'success' ? 'text-emerald-400' : ''}
                ${log.type === 'error' ? 'text-rose-400' : ''}
                ${log.type === 'info' ? 'text-indigo-400' : ''}
              `}>
                {log.message}
              </span>
            </div>
          ))}
          <div className="animate-pulse flex gap-2 text-emerald-500">
            <span className="font-bold">{'>'}</span>
            <div className="w-2 h-4 bg-emerald-500" />
          </div>
        </div>
      )}
    </div>
  );
};
