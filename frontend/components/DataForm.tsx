
import React, { useState } from 'react';
import { GuessRecord } from '../types';
import { Send, Loader2, Hash } from 'lucide-react';

interface DataFormProps {
  onSubmit: (data: Omit<GuessRecord, 'id' | 'result' | 'distance' | 'createdAt'>) => void;
  disabled?: boolean;
}

export const DataForm: React.FC<DataFormProps> = ({ onSubmit, disabled }) => {
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    age: 20,
    guess: 50,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.department || disabled) return;
    onSubmit(formData);
    setFormData(prev => ({ ...prev, guess: 50 }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase">플레이어</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="이름"
            className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all disabled:bg-slate-50"
            required
            disabled={disabled}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase">학과</label>
          <input
            type="text"
            value={formData.department}
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            placeholder="학과"
            className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all disabled:bg-slate-50"
            required
            disabled={disabled}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase">나이</label>
        <input
          type="number"
          value={formData.age}
          onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
          className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all disabled:bg-slate-50"
          min="1"
          max="120"
          required
          disabled={disabled}
        />
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-inner">
        <label className="flex items-center gap-2 text-indigo-400 font-bold mb-4">
          <Hash className="w-5 h-5" />
          당신의 숫자를 선택하세요 (1-100)
        </label>
        <div className="flex flex-col items-center gap-4">
          <input
            type="range"
            min="1"
            max="100"
            value={formData.guess}
            onChange={(e) => setFormData({ ...formData, guess: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            disabled={disabled}
          />
          <span className="text-4xl font-extrabold text-white mono tracking-tighter">
            {formData.guess}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={disabled}
        className={`w-full font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-95 ${
          disabled 
          ? 'bg-slate-700 cursor-not-allowed text-slate-400' 
          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
        }`}
      >
        {disabled ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            데이터 흐르는 중...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            숫자 제출하기
          </>
        )}
      </button>
    </form>
  );
};
