
import React from 'react';
import { Smartphone, Server, Database, HardDrive, CheckCircle2 } from 'lucide-react';
import { PipelineStage } from '../types';

interface PipelineVisualizerProps {
  stage: PipelineStage;
}

export const PipelineVisualizer: React.FC<PipelineVisualizerProps> = ({ stage }) => {
  const getGlowClass = (targetStage: PipelineStage | PipelineStage[]) => {
    const isActive = Array.isArray(targetStage) ? targetStage.includes(stage) : stage === targetStage;
    return isActive ? 'ring-4 ring-indigo-400 ring-opacity-50 scale-110 shadow-indigo-200' : 'opacity-60 grayscale-[50%]';
  };

  return (
    <div className="relative py-16 px-4 bg-slate-900 rounded-3xl border border-slate-700 overflow-hidden min-h-[400px] flex items-center">
      <div className="absolute inset-0 opacity-[0.1] pointer-events-none" style={{backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>

      <div className="flex flex-col lg:flex-row items-center justify-around w-full relative z-10">
        <div className="flex flex-col items-center group relative">
          <div className={`w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center border-2 border-indigo-500 transition-all duration-500 ${getGlowClass(['FRONTEND', 'IDLE'])}`}>
            <Smartphone className="w-10 h-10 text-indigo-600" />
          </div>
          <div className="mt-4 text-center">
            <h4 className="font-bold text-white">Frontend</h4>
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Client App</span>
          </div>
        </div>

        <div className="relative flex-1 flex justify-center items-center py-8 lg:py-0">
          <div className="h-1 w-24 bg-slate-700 rounded-full overflow-hidden relative" />
        </div>

        <div className="flex flex-col items-center group relative">
          <div className={`w-24 h-24 bg-white rounded-2xl shadow-xl flex items-center justify-center border-2 border-violet-500 transition-all duration-500 ${getGlowClass(['BACKEND', 'IDLE'])}`}>
            <Server className="w-12 h-12 text-violet-600" />
          </div>
          <div className="mt-4 text-center">
            <h4 className="font-bold text-white">Backend</h4>
            <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">Express API</span>
          </div>
        </div>

        <div className="relative flex-1 flex flex-col justify-center items-center gap-12 py-8 lg:py-0 px-4">
           <div className="w-full flex items-center gap-2">
             <div className="h-1 flex-1 bg-slate-700 rounded-full overflow-hidden relative" />
           </div>
           <div className="w-full flex items-center gap-2">
             <div className="h-1 flex-1 bg-slate-700 rounded-full overflow-hidden relative" />
           </div>
        </div>

        <div className="flex flex-col gap-10">
          <div className="flex items-center gap-4 group">
            <div className={`w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center border-2 border-emerald-500 transition-all duration-500 ${getGlowClass(['PERSISTING', 'COMPLETED', 'IDLE'])}`}>
              <Database className="w-8 h-8 text-emerald-600" />
            </div>
            <div className="text-left">
              <h4 className="font-bold text-white text-sm">PostgreSQL</h4>
              <p className="text-[10px] text-emerald-400">Structured Data</p>
            </div>
          </div>

          <div className="flex items-center gap-4 group">
            <div className={`w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center border-2 border-orange-500 transition-all duration-500 ${getGlowClass(['PERSISTING', 'COMPLETED', 'IDLE'])}`}>
              <HardDrive className="w-8 h-8 text-orange-600" />
            </div>
            <div className="text-left">
              <h4 className="font-bold text-white text-sm">MinIO</h4>
              <p className="text-[10px] text-orange-400">Object Storage</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
