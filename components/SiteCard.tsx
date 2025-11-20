import React from 'react';
import { DiscoveredSite } from '../types';
import { ExternalLink, Globe, Clock } from 'lucide-react';

interface SiteCardProps {
  site: DiscoveredSite;
}

export const SiteCard: React.FC<SiteCardProps> = ({ site }) => {
  return (
    <div className="w-full max-w-2xl bg-black/60 backdrop-blur-md border border-green-500/30 p-6 rounded-lg shadow-[0_0_30px_rgba(0,255,0,0.1)] relative overflow-hidden group">
      {/* Decorative corner markers */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-green-500/50"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-green-500/50"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-green-500/50"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-green-500/50"></div>

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-green-500/10 rounded-full">
            <Globe className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight font-mono truncate max-w-[250px] md:max-w-md">
              {site.title}
            </h2>
            <p className="text-xs text-green-500/60 font-mono uppercase tracking-widest">
              {site.category} SECTOR
            </p>
          </div>
        </div>
        <span className="text-xs text-gray-500 font-mono flex items-center">
           <Clock className="w-3 h-3 mr-1" />
           {new Date(site.timestamp).toLocaleTimeString()}
        </span>
      </div>

      <div className="mb-8">
        <p className="text-gray-300 text-lg leading-relaxed font-light">
          {site.description}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <a 
          href={site.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 bg-green-600 hover:bg-green-500 text-black font-bold py-4 px-6 rounded flex items-center justify-center transition-all transform hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]"
        >
          <ExternalLink className="w-5 h-5 mr-2" />
          ESTABLISH UPLINK
        </a>
        <div className="flex items-center justify-center px-4 py-2 border border-white/10 rounded text-xs font-mono text-gray-500 select-all">
           {site.url}
        </div>
      </div>
      
      {/* Scanline effect inside card */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-transparent opacity-30 pointer-events-none scanline"></div>
    </div>
  );
};
