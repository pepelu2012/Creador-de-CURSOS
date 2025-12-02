import React from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { GroundingMetadata } from '../types';

interface Props {
  metadata: GroundingMetadata | null;
}

export const GroundingSources: React.FC<Props> = ({ metadata }) => {
  if (!metadata || !metadata.groundingChunks || metadata.groundingChunks.length === 0) {
    return null;
  }

  // Filter chunks that have web URIs
  const sources = metadata.groundingChunks
    .filter(chunk => chunk.web?.uri && chunk.web?.title)
    .reduce((acc, curr) => {
      // Deduplicate by URI
      if (!acc.find(s => s.web?.uri === curr.web?.uri)) {
        acc.push(curr);
      }
      return acc;
    }, [] as typeof metadata.groundingChunks);

  if (sources.length === 0) return null;

  return (
    <div className="mt-8 pt-6 border-t border-slate-200">
      <div className="flex items-center space-x-2 text-slate-500 mb-3">
        <Search className="w-4 h-4" />
        <span className="text-xs font-semibold uppercase tracking-wider">Fuentes de Información</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {sources.map((source, idx) => (
          <a
            key={idx}
            href={source.web?.uri}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-xs transition-colors duration-200 truncate max-w-[200px]"
            title={source.web?.title}
          >
            <span className="truncate">{source.web?.title}</span>
            <ExternalLink className="w-3 h-3 flex-shrink-0 opacity-50" />
          </a>
        ))}
      </div>
    </div>
  );
};
