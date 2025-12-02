import React from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft } from 'lucide-react';
import { Loading } from './Loading';
import { GroundingSources } from './GroundingSources';
import { GroundingMetadata } from '../types';

interface Props {
  title: string;
  subtitle: string;
  items: string[];
  onSelect: (item: string) => void;
  onBack?: () => void;
  isLoading: boolean;
  groundingMetadata: GroundingMetadata | null;
}

export const SelectionStep: React.FC<Props> = ({
  title,
  subtitle,
  items,
  onSelect,
  onBack,
  isLoading,
  groundingMetadata
}) => {
  if (isLoading) return <Loading message="Analizando tendencias y estructurando ideas..." />;

  return (
    <div className="max-w-4xl mx-auto px-4 animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 flex items-start justify-between">
        <div>
           {onBack && (
            <button 
              onClick={onBack}
              className="flex items-center text-sm text-slate-500 hover:text-slate-800 mb-4 transition-colors"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Volver
            </button>
          )}
          <h2 className="text-3xl font-bold text-slate-900 mb-2">{title}</h2>
          <p className="text-slate-600 text-lg">{subtitle}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelect(item)}
            className="group relative p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-blue-400 transition-all duration-200 text-left flex items-center justify-between"
          >
            <div className="flex items-start space-x-4">
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 font-semibold group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                {index + 1}
              </span>
              <span className="text-lg font-medium text-slate-800 group-hover:text-blue-700 transition-colors">
                {item}
              </span>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-all" />
          </button>
        ))}
      </div>

      <GroundingSources metadata={groundingMetadata} />
    </div>
  );
};
