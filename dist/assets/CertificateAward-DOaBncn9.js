import{a as e,n as t,r as n,t as r}from"./createLucideIcon-C-bNdaTa.js";import{n as i,t as a}from"./Certificates-h_qsVO4b.js";import{t as o}from"./calendar-6AVI4eNV.js";import{n as s,t as c}from"./chevron-right-dCy1W0-H.js";import{t as l}from"./external-link-DUu7A5LO.js";import{t as u}from"./eye-ChOucGQe.js";import{_ as d,b as f,i as p}from"./index-sba-FLjD.js";import{t as m}from"./awardsData-CTdps4w2.js";var h={name:`maximize-2`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`m21 3-7 7`,key:`1l2asr`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M9 21H3v-6`,key:`wtvkvv`}]]};h.node;var g=r(h),_=e(n(),1),v=e(f(),1),y=t(),b=3,x=`
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

.aw-body { font-family: 'DM Sans', sans-serif; }
.aw-display { font-family: 'Space Grotesk', sans-serif; }
.aw-fade { animation: aw-fade .2s ease-out; }
.aw-pop { animation: aw-pop .24s ease-out; }

@keyframes aw-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes aw-pop {
  from { opacity: 0; transform: scale(.97); }
  to { opacity: 1; transform: scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .aw-fade, .aw-pop { animation: none !important; }
  .aw-body *, .aw-body *::before, .aw-body *::after {
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}
`;function S({className:e,children:t,stroke:n=1.7}){return(0,y.jsx)(`svg`,{className:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:n,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:t})}function C({className:e}){return(0,y.jsxs)(S,{className:e,children:[(0,y.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`16`,rx:`3`}),(0,y.jsx)(`circle`,{cx:`9`,cy:`10`,r:`2`}),(0,y.jsx)(`path`,{d:`m21 16-5-5-8 8`})]})}function w({className:e}){return(0,y.jsxs)(S,{className:e,children:[(0,y.jsx)(`path`,{d:`M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z`}),(0,y.jsx)(`path`,{d:`M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4`})]})}function T({className:e}){return(0,y.jsx)(S,{className:e,stroke:2,children:(0,y.jsx)(`path`,{d:`M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7`})})}function E({className:e}){return(0,y.jsx)(S,{className:e,stroke:2,children:(0,y.jsx)(`path`,{d:`m6 6 12 12M18 6 6 18`})})}function D({className:e}){return(0,y.jsx)(S,{className:e,stroke:2,children:(0,y.jsx)(`path`,{d:`m15 6-6 6 6 6`})})}function O({className:e}){return(0,y.jsx)(S,{className:e,stroke:2,children:(0,y.jsx)(`path`,{d:`m9 6 6 6-6 6`})})}var k=`focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]`;function A({award:e,onOpen:t,className:n=``,placeholderClass:r=``}){return(0,y.jsxs)(`button`,{type:`button`,onClick:t,"aria-label":`View ${e.title} image larger`,className:`group/media relative block cursor-zoom-in overflow-hidden text-left ${n} ${k}`,children:[e.image?.src?(0,y.jsx)(`img`,{src:e.image.src,alt:e.image.alt||e.title,loading:`lazy`,className:`h-full w-full object-cover transition-transform duration-700 group-hover/media:scale-[1.04] motion-reduce:transition-none`}):(0,y.jsxs)(`span`,{className:`flex h-full w-full flex-col items-center justify-center gap-3 ${r}`,children:[(0,y.jsx)(`span`,{className:`flex h-12 w-12 items-center justify-center rounded-2xl border border-current/20 sm:h-14 sm:w-14`,children:(0,y.jsx)(C,{className:`h-6 w-6 sm:h-7 sm:w-7`})}),(0,y.jsx)(`span`,{className:`text-xs font-medium tracking-wide`,children:`AWARD IMAGE`})]}),(0,y.jsx)(`span`,{className:`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70 transition-opacity group-hover/media:opacity-100`}),(0,y.jsx)(`span`,{className:`pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md sm:h-10 sm:w-10 sm:opacity-0 sm:group-hover/media:opacity-100 sm:group-focus-visible/media:opacity-100`,children:(0,y.jsx)(T,{className:`h-4 w-4`})})]})}function j({awards:e,index:t,onChange:n,onClose:r}){let i=e[t],a=e.length,o=(0,_.useRef)(null),s=(0,_.useCallback)(e=>{a>1&&n((t+e+a)%a)},[t,a,n]);if((0,_.useEffect)(()=>{let e=e=>{e.key===`Escape`&&r(),e.key===`ArrowLeft`&&s(-1),e.key===`ArrowRight`&&s(1)},t=document.body.style.overflow;return document.body.style.overflow=`hidden`,window.addEventListener(`keydown`,e),()=>{document.body.style.overflow=t,window.removeEventListener(`keydown`,e)}},[s,r]),typeof document>`u`||!i)return null;let c=e=>{e.stopPropagation()},l=`absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:h-12 sm:w-12`;return(0,v.createPortal)((0,y.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-label":`${i.title} award image`,onClick:r,className:`aw-fade aw-body fixed inset-0 z-[9999] flex h-[100dvh] w-screen cursor-zoom-out flex-col bg-[#050609]/95 text-white backdrop-blur-xl`,children:[(0,y.jsxs)(`div`,{className:`flex shrink-0 items-start justify-between gap-3 px-4 pb-3 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 sm:pt-[max(1.5rem,env(safe-area-inset-top))]`,children:[(0,y.jsxs)(`div`,{className:`min-w-0 cursor-default`,onClick:c,children:[(0,y.jsx)(`h2`,{className:`aw-display break-words text-base font-semibold leading-snug sm:text-2xl`,children:i.title}),(0,y.jsxs)(`p`,{className:`mt-1 text-xs text-white/60 sm:text-sm`,children:[i.organization,` · `,i.year,a>1&&` · ${t+1} / ${a}`]})]}),(0,y.jsx)(`button`,{type:`button`,onClick:e=>{e.stopPropagation(),r()},"aria-label":`Close award image`,className:`relative z-20 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-slate-950 shadow-lg transition hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`,children:(0,y.jsx)(E,{className:`h-5 w-5`})})]}),(0,y.jsxs)(`div`,{className:`relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20`,onTouchStart:e=>{o.current=e.touches[0]?.clientX??null},onTouchEnd:e=>{if(o.current===null||a<2)return;let t=e.changedTouches[0].clientX-o.current;o.current=null,Math.abs(t)>50&&s(t>0?-1:1)},children:[a>1&&(0,y.jsx)(`button`,{type:`button`,onClick:e=>{c(e),s(-1)},"aria-label":`Previous award`,className:`${l} left-2 sm:left-5`,children:(0,y.jsx)(D,{className:`h-5 w-5`})}),i.image?.src?(0,y.jsx)(`img`,{src:i.image.src,alt:i.image.alt||i.title,onClick:c,className:`aw-fade aw-pop h-full w-full cursor-default object-contain`},i.id):(0,y.jsxs)(`div`,{onClick:c,className:`flex cursor-default flex-col items-center gap-3 text-white/40`,children:[(0,y.jsx)(C,{className:`h-12 w-12`}),(0,y.jsx)(`span`,{className:`text-sm`,children:`No image added yet`})]}),a>1&&(0,y.jsx)(`button`,{type:`button`,onClick:e=>{c(e),s(1)},"aria-label":`Next award`,className:`${l} right-2 sm:right-5`,children:(0,y.jsx)(O,{className:`h-5 w-5`})})]}),(0,y.jsx)(`div`,{className:`shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-8`,children:i.description&&(0,y.jsx)(`p`,{onClick:c,className:`mx-auto max-h-24 max-w-2xl cursor-default overflow-y-auto text-center text-xs leading-5 text-white/65 sm:text-sm sm:leading-6`,children:i.description})})]}),document.body)}function M({award:e,number:t,accentColor:n,onOpen:r}){return(0,y.jsxs)(`article`,{className:`group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 motion-reduce:transform-none motion-reduce:transition-none dark:border-white/10 dark:bg-[#12151d] dark:shadow-none dark:hover:shadow-black/30 sm:rounded-[28px] sm:p-3.5`,children:[(0,y.jsxs)(`div`,{className:`relative`,children:[(0,y.jsx)(A,{award:e,onOpen:r,className:`aspect-[16/10] w-full rounded-[18px] sm:rounded-[20px]`,placeholderClass:`bg-slate-100 text-slate-400 dark:bg-white/[0.04] dark:text-slate-500`}),(0,y.jsx)(`span`,{className:`pointer-events-none absolute left-3 top-3 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-slate-900 backdrop-blur-md dark:border-white/15 dark:bg-[#10131a]/80 dark:text-white`,children:e.year})]}),(0,y.jsxs)(`div`,{className:`flex flex-1 flex-col px-2 pb-2 pt-4 sm:pt-5`,children:[(0,y.jsxs)(`div`,{className:`mb-3 flex items-center gap-2`,children:[(0,y.jsx)(`span`,{className:`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-slate-900`,style:{backgroundColor:`${n}33`},children:(0,y.jsx)(w,{className:`h-4 w-4`})}),(0,y.jsxs)(`span`,{className:`text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500`,children:[`Recognition · `,String(t).padStart(2,`0`)]})]}),(0,y.jsx)(`h3`,{className:`aw-display break-words text-lg font-semibold leading-snug tracking-[-0.02em] sm:text-xl`,children:e.title}),(0,y.jsx)(`p`,{className:`mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400`,children:e.organization}),e.description&&(0,y.jsx)(`p`,{className:`mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400`,children:e.description}),(0,y.jsxs)(`button`,{type:`button`,onClick:r,className:`mt-auto flex w-full items-center justify-between pt-5 text-left text-sm font-semibold ${k}`,children:[(0,y.jsx)(`span`,{children:`View award`}),(0,y.jsx)(`span`,{className:`flex h-8 w-8 items-center justify-center rounded-full text-slate-950 transition-transform duration-300 group-hover:translate-x-0.5`,style:{backgroundColor:n},children:(0,y.jsx)(O,{className:`h-4 w-4`})})]})]})]})}function N({id:e,fullPage:t=!1,heading:n=`Awards & Recognition`,description:r=`A collection of milestones, achievements, and recognition earned throughout my professional journey.`,badgeLabel:i=`Milestones & recognition`,pageSize:a=b,awards:o=m,accentColor:s=`#B7F36B`,className:c=``,showAll:l,viewAllHref:u=`/awards`}){let[f,p]=(0,_.useState)(null),h=(0,_.useCallback)(()=>{p(null)},[]),g=Array.isArray(o)?o:[],v=l??t,S=Number.isFinite(a)?Math.max(0,Math.floor(a)):b,C=v?g:g.slice(0,S),T=!t&&!v?C[0]:void 0,E=+!!T,D=C.slice(E),N=C.length===1?`md:col-span-2 lg:col-span-3`:`md:row-span-2 lg:col-span-2`;return(0,y.jsxs)(`section`,{id:e,style:{"--accent":s},className:`aw-body relative isolate w-full overflow-hidden bg-white px-4 py-14 text-slate-950 sm:px-8 sm:py-20 lg:px-10 lg:py-24 dark:bg-[#0b0d12] dark:text-white ${c}`,children:[(0,y.jsx)(`style`,{children:x}),(0,y.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[min(900px,100%)] -translate-x-1/2 rounded-full opacity-[0.12] blur-[110px] dark:opacity-[0.09]`,style:{background:s}}),(0,y.jsxs)(`div`,{className:`mx-auto flex w-full max-w-6xl flex-col gap-8 sm:gap-10 lg:gap-12`,children:[(0,y.jsxs)(`header`,{className:`flex flex-col gap-6 border-b border-slate-200 pb-8 dark:border-white/10 md:flex-row md:items-end md:justify-between md:pb-10`,children:[(0,y.jsxs)(`div`,{className:`min-w-0 max-w-3xl`,children:[(0,y.jsxs)(`div`,{className:`mb-4 inline-flex items-center gap-2.5 rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] dark:border-white/10 sm:mb-5 sm:px-3.5 sm:py-2 sm:text-xs`,children:[(0,y.jsx)(`span`,{className:`h-2 w-2 rounded-full`,style:{backgroundColor:s}}),(0,y.jsx)(`span`,{children:i})]}),(0,y.jsxs)(`h2`,{className:`aw-display break-words text-[clamp(2rem,7vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.05em]`,children:[n,(0,y.jsx)(`span`,{style:{color:s},children:`.`})]})]}),(0,y.jsxs)(`div`,{className:`max-w-md md:max-w-sm md:pb-1`,children:[(0,y.jsx)(`p`,{className:`text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-base sm:leading-7 lg:text-lg`,children:r}),(0,y.jsxs)(`div`,{className:`mt-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] sm:mt-5`,children:[(0,y.jsx)(`span`,{className:`h-px w-8`,style:{backgroundColor:s}}),(0,y.jsxs)(`span`,{className:`text-slate-500`,children:[g.length,` `,g.length===1?`recognition`:`recognitions`]})]})]})]}),C.length===0?(0,y.jsxs)(`div`,{className:`rounded-3xl border border-slate-200 bg-white p-8 text-center dark:border-white/10 dark:bg-[#12151d] sm:p-14`,children:[(0,y.jsx)(`span`,{className:`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-slate-900`,style:{backgroundColor:`${s}33`},children:(0,y.jsx)(w,{className:`h-7 w-7`})}),(0,y.jsx)(`h3`,{className:`aw-display mt-5 text-xl font-semibold sm:text-2xl`,children:`No awards to display`}),(0,y.jsx)(`p`,{className:`mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400`,children:`Add award entries to awardsData.ts to showcase your achievements.`})]}):(0,y.jsxs)(`div`,{className:`grid grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3`,children:[T&&(0,y.jsxs)(`article`,{className:`group relative min-h-[22rem] overflow-hidden rounded-3xl border border-slate-200 bg-[#10131a] text-white shadow-xl shadow-slate-900/10 dark:border-white/10 dark:shadow-none sm:min-h-[28rem] sm:rounded-[28px] md:min-h-[32rem] ${N}`,children:[(0,y.jsx)(A,{award:T,onOpen:()=>p(0),className:`absolute inset-0 h-full w-full`,placeholderClass:`bg-[#171b23] text-slate-400`}),(0,y.jsx)(`div`,{className:`pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent`}),(0,y.jsxs)(`div`,{className:`pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:gap-4 sm:p-8 lg:p-9`,children:[(0,y.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,y.jsxs)(`span`,{className:`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-950 sm:text-xs`,style:{backgroundColor:s},children:[(0,y.jsx)(w,{className:`h-4 w-4`}),`Featured award`]}),(0,y.jsx)(`span`,{className:`rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md`,children:T.year})]}),(0,y.jsxs)(`div`,{className:`max-w-2xl`,children:[(0,y.jsx)(`h3`,{className:`aw-display break-words text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl`,children:T.title}),(0,y.jsx)(`p`,{className:`mt-2 text-sm text-white/70 sm:mt-3 sm:text-lg`,children:T.organization}),T.description&&(0,y.jsx)(`p`,{className:`mt-2 line-clamp-3 max-w-xl text-sm leading-6 text-white/60 sm:mt-3`,children:T.description})]}),(0,y.jsxs)(`div`,{className:`flex items-center justify-between gap-3 border-t border-white/15 pt-4`,children:[(0,y.jsx)(`span`,{className:`text-[11px] font-medium uppercase tracking-[0.16em] text-white/55 sm:text-xs`,children:`Recognition · 01`}),(0,y.jsxs)(`button`,{type:`button`,onClick:()=>p(0),className:`pointer-events-auto flex items-center gap-2 text-sm font-semibold ${k}`,children:[`View award`,(0,y.jsx)(`span`,{className:`flex h-8 w-8 items-center justify-center rounded-full text-slate-950 transition-transform duration-300 group-hover:translate-x-1`,style:{backgroundColor:s},children:(0,y.jsx)(O,{className:`h-4 w-4`})})]})]})]})]}),D.map((e,t)=>(0,y.jsx)(M,{award:e,number:E+t+1,accentColor:s,onOpen:()=>p(E+t)},e.id))]}),g.length>0&&(0,y.jsxs)(`div`,{className:`flex flex-col gap-4 border-t border-slate-200 pt-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between`,children:[(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`p`,{className:`text-sm text-slate-600 dark:text-slate-400`,children:`Every milestone represents a step forward.`}),(0,y.jsx)(`p`,{className:`mt-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-500`,children:`Keep learning. Keep building.`})]}),!v&&g.length>C.length&&(0,y.jsxs)(d,{to:u,"aria-label":`View all ${g.length} awards`,className:`group inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border px-6 py-3 text-sm font-semibold shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:self-auto ${k}`,style:{borderColor:`${s}80`,backgroundImage:`linear-gradient(135deg, ${s}20, #7c3aed12)`},children:[(0,y.jsx)(`span`,{children:`View All Awards`}),(0,y.jsx)(`span`,{className:`flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-xs font-bold text-slate-950`,style:{backgroundColor:s},children:g.length}),(0,y.jsx)(O,{className:`h-4 w-4 transition-transform group-hover:translate-x-1`})]})]})]}),f!==null&&C[f]&&(0,y.jsx)(j,{awards:C,index:f,onChange:p,onClose:h})]})}var P=[],F={dark:{section:`bg-[#080a10] text-white`,muted:`text-slate-400`,card:`border-white/10 bg-white/[0.035]`,ghost:`bg-white/[0.07] text-white hover:bg-white/[0.13]`,divide:`divide-white/10`,preview:`border-white/10 shadow-black/40`,pageBtn:`border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white`,headingGrad:`from-white via-[#a5b4fc] to-white`,gridLine:`rgba(255,255,255,0.045)`,glow:.2},light:{section:`bg-white text-slate-900`,muted:`text-slate-600`,card:`border-slate-200 bg-slate-50/80 shadow-sm shadow-slate-900/[0.03]`,ghost:`bg-slate-100 text-slate-800 hover:bg-slate-200`,divide:`divide-slate-200`,preview:`border-slate-200 shadow-slate-900/10`,pageBtn:`border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900`,headingGrad:`from-slate-900 via-indigo-600 to-slate-900`,gridLine:`rgba(15,23,42,0.06)`,glow:.08}},I=[`#8b5cf6`,`#38bdf8`,`#f59e0b`,`#34d399`,`#f472b6`,`#fb7185`],L=`
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Caveat:wght@600;700&display=swap');

.cw-body {
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
}

.cw-script {
  font-family: 'Caveat', cursive;
}

.cw-pre .cw-r,
.cw-pre .cw-card {
  opacity: 0;
}

.cw-inview .cw-r {
  animation: cw-rise .8s cubic-bezier(.2,.7,.2,1) backwards;
  animation-delay: var(--d, 0ms);
}

.cw-inview .cw-card {
  animation: cw-rise .7s cubic-bezier(.2,.7,.2,1) backwards;
  animation-delay: calc(var(--i, 0) * 80ms + 120ms);
}

@keyframes cw-rise {
  from { opacity: 0; transform: translateY(24px) scale(.98); }
  to { opacity: 1; transform: none; }
}

.cw-shimmer {
  background-size: 200% 100%;
  animation: cw-shimmer 7s linear infinite;
}

@keyframes cw-shimmer {
  to { background-position: 200% 0; }
}

.cw-drift {
  animation: cw-drift 18s ease-in-out infinite;
}

@keyframes cw-drift {
  0%,100% { transform: translate3d(0,0,0); }
  50% { transform: translate3d(35px,25px,0); }
}

.cw-nudge {
  animation: cw-nudge 1.8s ease-in-out infinite;
}

@keyframes cw-nudge {
  0%,100% { transform: translateX(0); }
  50% { transform: translateX(6px); }
}

.cw-float {
  animation: cw-float 6s ease-in-out infinite;
}

@keyframes cw-float {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.cw-twinkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: cw-twinkle 3s ease-in-out infinite;
}

@keyframes cw-twinkle {
  0%,100% { opacity: .25; transform: scale(.7); }
  50% { opacity: 1; transform: scale(1.1); }
}

.cw-border {
  position: relative;
  isolation: isolate;
}

.cw-border::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(
    135deg,
    var(--accent),
    transparent 45%,
    rgba(139,92,246,.55)
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  opacity: .25;
  transition: opacity .35s ease;
}

.cw-card:hover .cw-border::before {
  opacity: 1;
}

.cw-verify {
  transition: background .25s ease, box-shadow .25s ease, transform .25s ease;
}

.cw-verify:hover {
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  box-shadow: 0 8px 24px -12px var(--accent);
}

.cw-fade {
  animation: cw-fade .2s ease-out;
}

.cw-pop {
  animation: cw-pop .26s ease-out;
}

@keyframes cw-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes cw-pop {
  from { opacity: 0; transform: scale(.97); }
  to { opacity: 1; transform: scale(1); }
}

.cw-actions {
  container-type: inline-size;
}

.cw-btnrow {
  display: flex;
  gap: .5rem;
}

.cw-b-main {
  flex: 1 1 auto;
  min-width: 0;
}

.cw-b-alt {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: .4rem;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid;
  border-radius: 9999px;
  font-size: .75rem;
  font-weight: 600;
  white-space: nowrap;
}

.cw-vtxt,
.cw-long {
  display: none;
}

@container (min-width: 170px) {
  .cw-b-alt {
    width: auto;
    padding: 0 .8rem;
  }

  .cw-vtxt {
    display: inline;
  }
}

@container (min-width: 270px) {
  .cw-short {
    display: none;
  }

  .cw-long {
    display: inline;
  }
}

@media (min-width: 640px) {
  .cw-b-alt {
    height: 2.5rem;
    font-size: .875rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cw-pre .cw-r,
  .cw-pre .cw-card {
    opacity: 1;
  }

  .cw-inview .cw-r,
  .cw-inview .cw-card,
  .cw-shimmer,
  .cw-drift,
  .cw-nudge,
  .cw-float,
  .cw-twinkle,
  .cw-fade,
  .cw-pop {
    animation: none !important;
  }

  .cw-body *,
  .cw-body *::before,
  .cw-body *::after {
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}
`;function R(e){let t=0;for(let n=0;n<e.length;n++)t=(t*31+e.charCodeAt(n))%360;return t}function z(e){return I[R(e)%I.length]}function B(){let e=document.documentElement,t=document.body;for(let n of[e,t]){let e=(n.getAttribute(`data-theme`)||n.getAttribute(`data-mode`)||n.getAttribute(`data-color-scheme`)||``).toLowerCase();if(n.classList.contains(`dark`)||e===`dark`)return`dark`;if(n.classList.contains(`light`)||e===`light`)return`light`}let n=e.style.colorScheme;if(n===`dark`||n===`light`)return n;for(let n of[t,e]){let e=getComputedStyle(n).backgroundColor.match(/rgba?\(([^)]+)\)/);if(e){let[t,n,r,i=`1`]=e[1].split(/[ ,/]+/).filter(Boolean);if(Number.parseFloat(i)>.5)return(.299*Number(t)+.587*Number(n)+.114*Number(r))/255<.5?`dark`:`light`}}return window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}function V(e){let[t,n]=(0,_.useState)(`light`);return(0,_.useEffect)(()=>{if(!e)return;let t=0,r=()=>n(B()),i=()=>{r(),window.clearTimeout(t),t=window.setTimeout(r,400)};r();let a=new MutationObserver(i);a.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`data-theme`,`data-mode`,`data-color-scheme`,`style`]}),a.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-theme`,`data-mode`,`data-color-scheme`,`style`]});let o=window.matchMedia(`(prefers-color-scheme: dark)`);return o.addEventListener(`change`,i),()=>{a.disconnect(),o.removeEventListener(`change`,i),window.clearTimeout(t)}},[e]),t}function H(){let[e,t]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),n=()=>t(e.matches);return n(),e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}function U(e=.08){let t=(0,_.useRef)(null),[n,r]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let n=t.current;if(!n)return;if(typeof IntersectionObserver>`u`){r(!0);return}let i=new IntersectionObserver(([e])=>{e.isIntersecting&&(r(!0),i.disconnect())},{threshold:e});return i.observe(n),()=>i.disconnect()},[e]),[t,n]}function W(e,t,n,r=1300){let[i,a]=(0,_.useState)(0);return(0,_.useEffect)(()=>{if(!t)return;if(n){a(e);return}let i=0,o=performance.now(),s=t=>{let n=Math.min(1,(t-o)/r);a(Math.round(e*(1-(1-n)**3))),n<1&&(i=requestAnimationFrame(s))};return i=requestAnimationFrame(s),()=>cancelAnimationFrame(i)},[e,t,n,r]),i}function G({cert:e,recipient:t}){let n=R(e.issuer),r=`hsl(${n} 78% 46%)`,a=`hsl(${(n+40)%360} 85% 62%)`;return(0,y.jsxs)(`div`,{"aria-hidden":`true`,className:`absolute inset-0 overflow-hidden bg-gradient-to-br from-white via-slate-50 to-slate-100 text-slate-800`,style:{containerType:`inline-size`},children:[(0,y.jsx)(`div`,{className:`absolute -right-[10cqw] -top-[10cqw] h-[30cqw] w-[30cqw] rotate-45`,style:{background:`linear-gradient(135deg, ${a}, ${r})`}}),(0,y.jsx)(`div`,{className:`absolute bottom-0 left-0 h-[1.6cqw] w-full`,style:{background:`linear-gradient(90deg, ${r}, ${a}, transparent)`}}),(0,y.jsx)(`div`,{className:`absolute left-[7cqw] top-[7cqw] max-w-[60cqw] truncate text-[6.4cqw] font-extrabold`,style:{color:r},children:e.issuer}),(0,y.jsx)(`div`,{className:`absolute left-[7cqw] top-[17cqw] text-[3.1cqw] font-semibold`,style:{color:r},children:`Certificate of Completion`}),(0,y.jsx)(`div`,{className:`absolute left-[7cqw] top-[24cqw] line-clamp-2 w-[62cqw] text-[5cqw] font-bold leading-tight`,children:e.title}),(0,y.jsxs)(`div`,{className:`absolute bottom-[13cqw] left-[7cqw] max-w-[52cqw]`,children:[(0,y.jsx)(`p`,{className:`text-[2.4cqw] text-slate-500`,children:`Awarded to`}),(0,y.jsx)(`p`,{className:`truncate text-[4.2cqw] font-bold`,children:t})]}),(0,y.jsxs)(`p`,{className:`absolute bottom-[5.5cqw] left-[7cqw] text-[2.5cqw] text-slate-500`,children:[`Issued: `,e.date]}),(0,y.jsx)(`div`,{className:`absolute bottom-[17cqw] right-[9cqw] flex h-[11cqw] w-[11cqw] items-center justify-center rounded-full border-[0.6cqw] border-white/85`,style:{background:`radial-gradient(circle at 30% 30%, ${a}, ${r})`,boxShadow:`0 1cqw 3cqw -1cqw ${r}`},children:(0,y.jsx)(i,{className:`h-1/2 w-1/2 text-white`})})]})}function K({accent:e,mode:t}){let n=t===`light`,r=`certificate-gradient-${(0,_.useId)().replace(/:/g,``)}`;return(0,y.jsx)(`div`,{"aria-hidden":`true`,className:`relative mx-auto aspect-[420/360] w-full max-w-[340px] sm:max-w-[420px]`,children:(0,y.jsxs)(`svg`,{viewBox:`0 0 420 360`,className:`h-full w-full overflow-visible`,children:[(0,y.jsxs)(`defs`,{children:[(0,y.jsxs)(`linearGradient`,{id:r,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[(0,y.jsx)(`stop`,{offset:`0`,stopColor:e}),(0,y.jsx)(`stop`,{offset:`1`,stopColor:`#8b5cf6`})]}),(0,y.jsxs)(`radialGradient`,{id:`${r}-glow`,children:[(0,y.jsx)(`stop`,{offset:`0`,stopColor:e,stopOpacity:n?`0.25`:`0.5`}),(0,y.jsx)(`stop`,{offset:`1`,stopColor:e,stopOpacity:`0`})]})]}),(0,y.jsx)(`ellipse`,{cx:`210`,cy:`305`,rx:`210`,ry:`62`,fill:`url(#${r}-glow)`}),(0,y.jsx)(`ellipse`,{cx:`210`,cy:`318`,rx:`170`,ry:`44`,fill:n?`#c7d2fe`:`#10152c`}),(0,y.jsx)(`ellipse`,{cx:`210`,cy:`296`,rx:`170`,ry:`44`,fill:n?`#eef2ff`:`#111a3d`,stroke:`url(#${r})`,strokeWidth:`2.5`}),(0,y.jsx)(`ellipse`,{cx:`210`,cy:`205`,rx:`190`,ry:`54`,transform:`rotate(-14 210 205)`,fill:`none`,stroke:`url(#${r})`,strokeWidth:`2`,strokeDasharray:`120 40 20 40`}),(0,y.jsx)(`g`,{className:`cw-float`,children:(0,y.jsxs)(`g`,{transform:`translate(210 185) rotate(-9)`,children:[(0,y.jsx)(`rect`,{x:`-125`,y:`-85`,width:`250`,height:`170`,rx:`18`,fill:n?`#172554`:`#101a46`,stroke:`url(#${r})`,strokeWidth:`2`}),(0,y.jsx)(`rect`,{x:`-113`,y:`-73`,width:`226`,height:`146`,rx:`12`,fill:`none`,stroke:`#93a9ff`,strokeOpacity:`.45`,strokeDasharray:`3 4`}),(0,y.jsx)(`text`,{x:`0`,y:`-22`,textAnchor:`middle`,fontSize:`26`,fontWeight:`800`,letterSpacing:`3`,fill:`#c7d2fe`,children:`CERTIFICATE`}),(0,y.jsx)(`text`,{x:`0`,y:`-4`,textAnchor:`middle`,fontSize:`10`,letterSpacing:`3`,fill:`#a5b4fc`,children:`OF COMPLETION`}),(0,y.jsx)(`rect`,{x:`-70`,y:`14`,width:`140`,height:`5`,rx:`2.5`,fill:`#a5b4fc`,opacity:`.45`}),(0,y.jsx)(`rect`,{x:`-50`,y:`28`,width:`100`,height:`5`,rx:`2.5`,fill:`#a5b4fc`,opacity:`.3`}),(0,y.jsxs)(`g`,{transform:`translate(82 52)`,children:[(0,y.jsx)(`path`,{d:`M-12 14-20 44l12-7 7 10 3-32Z`,fill:`#7c3aed`}),(0,y.jsx)(`path`,{d:`M12 14 20 44l-12-7-7 10-3-32Z`,fill:`#6d28d9`}),(0,y.jsx)(`circle`,{r:`25`,fill:`#fbbf24`,stroke:`#fde68a`,strokeWidth:`2`}),(0,y.jsx)(`circle`,{r:`18`,fill:`none`,stroke:`#b45309`,strokeOpacity:`.6`}),(0,y.jsx)(`polygon`,{points:`0,-10 3,-3.4 10,-3 4.5,1.7 6.2,8.6 0,4.7 -6.2,8.6 -4.5,1.7 -10,-3 -3,-3.4`,fill:`#4c1d95`})]})]})}),[[52,120],[372,92],[338,238],[86,224]].map(([t,n],r)=>(0,y.jsx)(`path`,{className:`cw-twinkle`,style:{animationDelay:`${r*.6}s`},transform:`translate(${t} ${n})`,d:`M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8Z`,fill:e},`${t}-${n}`))]})})}function q({stat:e,run:t,reduced:n,accent:r,muted:i}){let a=W(e.value,t,n),o=(e.pad?String(a).padStart(2,`0`):String(a))+(e.suffix??``);return(0,y.jsxs)(`div`,{className:`min-w-0 px-4 first:pl-0 sm:px-6`,children:[(0,y.jsx)(`p`,{className:`bg-clip-text text-2xl font-extrabold tabular-nums text-transparent sm:text-3xl`,style:{backgroundImage:`linear-gradient(90deg, ${r}, #8b5cf6)`},children:o}),(0,y.jsx)(`p`,{className:`mt-1 text-xs sm:text-sm ${i}`,children:e.label})]})}function J({cert:e,index:t,recipient:n,accent:r,t:i,onOpen:a}){let s=e.tag??e.category,c=z(e.category);return(0,y.jsxs)(`article`,{style:{"--i":t,"--accent":r},className:`cw-card group relative isolate min-w-0`,children:[(0,y.jsx)(`span`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-x-8 -bottom-3 -z-10 h-12 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-50`,style:{backgroundColor:r}}),(0,y.jsxs)(`div`,{className:`cw-border flex h-full min-w-0 flex-col rounded-2xl border p-2.5 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transform-none sm:rounded-3xl sm:p-4 ${i.card}`,children:[(0,y.jsxs)(`button`,{type:`button`,onClick:a,"aria-label":`View ${e.title} certificate`,className:`group/media relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border shadow-lg sm:rounded-2xl ${i.preview} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]`,children:[e.image?(0,y.jsx)(`img`,{src:e.image.src,alt:e.image.alt,loading:`lazy`,className:`h-full w-full object-cover object-top transition-transform duration-700 group-hover/media:scale-105 motion-reduce:transition-none`}):(0,y.jsx)(`div`,{className:`absolute inset-0 transition-transform duration-700 group-hover/media:scale-105 motion-reduce:transition-none`,children:(0,y.jsx)(G,{cert:e,recipient:n})}),(0,y.jsx)(`span`,{className:`pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/0 transition-colors duration-300 group-hover/media:bg-slate-950/35`,children:(0,y.jsxs)(`span`,{className:`flex translate-y-3 items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-900 opacity-0 shadow-lg transition-all duration-300 group-hover/media:translate-y-0 group-hover/media:opacity-100 sm:px-4 sm:py-2`,children:[(0,y.jsx)(g,{className:`h-3.5 w-3.5`}),`Preview`]})})]}),(0,y.jsxs)(`div`,{className:`flex min-w-0 flex-1 flex-col pt-3 sm:pt-4`,children:[(0,y.jsx)(`h3`,{className:`line-clamp-2 text-[13px] font-semibold leading-snug sm:text-[17px]`,children:e.title}),(0,y.jsx)(`p`,{className:`mt-1 truncate text-xs sm:text-sm ${i.muted}`,children:e.issuer}),(0,y.jsxs)(`div`,{className:`mt-3 flex flex-wrap items-center justify-between gap-2`,children:[(0,y.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 text-[11px] sm:text-sm ${i.muted}`,children:[(0,y.jsx)(o,{className:`h-3.5 w-3.5 sm:h-4 sm:w-4`}),e.date]}),s&&(0,y.jsx)(`span`,{className:`max-w-full truncate rounded-full border px-2 py-0.5 text-[10px] font-semibold sm:px-2.5 sm:py-1 sm:text-[11px]`,style:{color:c,backgroundColor:`${c}1f`,borderColor:`${c}45`},children:s})]}),(0,y.jsx)(`div`,{className:`cw-actions mt-auto pt-3 sm:pt-5`,children:(0,y.jsxs)(`div`,{className:`cw-btnrow`,children:[(0,y.jsxs)(`button`,{type:`button`,onClick:a,className:`cw-b-main flex h-9 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold transition sm:h-10 sm:gap-2 sm:px-4 sm:text-sm ${i.ghost} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]`,children:[(0,y.jsx)(u,{className:`h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4`}),(0,y.jsx)(`span`,{className:`cw-short`,children:`View`}),(0,y.jsx)(`span`,{className:`cw-long`,children:`View Certificate`})]}),e.credentialUrl&&(0,y.jsxs)(`a`,{href:e.credentialUrl,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Verify ${e.title} (opens in a new tab)`,className:`cw-verify cw-b-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]`,style:{color:r,borderColor:`${r}70`},children:[(0,y.jsx)(`span`,{className:`cw-vtxt`,children:`Verify`}),(0,y.jsx)(l,{className:`h-3.5 w-3.5 shrink-0`})]})]})})]})]})]})}function Y({items:e,index:t,recipient:n,accent:r,onChange:i,onClose:a}){let o=e[t],u=e.length,d=(0,_.useRef)(null),f=(0,_.useCallback)(e=>{u<2||i((t+e+u)%u)},[t,u,i]);if((0,_.useEffect)(()=>{let e=document.activeElement,t=e=>{e.key===`Escape`&&a(),e.key===`ArrowLeft`&&f(-1),e.key===`ArrowRight`&&f(1)},n=document.body.style.overflow;return document.body.style.overflow=`hidden`,window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`keydown`,t),document.body.style.overflow=n,e?.focus?.()}},[f,a]),typeof document>`u`||!o)return null;let m=e=>e.stopPropagation(),h=`absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:h-12 sm:w-12`;return(0,v.createPortal)((0,y.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-label":`${o.title} certificate`,onClick:a,className:`cw-fade cw-body fixed inset-0 z-[9999] flex h-[100dvh] w-screen cursor-zoom-out flex-col bg-[#03050f]/95 text-white backdrop-blur-xl`,children:[(0,y.jsxs)(`div`,{className:`flex shrink-0 items-start justify-between gap-3 px-4 pb-3 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 sm:pt-[max(1.5rem,env(safe-area-inset-top))]`,children:[(0,y.jsxs)(`div`,{className:`min-w-0 cursor-default`,onClick:m,children:[(0,y.jsx)(`p`,{className:`break-words text-base font-semibold leading-snug sm:text-2xl`,children:o.title}),(0,y.jsxs)(`p`,{className:`mt-1 text-xs text-white/60 sm:text-sm`,children:[o.issuer,` · `,o.date,u>1&&(0,y.jsxs)(`span`,{className:`tabular-nums`,children:[` `,`· `,t+1,` / `,u]})]})]}),(0,y.jsx)(`button`,{type:`button`,autoFocus:!0,"aria-label":`Close certificate`,onClick:e=>{e.stopPropagation(),a()},className:`relative z-20 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-slate-950 shadow-lg transition hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`,children:(0,y.jsx)(p,{className:`h-5 w-5`})})]}),(0,y.jsxs)(`div`,{className:`relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20`,onTouchStart:e=>{d.current=e.touches[0].clientX},onTouchEnd:e=>{if(d.current===null||u<2)return;let t=e.changedTouches[0].clientX-d.current;d.current=null,Math.abs(t)>50&&f(t>0?-1:1)},children:[u>1&&(0,y.jsx)(`button`,{type:`button`,"aria-label":`Previous certificate`,onClick:e=>{m(e),f(-1)},className:`${h} left-2 sm:left-5`,children:(0,y.jsx)(s,{className:`h-5 w-5`})}),o.image?(0,y.jsx)(`img`,{src:o.image.src,alt:o.image.alt,onClick:m,className:`cw-pop h-full w-full cursor-default object-contain`},o.id):(0,y.jsx)(`div`,{onClick:m,className:`cw-pop relative cursor-default overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10`,style:{aspectRatio:`16 / 10`,width:`min(100%, calc((100dvh - 11rem) * 1.6))`},children:(0,y.jsx)(G,{cert:o,recipient:n})},o.id),u>1&&(0,y.jsx)(`button`,{type:`button`,"aria-label":`Next certificate`,onClick:e=>{m(e),f(1)},className:`${h} right-2 sm:right-5`,children:(0,y.jsx)(c,{className:`h-5 w-5`})})]}),(0,y.jsx)(`div`,{className:`flex shrink-0 justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-8`,children:o.credentialUrl&&(0,y.jsxs)(`a`,{href:o.credentialUrl,target:`_blank`,rel:`noopener noreferrer`,onClick:m,className:`flex h-11 items-center gap-2 rounded-full border px-6 text-sm font-semibold transition hover:bg-white/10`,style:{color:r,borderColor:`${r}80`},children:[`Verify credential`,(0,y.jsx)(l,{className:`h-4 w-4`})]})})]}),document.body)}function X({id:e=`certificates`,tagline:t=`Learning Today,
Building Tomorrow`,description:n=`Here are some of the certificates I've earned through online courses, technical training and professional programs. Each one represents a step in my journey of continuous learning and skill development.`,badgeLabel:r=`My Certificates`,recipientName:o=`Md. Ahad Hossain`,certificates:s=a,stats:l,pageSize:u=4,fullPage:f=!1,accentColor:p=`#4f8bff`,theme:m=`auto`,className:h=``}){let g=V(m===`auto`),v=m===`auto`?g:m,b=F[v],x=H(),[S,C]=U(),w=Array.isArray(s)?s:P,[T,E]=(0,_.useState)(f?2**53-1:u),[D,O]=(0,_.useState)(null),k=(0,_.useCallback)(()=>O(null),[]);(0,_.useEffect)(()=>{E(f?2**53-1:u)},[f,u]);let A=f?w:w.slice(0,T),j=l??[{label:`Certificates`,value:w.length,suffix:`+`,pad:!0},{label:`Platforms`,value:new Set(w.map(e=>e.issuer)).size,suffix:`+`,pad:!0},{label:`Commitment`,value:100,suffix:`%`}],M=e=>({"--d":`${e}ms`});return(0,y.jsxs)(`section`,{id:e,ref:S,style:{"--accent":p},className:`cw-body relative isolate w-full overflow-hidden px-5 py-20 sm:px-6 sm:py-24 md:px-10 md:py-30 ${C?`cw-inview`:`cw-pre`} transition-colors duration-500 ${b.section} ${h}`,children:[(0,y.jsx)(`style`,{children:L}),(0,y.jsxs)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 -z-10`,children:[(0,y.jsx)(`div`,{className:`cw-drift absolute -left-40 top-0 h-[520px] w-[520px] rounded-full blur-[120px]`,style:{background:p,opacity:b.glow}}),(0,y.jsx)(`div`,{className:`cw-drift absolute -right-40 top-1/3 h-[460px] w-[460px] rounded-full blur-[130px]`,style:{background:`#7c3aed`,opacity:b.glow*.8,animationDelay:`-8s`}}),(0,y.jsx)(`div`,{className:`absolute inset-0`,style:{backgroundImage:`linear-gradient(${b.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${b.gridLine} 1px, transparent 1px)`,backgroundSize:`56px 56px`,maskImage:`radial-gradient(ellipse at 30% 15%, #000, transparent 70%)`,WebkitMaskImage:`radial-gradient(ellipse at 30% 15%, #000, transparent 70%)`}})]}),(0,y.jsxs)(`div`,{className:`mx-auto grid w-full max-w-7xl grid-cols-1 content-start items-start gap-8 sm:gap-10 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:grid-rows-[auto_auto] lg:gap-x-10 lg:gap-y-8 xl:grid-cols-[minmax(0,420px)_minmax(0,1fr)] xl:gap-x-14`,children:[(0,y.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-6 sm:gap-7 lg:col-start-1 lg:row-start-1`,children:[(0,y.jsx)(`div`,{className:`cw-r`,style:M(0),children:(0,y.jsxs)(`span`,{className:`inline-flex items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-semibold`,style:{borderColor:`${p}45`,backgroundColor:`${p}14`},children:[(0,y.jsx)(`span`,{className:`flex h-8 w-8 items-center justify-center rounded-full text-white`,style:{backgroundImage:`linear-gradient(135deg, ${p}, #7c3aed)`},children:(0,y.jsx)(i,{className:`h-4 w-4`})}),r]})}),(0,y.jsx)(`p`,{className:`cw-r whitespace-pre-line text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-3xl`,style:M(180),children:t}),(0,y.jsx)(`p`,{className:`cw-r max-w-md text-[15px] leading-7 sm:leading-8 ${b.muted}`,style:M(270),children:n}),(0,y.jsx)(`div`,{className:`cw-r`,style:M(360),children:(0,y.jsx)(`div`,{className:`flex divide-x ${b.divide}`,children:j.map(e=>(0,y.jsx)(q,{stat:e,run:C,reduced:x,accent:p,muted:b.muted},e.label))})})]}),(0,y.jsxs)(`div`,{className:`min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1`,children:[(0,y.jsx)(`div`,{className:`cw-r flex items-center justify-end gap-3`,style:M(120),children:(0,y.jsxs)(`p`,{"aria-live":`polite`,className:`text-sm ${b.muted}`,children:[w.length,` `,w.length===1?`certificate`:`certificates`]})}),A.length===0?(0,y.jsxs)(`div`,{className:`cw-r mt-5 flex flex-col items-center rounded-3xl border px-6 py-16 text-center ${b.card}`,style:M(200),children:[(0,y.jsx)(i,{className:`mb-4 h-10 w-10`,style:{color:p}}),(0,y.jsx)(`h3`,{className:`text-lg font-semibold`,children:`No Certificates Yet`}),(0,y.jsx)(`p`,{className:`mt-2 max-w-sm text-sm ${b.muted}`,children:`Certificates will appear here when they are added.`})]}):(0,y.jsx)(`div`,{className:`mt-5 grid grid-cols-2 gap-3 sm:gap-5`,children:A.map((e,t)=>(0,y.jsx)(J,{cert:e,index:t,recipient:o,accent:p,t:b,onOpen:()=>O(t)},e.id))}),!f&&w.length>0&&(0,y.jsx)(`div`,{className:`cw-r mt-8 flex justify-center sm:mt-10`,style:M(300),children:(0,y.jsxs)(d,{to:`/certificates`,className:`group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg ${b.pageBtn}`,style:{borderColor:`${p}65`,backgroundImage:`linear-gradient(135deg, ${p}18, #7c3aed12)`},children:[`View All Certificates`,(0,y.jsx)(c,{className:`h-4 w-4 transition-transform group-hover:translate-x-1`})]})})]}),(0,y.jsx)(`div`,{className:`cw-r min-w-0 self-start lg:col-start-1 lg:row-start-2`,style:M(540),children:(0,y.jsx)(K,{accent:p,mode:v})})]}),D!==null&&A[D]&&(0,y.jsx)(Y,{items:A,index:D,recipient:o,accent:p,onChange:O,onClose:k})]})}var Z=()=>(0,y.jsxs)(`div`,{children:[(0,y.jsx)(X,{}),(0,y.jsx)(N,{})]});export{Z as default};