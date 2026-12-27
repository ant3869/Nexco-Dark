// Tailwind-palette recipes the app uses for glowing accents. Tones: red, orange, amber, yellow, green, emerald, teal, sky, blue, violet, fuchsia, rose, zinc.
const mix=(v,p)=>`color-mix(in srgb, var(--${v}) ${p}%, transparent)`;
export function toneStyle(tone='blue',variant='soft',shade=400){
  if(tone==='zinc'||tone==='neutral') return {background:'var(--bg-card-hover)',borderColor:'var(--border)',color:'var(--text-muted)'};
  if(variant==='tint') return {background:mix(tone+'-500',10),borderColor:mix(tone+'-500',30),color:`var(--${tone}-${shade})`};
  if(variant==='strong') return {background:mix(tone+'-500',15),borderColor:mix(tone+'-500',40),color:`var(--${tone}-${shade})`};
  return {background:mix(tone+'-950',50),borderColor:mix(tone+'-900',50),color:`var(--${tone}-${shade})`};
}
export function toneVar(tone,shade){return `var(--${tone}-${shade})`}
export {mix};
