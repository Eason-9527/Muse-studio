import React from 'react';
import { StyleDefinition, GeneratedImageResult } from '../types';

interface ResultCardProps {
  styleDef: StyleDefinition;
  result?: GeneratedImageResult;
  onDownload: (url: string, filename: string) => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ styleDef, result, onDownload }) => {
  const isLoading = result?.status === 'loading';
  const isError = result?.status === 'error';
  const hasImage = result?.status === 'success' && result.imageUrl;

  return (
    <div className="bg-studio-800 rounded-xl overflow-hidden shadow-lg border border-studio-700 flex flex-col h-full group">
      {/* Image Area */}
      <div className="relative aspect-[3/4] bg-studio-900 w-full overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-studio-accent animate-pulse">
            <svg className="w-10 h-10 mb-3 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-sm tracking-widest font-serif">DEVELOPING...</span>
          </div>
        )}

        {isError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-red-500 mb-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008h-.008v-.008z" />
            </svg>
            <p className="text-red-400 text-sm mb-1">Development Failed</p>
            <p className="text-gray-500 text-xs">{result.error || 'Unknown error'}</p>
          </div>
        )}

        {hasImage && result.imageUrl && (
          <>
            <img 
              src={result.imageUrl} 
              alt={styleDef.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay Actions */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
              <button
                onClick={() => onDownload(result.imageUrl!, `${styleDef.id}.png`)}
                className="bg-studio-accent text-studio-900 font-medium px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                Download
              </button>
            </div>
          </>
        )}
        
        {/* Placeholder state */}
        {!result && (
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-24 h-24 text-gray-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H3.75A2.25 2.25 0 001.5 6v12a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
        )}
      </div>

      {/* Info Area */}
      <div className="p-4 bg-studio-800 flex-grow border-t border-studio-700">
        <h3 className="font-serif text-lg text-white mb-1">{styleDef.title}</h3>
        <p className="text-gray-400 text-sm line-clamp-2">{styleDef.description}</p>
      </div>
    </div>
  );
};

export default ResultCard;