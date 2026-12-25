/* رسوم الرحلة: شجرة واحدة بثلاث درجات من الأخضر، والضوء يأتيها من جهة الشمس */
const ART=(()=>{
const D='#1F7A48',M='#37A566',L='#69C586',B='#8F6240',B2='#A97A52',F='#FFC63D',F2='#F08A3C';
const LOBES=[[-.7,.16,.42],[-.46,-.36,.46],[.06,-.64,.46],[.54,-.34,.46],[.72,.18,.42],[.32,.46,.42],[-.3,.46,.42],[0,0,.72]],LIT=[[.54,-.42,.24],[.12,-.74,.24],[.74,.04,.18],[-.4,-.52,.19]],
 FR=[[-.55,.1],[.15,-.45],[.5,.2],[-.2,.35],[-.35,-.4],[.62,-.25],[.2,.42],[-.05,-.05],[-.72,-.08],[.32,.02],[.46,-.6],[-.12,-.75]];
const n=v=>+v.toFixed(1),dots=(a,x,y,r,c)=>`<g fill="${c}">${a.map(([u,v,k])=>`<circle cx="${n(x+u*r)}" cy="${n(y+v*r)}" r="${n(k*r)}"/>`).join('')}</g>`;
/* التاج: ظل، ثم جسم، ثم ضوء، ثم زهر أو ثمر */
const crown=(x,y,r,fruit=0,bloom=0)=>dots(LOBES,x,y,r,D)+dots(LOBES.map(([u,v,k])=>[u*.86+.06,v*.86-.1,k*.9]),x,y,r,M)+dots(LIT,x,y,r,L)
 +FR.slice(0,bloom).map(([u,v])=>`<circle cx="${n(x+u*r)}" cy="${n(y+v*r)}" r="${n(Math.max(2,r*.055))}" fill="#fff"/>`).join('')
 +FR.slice(0,fruit).map(([u,v],i)=>{const q=Math.max(2.4,r*.09);return`<circle cx="${n(x+u*r)}" cy="${n(y+v*r)}" r="${n(q)}" fill="${i%3?F:F2}"/><circle cx="${n(x+u*r+q*.3)}" cy="${n(y+v*r-q*.35)}" r="${n(q*.28)}" fill="#fff" opacity=".75"/>`}).join('');
const leaf=(x,y,w,a,c)=>`<path d="M0 0C${n(w*.25)} ${n(-w*.42)} ${n(w*.8)} ${n(-w*.4)} ${n(w)} 0C${n(w*.7)} ${n(w*.22)} ${n(w*.25)} ${n(w*.2)} 0 0z" transform="translate(${n(x)} ${n(y)}) rotate(${a})" fill="${c}"/>`;
/* p من 0 إلى 1: بادرة، ثم غرسة، ثم شجرة تزهر، ثم تثمر */
function tree(x,y,p,s=1){
 let g=`<ellipse cx="${x}" cy="${y+2}" rx="${n((13+p*40)*s)}" ry="${n((3+p*4)*s)}" fill="#1F7A48" opacity=".22"/>`;
 if(p<.02)return g+`<path d="M${x} ${y+2}q-3-14 1-26" stroke="${D}" stroke-width="${4.5*s}" fill="none" stroke-linecap="round"/>`+leaf(x+1,y-22,24*s,-28,M)+leaf(x+1,y-19,20*s,-150,L);
 if(p<.25){const h=(34+p*150)*s,k=2+Math.round(p*16),t=y-h;let l='';for(let i=0;i<k;i++){const f=(i+1)/(k+.6);l+=leaf(x+Math.sin(f*2)*3,y-h*f,(19-f*3)*s,i%2?-32:-148,i%2?M:D)}return g+`<path d="M${x} ${y+2}Q${n(x+5*s)} ${n(y-h*.5)} ${x} ${n(t)}" stroke="${B2}" stroke-width="${4.5*s}" fill="none" stroke-linecap="round"/>${l}`+leaf(x,t+2,17*s,-90,L)}
 const r=(27+p*33)*s,cy=y-(48+p*56)*s,w=(4+p*5)*s;
 return g+`<path d="M${n(x-w*1.5)} ${y+3}Q${n(x-w*.7)} ${n(y-8)} ${n(x-w*.6)} ${n(cy+r*.4)}L${n(x+w*.6)} ${n(cy+r*.4)}Q${n(x+w*.7)} ${n(y-8)} ${n(x+w*1.6)} ${y+3}z" fill="${B}"/><path d="M${n(x+w*.1)} ${n(y-2)}V${n(cy+r*.5)}" stroke="${B2}" stroke-width="${n(w*.45)}" stroke-linecap="round"/><path d="M${x} ${n(cy+r*1.05)}L${n(x+r*.42)} ${n(cy+r*.5)}M${x} ${n(cy+r*1.2)}L${n(x-r*.4)} ${n(cy+r*.6)}" stroke="${B}" stroke-width="${n(w*.6)}" stroke-linecap="round"/>`+crown(x,cy,r,p<.55?0:Math.round((p-.5)*24),p<.55?Math.round((p-.2)*20):0)}
/* شجرة بارتفاع محدد، للشارات والبطاقات */
const tall=p=>p<.02?36:p<.25?52+p*150:48+p*56+(27+p*33)*1.14,fit=(x,y,p,H)=>tree(x,y,p,H/tall(p));
const sun=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${n(r*1.75)}" fill="${F}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${n(r*1.38)}" fill="${F}" opacity=".26"/><circle cx="${x}" cy="${y}" r="${r}" fill="${F}"/>`;
const cloud=(x,y,k)=>`<path d="M0 0h46a10 10 0 0 0 0-20 9 9 0 0 0-3 .5A15 15 0 0 0 15-22 11 11 0 0 0 0 0z" transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity=".92"/>`;
const flower=(x,y,k=1,c='#fff')=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0v9" stroke="${D}" stroke-width="1.6" stroke-linecap="round"/><g fill="${c}"><circle cx="-2.900" r="2.600"/><circle cx="2.900" r="2.600"/><circle cy="-2.900" r="2.600"/><circle cy="2.900" r="2.600"/></g><circle r="2" fill="${F2}"/></g>`;
const bush=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-22 0a11 11 0 0 1 5-19 14 14 0 0 1 26-5A12 12 0 0 1 22 0z" fill="${M}"/><path d="M-4-20a10 10 0 0 1 14-2" stroke="${L}" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
const small=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-2.500 0L-1.500-22h3L2.500 0z" fill="${B}"/>${crown(0,-31,16)}</g>`;
const SKY=id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#BDE6F5"/><stop offset=".55" stop-color="#E4F5F6"/><stop offset=".85" stop-color="#FFF3CF"/></linearGradient>`;
return{crown,tree,fit,sun,cloud,flower,bush,small,leaf,SKY}})();
