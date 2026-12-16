// A continuous family of curves forms each ridge. Keep the horizon still on reduced motion.
export function landscape() {
  const layers = [
    [0, [256,232,244,181,159,117,139,105,137,156,186,164,182]],
    [1, [222,196,175,160,185,219,191,167,183,210,224,211,206]],
    [2, [277,258,242,254,265,242,222,235,211,173,151,177,207]],
    [3, [260,230,215,225,246,270,288,272,253,243,228,231,245]],
    [4, [305,286,287,302,315,313,295,282,282,265,239,222,193]]
  ] as const
  let paths = ''
  for (const [i, h] of layers) {
    for (let j=0; j<34; j++) {
      const t=j/34
      let d=''
      for (let k=0;k<=120;k++) {
        const n=Math.min(11,Math.floor(k/10)), u=k/10-n
        const a=h[Math.max(0,n-1)],b=h[n],c=h[n+1],e=h[Math.min(12,n+2)]
        const y=b+.5*u*((c-a)+u*((2*a-5*b+4*c-e)+u*(3*b-a-3*c+e)))
        const v=y+Math.sin(k*.37+i*2+t*4)*3+Math.sin(k*.82+t*3)*1.2
        d+=(k?'L':'M')+(5*k)+' '+(v*(1-t)+t*(342+13*Math.sin(k/13+i))).toFixed(1)
      }
      paths+='<path d="'+d+(j?'':'V390H0Z')+'" fill="'+(j?'none':'var(--bg)')+'" stroke-opacity="'+(.45+i*.118)+'"/>'
    }
  }
  return `<svg class="scene" viewBox="0 0 600 390" aria-hidden="true">
    <defs><linearGradient id="h"><stop stop-color="white" stop-opacity="0"/><stop offset=".19" stop-color="white"/><stop offset=".82" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
    <linearGradient id="v" x2="0" y2="1"><stop offset=".62" stop-color="white"/><stop offset=".93" stop-color="white" stop-opacity="0"/></linearGradient>
    <mask id="air"><rect width="600" height="390" fill="url(#h)"/></mask><mask id="fog"><rect width="600" height="390" fill="url(#v)"/></mask></defs>
    <circle cx="377" cy="107" r="61" fill="#eb7952"/>
    <g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><path d="M156 105q7 0 11 5q2-7 10-9M193 83q6 0 9 4q3-6 9-6M210 115q4 0 7 3q3-5 7-5"/></g>
    <g mask="url(#air)"><g mask="url(#fog)" stroke="var(--line)" stroke-width=".97">${paths}</g></g></svg>`
}
