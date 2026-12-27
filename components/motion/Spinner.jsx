import React from 'react';
/** Ring spinner: muted track with a bright arc. */
export function Spinner({size=14,tone=null,strokeWidth=2.4,style}){
  const c=tone?`var(--${tone}-400)`:'var(--text-secondary)';
  return <svg width={size} height={size} viewBox="0 0 24 24" role="status" aria-label="Loading" style={{flexShrink:0,display:'block',animation:'mc-spin .8s linear infinite',...style}}>
    <circle cx="12" cy="12" r="9" fill="none" strokeWidth={strokeWidth} style={{stroke:'var(--border)'}}></circle>
    <path d="M21 12a9 9 0 0 0-9-9" fill="none" strokeWidth={strokeWidth} strokeLinecap="round" style={{stroke:c}}></path>
  </svg>;
}
