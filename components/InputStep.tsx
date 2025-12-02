import React, { useState } from 'react';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';

interface Props {
  onSubmit: (topic: string) => void;
  isLoading: boolean;
}

export const InputStep: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSubmit(value);
  };

  return (
    <div className="max-w-2xl mx-auto text-center space-y-8 px-4">
      <div className="space-y-4">
        <div className="mx-auto w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
          <BookOpen className="w-8 h-8" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
          Diseña tu Curso Ideal
        </h1>
        <p className="text-lg text-slate-600 max-w-lg mx-auto leading-relaxed">
          Tu mentor personal de estrategia. Dime un tema y crearemos una estructura de aprendizaje profesional en segundos.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative max-w-lg mx-auto">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-white rounded-lg shadow-xl">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ej: Marketing Digital, Cocina Vegana, Python..."
              className="flex-1 p-5 rounded-l-lg outline-none text-lg text-slate-800 placeholder:text-slate-400"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !value.trim()}
              className="p-5 bg-transparent text-blue-600 font-semibold hover:bg-blue-50 rounded-r-lg transition-colors flex items-center disabled:opacity-50"
            >
              {isLoading ? (
                <Sparkles className="w-6 h-6 animate-pulse" />
              ) : (
                <ArrowRight className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </form>

      <div className="flex flex-wrap justify-center gap-3 text-sm text-slate-500">
        <span className="px-3 py-1 bg-white border border-slate-200 rounded-full shadow-sm">🚀 Estrategia Rápida</span>
        <span className="px-3 py-1 bg-white border border-slate-200 rounded-full shadow-sm">🧠 IA Avanzada</span>
        <span className="px-3 py-1 bg-white border border-slate-200 rounded-full shadow-sm">🎨 Contenido Visual</span>
      </div>
    </div>
  );
};
