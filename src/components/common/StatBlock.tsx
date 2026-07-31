import React from 'react';

interface StatBlockProps {
  value: string;
  label: string;
}

export const StatBlock: React.FC<StatBlockProps> = ({ value, label }) => {
  return (
    <div className="flex flex-col p-4 rounded border border-border-custom bg-bg-raised/40">
      <span className="font-mono text-3xl md:text-4xl font-bold text-signal tracking-tight mb-1">
        {value}
      </span>
      <span className="text-xs font-mono text-text-muted uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
};
