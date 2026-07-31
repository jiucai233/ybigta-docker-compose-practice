
import React, { useState } from 'react';
import { Terminal, Copy, Check, FileCode, Zap, Database, Globe, Link, Server, ShieldCheck, Share2, AlertTriangle, Apple, Laptop } from 'lucide-react';

export const SetupGuide: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const portSnippet = `# docker-compose.yaml 수정 예시
frontend:
  ports:
    - "3001:80"  # 3000번이 이미 사용 중이면 3001로 변경

backend:
  ports:
    - "5001:5000" # 5000번이 이미 사용 중이면 5001로 변경`;

  return (
    <div className="space-y-8 pb-10">
      {/* OS 호환성 알림 */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 bg-emerald-50 border-l-4 border-emerald-400 p-5 rounded-r-xl">
          <h4 className="text-emerald-800 font-bold mb-1 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Multi-OS 지원 확인
          </h4>
          <p className="text-emerald-700 text-sm leading-relaxed">
            Windows는 물론, <strong>Mac(Intel/Apple Silicon)</strong> 및 Linux 환경을 모두 지원합니다. 모든 이미지는 Multi-arch로 빌드되어 있습니다.
          </p>
        </div>
        <div className="flex-1 bg-indigo-50 border-l-4 border-indigo-400 p-5 rounded-r-xl">
          <h4 className="text-indigo-800 font-bold mb-1 flex items-center gap-2">
            <Apple className="w-4 h-4" /> Mac 사용자 팁
          </h4>
          <p className="text-indigo-700 text-sm leading-relaxed">
            Mac에서 포트 충돌이 발생하면 <strong>AirPlay 수신 모드</strong>가 5000번 포트를 쓰지 않는지 확인해 보세요.
          </p>
        </div>
      </div>

      {/* 다중 사용자 충돌 해결 */}
      <section className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
        <div className="flex items-center gap-2 mb-4 text-amber-800">
          <AlertTriangle className="w-5 h-5" />
          <h3 className="text-lg font-bold">포트 충돌 해결 (공통)</h3>
        </div>
        <p className="text-sm text-amber-700 mb-4 leading-relaxed">
          동일 서버 PC에서 여러 명이 실습할 경우 포트 충돌이 발생합니다. <code>docker-compose.yaml</code>에서 포트를 수정하세요.
        </p>
        <div className="relative group">
          <button 
            onClick={() => handleCopy(portSnippet, 'port')}
            className="absolute right-4 top-4 z-10 p-2 bg-amber-800/20 text-amber-800 hover:bg-amber-800/40 rounded-lg transition-colors"
          >
            {copied === 'port' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
          <pre className="bg-slate-900 text-amber-200 p-4 rounded-xl font-mono text-xs leading-relaxed">
            <code>{portSnippet}</code>
          </pre>
        </div>
      </section>

      {/* Deployment Steps */}
      <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-6 text-slate-800">
          <Share2 className="w-5 h-5 text-indigo-600" />
          <h3 className="text-xl font-bold">학교 서브넷 배포 및 공유</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold mb-3">1</div>
            <h4 className="font-bold text-slate-800 mb-1 flex items-center gap-2">
              IP 확인 <Laptop className="w-3 h-3 opacity-50" />
            </h4>
            <div className="space-y-2">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Windows</p>
              <code className="block p-1.5 bg-slate-200 rounded text-[10px] font-mono">ipconfig</code>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-2">Mac / Linux</p>
              <code className="block p-1.5 bg-slate-200 rounded text-[10px] font-mono">ifconfig | grep "inet "</code>
            </div>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold mb-3">2</div>
            <h4 className="font-bold text-slate-800 mb-1">Docker 실행</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              수정된 설정으로 컨테이너 가동: <br/>
              <code className="text-indigo-600 font-bold">docker-compose up -d</code>
            </p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold mb-3">3</div>
            <h4 className="font-bold text-slate-800 mb-1">브라우저 접속</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              다른 기기에서:<br/>
              <span className="text-indigo-600 font-bold">http://[서버-IP]:[포트]</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
