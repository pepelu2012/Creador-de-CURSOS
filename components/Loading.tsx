import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingProps {
  message?: string;
}

export const Loading: React.FC<LoadingProps> = ({ message = "Generando contenido inteligente..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-4 animate-in fade-in duration-500">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-lg opacity-50 animate-pulse"></div>
        <div className="relative bg-white p-4 rounded-full shadow-xl">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        </div>
      </div>
      <p className="text-slate-600 font-medium text-lg animate-pulse">{message}</p>
      <div className="flex items-center space-x-2 text-xs text-slate-400">
        <span>Powered by Gemini 2.5 Flash & Google Search</span>
      </div>
    </div>
  );
};
