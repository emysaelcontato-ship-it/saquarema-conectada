import React from 'react';

/**
 * Selo padrão dos módulos de demonstração da visão 360.
 * Todo módulo novo deve exibir este selo de forma visível.
 */
const DemoBadge: React.FC<{ label?: string }> = ({ label = 'Demonstração' }) => (
  <span className="text-[10px] uppercase tracking-wider bg-slate-100 text-slate-500 rounded-full px-3 py-1 font-bold">
    {label}
  </span>
);

export default DemoBadge;
