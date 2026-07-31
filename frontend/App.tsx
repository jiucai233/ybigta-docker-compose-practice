
import React, { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { DataForm } from './components/DataForm';
import { DataList } from './components/DataList';
import { SetupGuide } from './components/SetupGuide';
import { LiveLogs } from './components/LiveLogs';
import { PersistentStream } from './components/PersistentStream';
import { ViewMode, GuessRecord, PipelineStage, LogEntry, PersistentEvent } from './types';
import { Database, LayoutDashboard, Terminal, Trophy, Activity, Grid, Zap, Monitor, Globe, Smartphone, Apple } from 'lucide-react';

const TARGET_NUMBER = 42; 

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>(ViewMode.DASHBOARD);
  const [attempts, setAttempts] = useState<GuessRecord[]>([]);
  const [persistentEvents, setPersistentEvents] = useState<PersistentEvent[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const [currentStage, setCurrentStage] = useState<PipelineStage>('IDLE');
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // 현재 호스트 정보 가져오기
  const currentHost = window.location.hostname;
  const currentPort = window.location.port;

  const getApiUrl = (path: string) => {
    let backendPort = 5000;
    if (currentPort && currentPort.startsWith('30')) {
      backendPort = parseInt(currentPort.replace('30', '50'));
    }
    
    const baseUrl = currentHost === 'localhost' ? `http://localhost:${backendPort}` : `http://${currentHost}:${backendPort}`;
    return `${baseUrl}${path}`;
  };

  const addLog = useCallback((message: string, type: 'info' | 'success' | 'error' = 'info') => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    };
    setLogs(prev => [newLog, ...prev].slice(0, 10));
  }, []);

  const addPersistentEvent = (target: 'POSTGRESQL' | 'REDIS', data: any) => {
    const newEvent: PersistentEvent = {
      id: Math.random().toString(36).substr(2, 9),
      target,
      timestamp: new Date().toLocaleTimeString(),
      data: JSON.stringify(data),
      status: 'SUCCESS'
    };
    setPersistentEvents(prev => [newEvent, ...prev].slice(0, 100));
  };

  const fetchHistory = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(getApiUrl('/api/history'));
      if (response.ok) {
        const data = await response.json();
        setAttempts(data);
      } else {
        throw new Error('Fetch failed');
      }
    } catch (error) {
      addLog("서버 연결 대기 중...", "info");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleGuessSubmit = async (data: Omit<GuessRecord, 'id' | 'result' | 'distance' | 'createdAt'>) => {
    setCurrentStage('FRONTEND');
    addLog(`[Request] Sending to ${getApiUrl('/api/guess')}`);
    
    await new Promise(resolve => setTimeout(resolve, 600));
    
    setCurrentStage('BACKEND');
    try {
      const response = await fetch(getApiUrl('/api/guess'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('API Error');
      
      const resultData = await response.json();
      
      setCurrentStage('PERSISTING');
      addPersistentEvent('POSTGRESQL', resultData);
      
      await new Promise(resolve => setTimeout(resolve, 400));
      addPersistentEvent('REDIS', { type: 'UPDATE', user: data.name });
      
      setAttempts(prev => [resultData, ...prev]);
      setCurrentStage('COMPLETED');
      addLog(`[Success] Pipeline finished on ${currentHost}`, 'success');
    } catch (error) {
      addLog("데이터 전송 실패", "error");
      setCurrentStage('IDLE');
    }
    
    setTimeout(() => setCurrentStage('IDLE'), 1500);
  };

  return (
    <Layout currentView={view} setView={setView}>
      {/* Network Info Bar & OS Status */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="bg-slate-900 text-slate-400 px-4 py-2 rounded-xl border border-slate-800 flex items-center gap-3 text-xs shadow-lg">
          <Monitor className="w-4 h-4 text-indigo-400" />
          <span>Server: <b className="text-white">{currentHost}</b></span>
          <span className="w-px h-3 bg-slate-700 mx-1"></span>
          <Globe className="w-4 h-4 text-emerald-400" />
          <span>API URL: <b className="text-white font-mono">{getApiUrl('')}</b></span>
        </div>

        <div className="flex gap-2">
          <div className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg flex items-center gap-2 text-[10px] font-bold text-slate-500 shadow-sm">
            <Apple className="w-3 h-3 text-slate-800" /> Mac Supported
          </div>
          <div className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg flex items-center gap-2 text-[10px] font-bold text-slate-500 shadow-sm">
            <Smartphone className="w-3 h-3 text-indigo-500" /> Mobile Ready
          </div>
        </div>
      </div>

      {view === ViewMode.DASHBOARD && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-6">
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-4 text-indigo-600">
                <Trophy className="w-5 h-5" />
                <h2 className="text-lg font-bold">Guess My Number</h2>
              </div>
              <DataForm onSubmit={handleGuessSubmit} disabled={currentStage !== 'IDLE'} />
            </section>

            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-4 text-indigo-600">
                <Terminal className="w-5 h-5" />
                <h2 className="text-lg font-bold">실시간 파이프라인 로그</h2>
              </div>
              <LiveLogs logs={logs} />
            </section>
          </div>

          <div className="lg:col-span-7">
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 min-h-[550px]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-indigo-600">
                  <LayoutDashboard className="w-5 h-5" />
                  <h2 className="text-lg font-bold">전체 도전 기록 (RDB)</h2>
                </div>
                <button 
                  onClick={fetchHistory}
                  className="text-sm bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-full transition-colors font-bold text-slate-600"
                >
                  새로고침
                </button>
              </div>
              <DataList participants={attempts} isLoading={isLoading} />
            </section>
          </div>
        </div>
      )}

      {view === ViewMode.ARCHITECTURE && (
        <section className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-800">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2 text-white">
                <Grid className="w-6 h-6 text-indigo-400" />
                <h3 className="text-xl font-bold tracking-tight">실시간 영속화 & 분석 대시보드</h3>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-xs font-bold animate-pulse border border-indigo-500/20">
                <Activity className="w-3 h-3" /> Live Pipeline
              </div>
            </div>
            <PersistentStream events={persistentEvents} />
          </div>
        </section>
      )}

      {view === ViewMode.SETUP_GUIDE && <SetupGuide />}
    </Layout>
  );
};

export default App;
