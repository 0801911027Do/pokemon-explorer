import React from 'react';
import { TYPE_COLORS, TYPE_NAMES_TH } from '../constants';

const TypeBadge = ({ type }) => (
  <span 
    className="text-white text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg inline-block transition-transform hover:scale-110 cursor-default"
    style={{ backgroundColor: TYPE_COLORS[type.toLowerCase()] || '#777' }}
  >
    {TYPE_NAMES_TH[type.toLowerCase()] || type}
  </span>
);

export default TypeBadge;
