import React from 'react';
import { cn } from '../../lib/utils';

function RpgPanel({ children, className, title }) {
  return (
    <div className={cn(
      "relative bg-rpg-panel border-4 border-rpg-border rounded-rpg p-6",
      "shadow-rpg",
      className
    )}>
      {/* Coins décoratifs */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-yellow-500/50" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-yellow-500/50" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-yellow-500/50" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-yellow-500/50" />
      
      {title && (
        <h3 className="font-rpg text-yellow-400 text-lg mb-4 border-b border-rpg-border pb-2">
          {title}
        </h3>
      )}
      
      {children}
    </div>
  );
}

export { RpgPanel };