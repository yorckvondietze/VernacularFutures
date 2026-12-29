/* climate_runner.js: vernacularFUTURES _climate_runner (v507), loaded on demand by index.html.
   Needs globals from index.html: scn, cssVar, DATA_BASE, CASES, EGG_SHAPES, casePhotoBasename, PHOTO_EXTS. */
(function(){
"use strict";

/* ---- Climate runner milestones, academically sourced ---- */
const EGG_MILESTONES=[
  {a:1.2, title:'We are already here',
   desc:'Observed 2011-2020 mean warming. Climate change is present-tense.',
   src:'IPCC AR6 WGI 2.3, 2021'},
  {a:1.5, title:'Paris Agreement lower limit',
   desc:'Lower guardrail agreed by 196 nations. Below this, most severe impacts are avoidable.',
   src:'UNFCCC Paris Agreement, 2015'},
  {a:1.5, title:'70-90% of tropical coral reefs lost',
   desc:'At 2°C virtually all coral reefs are gone. Ocean ecosystems collapse.',
   src:'IPCC SR1.5, SPM p.7, 2018'},
  {a:1.5, title:'Greenland Ice Sheet: irreversible melt committed',
   desc:'Best-estimate tipping threshold. Commits +7 m sea-level rise over centuries.',
   src:'Armstrong McKay et al., Science 377, 2022'},
  {a:1.5, title:'1-in-100-year coastal floods become far more frequent',
   desc:'Low-lying islands and coastal cities face annual flooding events.',
   src:'IPCC AR6 WGII Ch.11, 2022'},
  {a:2.0, title:'Paris Agreement upper limit',
   desc:'Beyond this, risks become severe and widespread for hundreds of millions.',
   src:'UNFCCC Paris Agreement, 2015'},
  {a:2.0, title:'Arctic Ocean: ice-free summers',
   desc:'Arctic summer sea ice very likely disappears at least once per decade.',
   src:'IPCC AR6 WGI SPM, 2021'},
  {a:2.0, title:'West Antarctic Ice Sheet tipping point',
   desc:'Self-perpetuating collapse commits +5 m global sea-level rise.',
   src:'Armstrong McKay et al., Science 377, 2022'},
  {a:2.0, title:'Extreme river floods twice as frequent',
   desc:'Global mean flood discharge increases, with 2× frequency of extreme events.',
   src:'IPCC AR6 WGII Ch.4, 2022'},
  {a:2.7, title:'Current policy trajectory',
   desc:'Where the world is headed with existing pledges. 22% of people outside climate niche.',
   src:'Lenton et al., Nature Sustainability, 2023'},
  {a:3.0, title:'~3 billion outside the human climate niche',
   desc:'~1 billion displaced per °C. 3.5 bn face annual mean temps above 29°C.',
   src:'Xu et al., PNAS 117, 2020'},
  {a:3.0, title:'Permafrost abrupt thaw: self-perpetuating',
   desc:'Vast carbon stores release methane and CO₂, accelerating warming regardless of human action.',
   src:'Armstrong McKay et al., Science 377, 2022'},
  {a:3.0, title:'Coastal flood damage: 20× increase',
   desc:'Without adaptation, annual coastal flood costs reach 20× today\'s values.',
   src:'IPCC AR6 WGII Ch.13, 2022'},
  {a:3.5, title:'Amazon rainforest dieback tipping point',
   desc:'Self-perpetuating forest-to-savanna transition destroys a major global carbon sink.',
   src:'Armstrong McKay et al., Science 377, 2022'},
  {a:4.0, title:'~1 billion people facing annual coastal flooding',
   desc:'Large delta regions (Bengal, Mekong, Nile) permanently inundated or uninhabitable.',
   src:'IPCC AR6 WGII Ch.13, 2022'},
  {a:4.0, title:'Boreal forest dieback tipping point',
   desc:'Northern conifer belt transforms. Loss of a second major global carbon sink after Amazon.',
   src:'Armstrong McKay et al., Science 377, 2022'},
  {a:4.0, title:'AMOC collapse: Atlantic circulation disrupted',
   desc:'Gulf Stream system tips. Europe cools by up to 8°C locally while globe warms; monsoons shift.',
   src:'Armstrong McKay et al., Science 377, 2022; Wikipedia AMOC 2022'},
  {a:4.4, title:'SSP5-8.5: best estimate for 2100',
   desc:'Where we end up under no-mitigation high-emission scenario.',
   src:'IPCC AR6 WGI SPM Table SPM.1, 2021'},
  {a:5.0, title:'East Antarctic Ice Sheet: subglacial basins destabilize',
   desc:'Aurora and Wilkes Basins begin irreversible retreat. Commits +20 m sea level over millennia.',
   src:'Armstrong McKay et al., Science 377, 2022'},
  {a:5.0, title:'Tropical agriculture collapses',
   desc:'Crop failures cascade across tropics; global food systems overwhelmed.',
   src:'IPCC AR6 WGII Ch.5, 2022'},
  {a:5.5, title:'Warmer than any time in 34 million years',
   desc:'Earth has not been this warm since Antarctica first glaciated at the Eocene-Oligocene transition.',
   src:'IPCC AR6 WGI Technical Summary, 2021'},
  {a:6.5, title:'Mass extinction scale: comparable to end-Triassic',
   desc:'~76% of species lost in the end-Triassic event (~200 Ma) under similar warming. Biosphere unrecognisable.',
   src:'IPCC AR6 WGII Ch.2, 2022; Wignall, 2015'},
  {a:7.0, title:'Physiological survival limit exceeded',
   desc:'Wet-bulb 35°C seasonally in populated regions. Sweating fails, outdoor exposure lethal.',
   src:'Sherwood & Huber, PNAS 107, 2010'},
  {a:8.0, title:'PETM-like conditions',
   desc:'Earth not this warm since Paleocene-Eocene Thermal Maximum, ~55 million years ago. No Arctic sea ice.',
   src:'Gingerich, Annual Reviews, 2019; IPCC AR6 TS, 2021'},
  {a:10.0, title:'Early Eocene Climate Optimum: no ice on Earth',
   desc:'Conditions of ~50 million years ago. Sea level ~65 m higher. Palm trees at polar latitudes.',
   src:'Zachos et al., Science 310, 2005; IPCC AR6 TS, 2021'},
];
let eggShownMilestones=new Set();
let eggMilestoneQueue=[];
let eggActiveMilestone=null;   /* {m, startTs} */
const EGG_MS_DURATION=4000;   /* ms each milestone is visible */

function eggCheckMilestones(){
  const anom=eggAnomalyForYear(eggCurrentYear());
  EGG_MILESTONES.forEach((m,i)=>{
    if(!eggShownMilestones.has(i)&&anom>=m.a){
      eggShownMilestones.add(i);
      eggMilestoneQueue.push(m);
    }
  });
  if(!eggActiveMilestone&&eggMilestoneQueue.length){
    eggActiveMilestone={m:eggMilestoneQueue.shift(),startTs:performance.now()};
  }
}

function eggDrawMilestone(ctx,now){
  if(!eggActiveMilestone)return;
  const elapsed=now-eggActiveMilestone.startTs;
  if(elapsed>EGG_MS_DURATION){
    eggActiveMilestone=eggMilestoneQueue.length?{m:eggMilestoneQueue.shift(),startTs:now}:null;
    if(!eggActiveMilestone)return;
  }
  const fade=300;
  const compact=(typeof isFlappy==='function')&&isFlappy();   /* v507: flappy obstacles hang from the top, so the banner sits below the ground line */
  let alpha=elapsed<fade?elapsed/fade:elapsed>EGG_MS_DURATION-fade?(EGG_MS_DURATION-elapsed)/fade:1;
  alpha=Math.max(0,Math.min(1,alpha));
  const m=eggActiveMilestone.m;
  const dark=document.documentElement.getAttribute('data-theme')==='dark';
  const bg=dark?'rgba(18,18,20,0.94)':'rgba(245,242,237,0.95)';
  const inkCol=dark?'#d4cfc8':'#2a2825';
  const faint=dark?'#666':'#aaa';
  const accent='#c27d4e';
  ctx.save();ctx.globalAlpha=alpha;
  if(compact){
    const y0=EGG_GROUND_Y+3;
    ctx.fillStyle=bg;ctx.fillRect(0,y0,EGG_W,EGG_H-y0);
    ctx.textAlign='left';ctx.fillStyle=accent;ctx.font='bold 10px "IBM Plex Mono",monospace';
    ctx.fillText(`+${m.a.toFixed(1)}°C`,10,y0+14);
    ctx.fillStyle=inkCol;ctx.font='bold 9.5px "IBM Plex Mono",monospace';ctx.fillText(m.title,62,y0+14);
    ctx.fillStyle=faint;ctx.font='italic 8px "IBM Plex Mono",monospace';ctx.fillText(m.src,10,y0+28);
    ctx.restore();return;
  }
  ctx.fillStyle=bg;ctx.fillRect(0,0,EGG_W,56);
  ctx.strokeStyle=dark?'rgba(255,255,255,0.08)':'rgba(0,0,0,0.1)';
  ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,56);ctx.lineTo(EGG_W,56);ctx.stroke();
  ctx.textAlign='left';
  ctx.fillStyle=accent;ctx.font='bold 11px "IBM Plex Mono",monospace';
  ctx.fillText(`+${m.a.toFixed(1)}°C`,10,16);
  ctx.fillStyle=inkCol;ctx.font='bold 10.5px "IBM Plex Mono",monospace';
  ctx.fillText(m.title,10,30);
  ctx.fillStyle=faint;ctx.font='9px "IBM Plex Mono",monospace';
  const desc=m.desc.length>72?m.desc.slice(0,70)+'...':m.desc;
  ctx.fillText(desc,10,43);
  ctx.textAlign='right';ctx.font='italic 8.5px "IBM Plex Mono",monospace';
  ctx.fillText(m.src,EGG_W-10,16);
  ctx.restore();
}


/* IPCC AR6 SSP5-8.5 global mean surface temperature lookup
   Anchors: anomaly above 1850-1900 baseline, best estimates from AR6 Table SPM.1
   Pre-industrial absolute GMST: 13.9°C (HadCRUT5 1850-1900 mean)
   Sources: IPCC AR6 WGI SPM Table SPM.1 (2021); AR6 Tech Summary for post-2100;
   observed 2011-2020: +1.09°C (AR6 2.3) */
const EGG_IPCC_ANCHORS=[
  /* 2020-2100: IPCC AR6 WGI Table SPM.1, SSP5-8.5 best estimates */
  [2020,1.09],[2030,1.6],[2050,2.4],[2090,4.4],[2100,4.8],
  /* post-2100: IPCC AR6 Technical Summary, SSP5-8.5 extended projections.
     By 2300 the likely range is 6.6-14.1°C above pre-industrial (AR6 TS);
     central estimate ~8-9°C used here. */
  [2150,6.0],[2200,7.2],[2300,8.8]
];
const EGG_PREINDUSTRIAL_ABS=13.9;

function eggTempForYear(year){
  const a=EGG_IPCC_ANCHORS;
  if(year<=a[0][0])return EGG_PREINDUSTRIAL_ABS+a[0][1];
  /* piecewise linear between anchors */
  for(let i=0;i<a.length-1;i++){
    if(year>=a[i][0]&&year<=a[i+1][0]){
      const t=(year-a[i][0])/(a[i+1][0]-a[i][0]);
      return EGG_PREINDUSTRIAL_ABS+(a[i][1]+t*(a[i+1][1]-a[i][1]));
    }
  }
  /* extrapolate linearly beyond last anchor using the last segment's rate */
  const last=a[a.length-1],prev=a[a.length-2];
  const rate=(last[1]-prev[1])/(last[0]-prev[0]);
  return EGG_PREINDUSTRIAL_ABS+(last[1]+rate*(year-last[0]));
}

/* twice as slow year advancement: ~108 score pts per year ≈ 2 buildings per year */
const EGG_SCORE_PER_YEAR=108;

/* starting year set from the scenario slider when the game opens */
let eggStartYear=2026;
function eggSetStartYearFromScenario(){
  /* scn: 0=present > 2026, 1=2050 > 2050, 2=2080 > 2080 */
  eggStartYear=scn===2?2080:scn===1?2050:2026;
}

function eggAnomalyForYear(year){
  return eggTempForYear(year)-EGG_PREINDUSTRIAL_ABS;
}
function eggCurrentYear(){return eggStartYear+eggScore/EGG_SCORE_PER_YEAR;}
function eggScoreDisplay(){
  const yr=eggCurrentYear();
  const anom=eggAnomalyForYear(yr).toFixed(3);
  return `${Math.floor(yr)} / +${anom}°C`;
}

const EGG_W=560;let EGG_H=200,EGG_GROUND_Y=160;const EGG_PLAYER_X=58,EGG_PLAYER_R=9;
const EGG_FLOAT=7; /* resting hover height above the ground line (px) */
const EGG_GRAVITY=0.55,EGG_JUMP_V=-10.6;
const EGG_OBST_H_MIN=42,EGG_OBST_H_MAX=74,EGG_OBST_W_MIN=12,EGG_OBST_W_MAX=92;
const EGG_FALLBACK_SHAPE={env:[[0,0],[1,0],[1,0.58],[0.5,1],[0,0.58]],aspect:0.78,groups:{
  wall:{color:'#9A9A9A',lines:[[[0,0],[1,0],[1,0.58],[0,0.58],[0,0]]]},
  roof:{color:'#9A9A9A',lines:[[[0,0.58],[0.5,1],[1,0.58]]]},
  opening:{color:'#9A9A9A',lines:[[[0.3,0.15],[0.42,0.15],[0.42,0.35],[0.3,0.35],[0.3,0.15]],[[0.58,0.15],[0.7,0.15],[0.7,0.35],[0.58,0.35],[0.58,0.15]]]}
}};

/* ── Character sprites for _climate_runner ──────────────────────────────────
   Two options: original UFO saucer ('ufo') and vernacularFutures logo ('logo').
   Selected via the character-select screen shown when the game opens.        */
let eggCharacter='logo';   /* 'ufo' | 'logo' persists across runs */
let eggSelecting=true;     /* true = show char-select, false = game */
/* UFO sprite (original saucer) */
let eggUfoImg=null,eggUfoReady=false;
/* Logo sprite (vernacularFutures figure) */
let eggLogoImg=null,eggLogoReady=false;
let eggSpriteTheme=null;
function eggBuildSprites(){
  const dark=document.documentElement.getAttribute('data-theme')==='dark';
  const theme=dark?'dark':'light';
  if(eggSpriteTheme===theme)return;
  eggSpriteTheme=theme;
  const inkCol=(cssVar('--line-strong')||'#2a2825').trim();
  const bgCol=(cssVar('--paper-dim')||'#f0ede8').trim();
  /* --- UFO saucer (original) --- */
  const ufoSvg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 377.96 116.65"><g stroke="none"><path fill="${bgCol}" d="M364.94,71.94c-8.45-3.6-22.24-7.27-44.57-10.62-35.13-5.26-81.79-8.17-131.39-8.17s-96.26,2.91-131.39,8.17c-22.35,3.35-36.14,7.02-44.59,10.63C1.92,76.66,0,81.26,0,84.9c0,6.41,5.97,15.83,57.59,23.57,35.13,5.27,81.79,8.18,131.39,8.18s96.26-2.91,131.39-8.18c51.62-7.74,57.59-17.16,57.59-23.57,0-3.64-1.92-8.24-13.02-12.96ZM8,84.9c0-.08,2.19-8.38,50.77-15.66,34.75-5.22,80.99-8.09,130.21-8.09s95.46,2.87,130.2,8.09c48.59,7.28,50.78,15.58,50.78,15.66s-2.19,8.38-50.78,15.66c-34.74,5.22-80.98,8.09-130.2,8.09s-95.46-2.87-130.21-8.09c-48.58-7.28-50.77-15.58-50.77-15.66Z"/><path fill="${bgCol}" d="M234.1,89.18c-10.12-2.65-28.89-4.29-48.99-4.29s-38.88,1.64-48.99,4.3c-4.42,1.16-9.5,3.02-9.5,7.02,0,.86.26,1.71.76,2.47,5.63,8.61,52.42,8.85,57.73,8.85s52.1-.24,57.73-8.85c.5-.76.76-1.61.76-2.47,0-4-5.07-5.86-9.5-7.03ZM236.36,96.23c-5.18,2.23-22.2,5.3-51.25,5.3-26.94,0-45.82-2.89-51.3-5.28.81-.34,2.02-.78,3.84-1.26,9.64-2.53,27.83-4.1,47.46-4.1s37.81,1.57,47.46,4.1c1.78.47,2.99.9,3.79,1.24Z"/><path fill="${inkCol}" stroke="${inkCol}" stroke-width="2" stroke-miterlimit="10" d="M364.94,71.94c-8.45-3.6-22.24-7.27-44.57-10.62-35.13-5.26-81.79-8.17-131.39-8.17s-96.26,2.91-131.39,8.17c-22.35,3.35-36.14,7.02-44.59,10.63,16.58-11.6,54.85-20.99,103.96-25.7C122.82,20.53,151.13,1,185.19,1s61.87,19.17,68.07,44.55c52.78,4.44,94.22,14.18,111.68,26.39Z"/><path fill="${inkCol}" d="M319.18,69.24c-34.74-5.22-80.98-8.09-130.2-8.09s-95.46,2.87-130.21,8.09c-48.58,7.28-50.77,15.58-50.77,15.66s2.19,8.38,50.77,15.66c34.75,5.22,80.99,8.09,130.21,8.09s95.46-2.87,130.2-8.09c48.59-7.28,50.78-15.58,50.78-15.66s-2.19-8.38-50.78-15.66ZM242.84,98.68c-5.63,8.61-52.41,8.85-57.73,8.85s-52.1-.24-57.73-8.85c-.5-.76-.76-1.61-.76-2.47,0-4,5.08-5.86,9.5-7.02,10.11-2.66,28.88-4.3,48.99-4.3s38.87,1.64,48.99,4.29c4.43,1.17,9.5,3.03,9.5,7.03,0,.86-.26,1.71-.76,2.47Z"/><path fill="${inkCol}" d="M236.36,96.23c-5.18,2.23-22.2,5.3-51.25,5.3-26.94,0-45.82-2.89-51.3-5.28.81-.34,2.02-.78,3.84-1.26,9.64-2.53,27.83-4.1,47.46-4.1s37.81,1.57,47.46,4.1c1.78.47,2.99.9,3.79,1.24Z"/></g></svg>`;
  const ufoI=new Image();
  ufoI.onload=()=>{eggUfoReady=true;};
  ufoI.src='data:image/svg+xml;utf8,'+encodeURIComponent(ufoSvg);
  eggUfoImg=ufoI;
  /* --- vernacularFutures logo figure --- */
  const logoSvg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="678 415 100 100">
  <path fill="${inkCol}" d="M708.39,493.34c-6.09,0-11.16,4.38-12.22,10.16-.22,1.18.71,2.26,1.91,2.26h20.61c1.2,0,2.12-1.08,1.91-2.26-1.06-5.78-6.13-10.16-12.22-10.16Z"/>
  <path fill="${inkCol}" d="M744.46,493.34c-6.09,0-11.16,4.38-12.22,10.16-.22,1.18.71,2.26,1.91,2.26h20.61c1.2,0,2.12-1.08,1.91-2.26-1.06-5.78-6.13-10.16-12.22-10.16Z"/>
  <path fill="${inkCol}" d="M763.9,459.32c-1.72-5.84-7.36-9.46-13.21-8.84-1.19.13-1.96,1.32-1.62,2.47l5.84,19.77c.34,1.15,1.64,1.73,2.7,1.19,5.25-2.66,8.01-8.76,6.29-14.6Z"/>
  <path fill="${inkCol}" d="M688.95,459.32c1.72-5.84,7.36-9.46,13.21-8.84,1.19.13,1.96,1.32,1.62,2.47l-5.84,19.77c-.34,1.15-1.64,1.73-2.7,1.19-5.25-2.66-8.01-8.76-6.29-14.6Z"/>
  <path fill="${inkCol}" d="M749.01,470.19l-8.07-36.61h-.02c-1.21-7.07-7.35-12.45-14.77-12.45s-13.55,5.38-14.77,12.45h-.01l-7.74,37.52c-.03.13-.05.27-.08.4l-.03.14h0c-.15.87-.23,1.75-.23,2.65,0,10.57,10.35,19.15,23.12,19.15s23.12-8.57,23.12-19.15c0-1.41-.19-2.78-.54-4.1Z"/>
  <circle fill="${bgCol}" stroke="${inkCol}" stroke-width="2" cx="726.43" cy="435.84" r="10.5"/>
</svg>`;
  const logoI=new Image();
  logoI.onload=()=>{eggLogoReady=true;};
  logoI.src='data:image/svg+xml;utf8,'+encodeURIComponent(logoSvg);
  eggLogoImg=logoI;
}
/* alias so existing callers still work */

/* ───────────────────────── v507 rework ─────────────────────────
   Two games, picked on the character-select screen:
   • _little guy  > runner: jump (space/↑) over case-study elevations, duck (↓) under UFOs that appear later.
   • _UFO         > flappy: flap (space/↑/click) between elevations hanging upside down from the top;
                    the ground kills. Little guys run along the ground; press Q when right above one to
                    beam him up. Rescued guys sit stacked on the UFO (and make it taller).
   Obstacles are traced live from the elevation PNGs in data/plans/<case>_elevationNN.png (filled silhouette).
   If an image can't be read (missing file or no CORS on R2), the built-in DXF outlines (EGG_SHAPES) are used. */

let eggOpen=false,eggStarted=false,eggGameOver=false,eggRaf=0,eggLastTs=0;
let eggPlayerY=0,eggPlayerVY=0;
let eggObstacles=[],eggFramesSinceSpawn=0,eggNextSpawnFrames=70;
let eggSpeed=4.6,eggDistance=0,eggScore=0,eggHigh=0;
let duckKey=false;
/* flappy state */
const F_X=120,F_W=40,F_H=13,F_GRAV=0.34,F_FLAP=-5.6;
let fY=80,fVY=0,fGuys=[],fStack=0,fBeam=null,fGuyTimer=0;
const isFlappy=()=>eggCharacter==='ufo';
const hiKey=()=>isFlappy()?'atlasEggHighFlappy':'atlasEggHigh';
function getHigh(){try{return +(localStorage.getItem(hiKey())||0);}catch(e){return 0;}}
function setHigh(v){try{localStorage.setItem(hiKey(),String(v));}catch(e){}}

/* ---------- elevation pool: traced from PNGs, DXF outlines as fallback ---------- */
const N_PROF=64;
const ELEV={list:[],tried:new Set(),cors:true,busy:false};
let fallbackPool=null;
function profileFromEnv(env){
  const p=[];
  for(let i=0;i<N_PROF;i++){
    const nx=i/(N_PROF-1);let maxY=0;
    for(let e=0;e<env.length;e++){
      const a=env[e],b=env[(e+1)%env.length],lo=Math.min(a[0],b[0]),hi=Math.max(a[0],b[0]);
      if(nx>=lo&&nx<=hi&&hi>lo){const t=(nx-a[0])/(b[0]-a[0]);maxY=Math.max(maxY,a[1]+t*(b[1]-a[1]));}
    }
    p.push(maxY);
  }
  return p;
}
function getFallback(){
  if(fallbackPool)return fallbackPool;
  const S=(typeof EGG_SHAPES==='object'&&EGG_SHAPES)?EGG_SHAPES:{};
  fallbackPool=Object.keys(S).map(id=>({id,prof:profileFromEnv(S[id].env),ar:1/(S[id].aspect||0.78),groups:S[id].groups}));   /* EGG_SHAPES aspect = h/w */
  if(!fallbackPool.length)fallbackPool=[{id:'CS_?',prof:profileFromEnv(EGG_FALLBACK_SHAPE.env),ar:1/0.78}];
  return fallbackPool;
}
function pool(){return ELEV.list.length>=6?ELEV.list:ELEV.list.concat(getFallback());}
function tryImg(url){return new Promise(res=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>res(im);im.onerror=()=>res(null);im.src=url;});}
function traceElevation(im,id){
  /* elevation PNGs = thin coloured lines on a transparent background. Read them at (near) full
     resolution so 1-2 px lines are not lost, and take the top-most ink pixel per column. */
  const sc=Math.min(1,1600/im.naturalWidth),W=Math.max(8,Math.round(im.naturalWidth*sc)),H=Math.max(8,Math.round(im.naturalHeight*sc));
  const c=document.createElement('canvas');c.width=W;c.height=H;
  const x=c.getContext('2d');x.drawImage(im,0,0,W,H);
  let d;try{d=x.getImageData(0,0,W,H).data;}catch(e){ELEV.cors=false;return null;}
  const ink=k=>d[k+3]>60&&(d[k]+d[k+1]+d[k+2])<720;   /* opaque and not white */
  const top=new Int32Array(W).fill(-1);let bottom=-1;
  for(let col=0;col<W;col++){
    for(let row=0;row<H;row++){if(ink((row*W+col)*4)){top[col]=row;break;}}
  }
  for(let row=H-1;row>=0&&bottom<0;row--){for(let col=0;col<W;col+=2){if(ink((row*W+col)*4)){bottom=row;break;}}}
  if(bottom<0)return null;
  const hts=Array.from(top,t=>t<0?0:Math.max(0,bottom-t));
  const maxH=Math.max(...hts);if(maxH<20)return null;
  /* trim the ground line (and a sloping terrain line) that runs past the building */
  let l=0,r=W-1;const thr=maxH*0.12;
  while(l<r&&hts[l]<thr)l++;while(r>l&&hts[r]<thr)r--;
  if(r-l<10)return null;
  /* resample with max-pooling so thin vertical walls survive */
  const prof=[],span=(r-l+1)/N_PROF;
  for(let i=0;i<N_PROF;i++){
    const a=Math.floor(l+i*span),b=Math.max(a+1,Math.floor(l+(i+1)*span));let m=0;
    for(let k=a;k<b&&k<=r;k++)if(hts[k]>m)m=hts[k];
    prof.push(m/maxH);
  }
  /* v507b: keep the original coloured line drawing for display. Crop to the building and shrink to
     ~90 px height with max-alpha pooling, so 1-2 px lines stay crisp instead of fading out. */
  let t0=bottom;for(let k=l;k<=r;k++)if(top[k]>=0&&top[k]<t0)t0=top[k];
  const pl=Math.max(0,l-3),pr=Math.min(W-1,r+3);t0=Math.max(0,t0-3);
  const sh=bottom-t0+1,sw=pr-pl+1,TH=90,f=Math.max(1,sh/TH),TW=Math.max(4,Math.round(sw/f)),th=Math.max(4,Math.round(sh/f));
  const oc=document.createElement('canvas');oc.width=TW;oc.height=th;
  const ox=oc.getContext('2d'),od=ox.createImageData(TW,th);
  for(let ty=0;ty<th;ty++){
    const y0=t0+Math.floor(ty*f),y1=ty===th-1?bottom+1:Math.min(bottom+1,t0+Math.floor((ty+1)*f));
    for(let tx=0;tx<TW;tx++){
      const x0=pl+Math.floor(tx*f),x1=tx===TW-1?pr+1:Math.min(pr+1,pl+Math.floor((tx+1)*f));
      let best=-1,ba=0;
      for(let yy=y0;yy<Math.max(y1,y0+1);yy++)for(let xx=x0;xx<Math.max(x1,x0+1);xx++){const k=(yy*W+xx)*4;if(d[k+3]>ba){ba=d[k+3];best=k;}}
      if(best>=0&&ba>40){const o=(ty*TW+tx)*4;od.data[o]=d[best];od.data[o+1]=d[best+1];od.data[o+2]=d[best+2];od.data[o+3]=255;}
    }
  }
  /* thicken by one pixel so the 1px lines read at game scale */
  const src=new Uint8ClampedArray(od.data);
  for(let ty=0;ty<th;ty++)for(let tx=0;tx<TW;tx++){
    const o=(ty*TW+tx)*4;if(src[o+3])continue;
    for(const [dx,dy] of [[-1,0],[0,-1],[1,0],[0,1]]){const nx=tx+dx,ny=ty+dy;if(nx<0||ny<0||nx>=TW||ny>=th)continue;const n=(ny*TW+nx)*4;
      if(src[n+3]){od.data[o]=src[n];od.data[o+1]=src[n+1];od.data[o+2]=src[n+2];od.data[o+3]=255;break;}}
  }
  ox.putImageData(od,0,0);
  return {id,prof,ar:sw/sh,img:oc,real:true};   /* ar = width / height */
}
/* v507c: the plans folder contains generic placeholder elevations (the baseline box) for cases
   without a drawing. The same drawing under two or more different case ids = placeholder: drop it. */
const ELEV_SIG=new Map(),ELEV_BAD=new Set();
function elevSig(t){return Math.round(t.ar*10)+':'+t.prof.map(v=>Math.round(v*20)).join('');}
function addElev(t){
  const sg=elevSig(t);t.sig=sg;
  if(ELEV_BAD.has(sg))return;
  const ids=ELEV_SIG.get(sg)||new Set();ids.add(t.id);ELEV_SIG.set(sg,ids);
  if(ids.size>=2){ELEV_BAD.add(sg);ELEV.list=ELEV.list.filter(e=>e.sig!==sg);return;}
  ELEV.list.push(t);
}
async function loadCase(c){
  const base=typeof casePhotoBasename==='function'?casePhotoBasename(c.id):c.id;
  const exts=(typeof PHOTO_EXTS!=='undefined'&&PHOTO_EXTS)||['png','jpg'];
  let misses=0;
  for(let n=1;n<=6&&misses<2;n++){
    const num=String(n).padStart(2,'0');let im=null;
    for(const ext of exts){im=await tryImg(`${DATA_BASE}/plans/${base}_elevation${num}.${ext}`);if(im)break;}
    if(!im){misses++;continue;}
    misses=0;
    const t=traceElevation(im,c.id);
    if(!ELEV.cors)return;
    if(t)addElev(t);
  }
}
async function loadSome(n){
  if(ELEV.busy||!ELEV.cors||typeof CASES==='undefined'||typeof DATA_BASE==='undefined')return;
  ELEV.busy=true;
  try{
    const left=CASES.filter(c=>c&&c.id&&!ELEV.tried.has(c.id));
    for(let i=left.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[left[i],left[j]]=[left[j],left[i]];}
    for(const c of left.slice(0,n)){ELEV.tried.add(c.id);await loadCase(c);if(!ELEV.cors||!eggOpen)break;}
  }finally{ELEV.busy=false;}
}
function profAt(o,px){
  const nx=(px-o.x)/o.w;if(nx<0||nx>1)return 0;
  const a=nx*(N_PROF-1),i0=Math.floor(a),i1=Math.min(N_PROF-1,i0+1),t=a-i0;
  return o.prof[i0]*(1-t)+o.prof[i1]*t;
}

/* ---------- common ---------- */
function eggUpdateScoreLine(){
  const el=document.getElementById('eggScoreLine');
  const bestYr=eggStartYear+eggHigh/EGG_SCORE_PER_YEAR;
  const bestAnom=eggAnomalyForYear(bestYr).toFixed(3);
  if(el)el.textContent=`${eggScoreDisplay()}  best ${Math.floor(bestYr)} / +${bestAnom}°C`+(isFlappy()?`  rescued ${fStack}`:'');
}
function eggReset(){
  eggPlayerY=0;eggPlayerVY=0;duckKey=false;
  eggObstacles=[];eggFramesSinceSpawn=0;eggNextSpawnFrames=isFlappy()?40:70;
  eggSpeed=isFlappy()?3.4:4.6;eggDistance=0;eggScore=0;
  fY=EGG_GROUND_Y*0.45;fVY=0;fGuys=[];fStack=0;fBeam=null;fGuyTimer=200;
  eggShownMilestones=new Set();eggMilestoneQueue=[];eggActiveMilestone=null;
  eggStarted=false;eggGameOver=false;
  eggHigh=getHigh();
  eggUpdateScoreLine();
}
function openGame(){
  if(eggOpen)return;
  eggOpen=true;eggSelecting=true;setDims();
  eggSpriteTheme=null;eggBuildSprites();
  eggSetStartYearFromScenario();
  eggReset();
  document.getElementById('eggOverlay').style.display='flex';
  eggLastTs=0;eggRaf=requestAnimationFrame(eggTick);
  loadSome(12).then(()=>loadSome(30));
}
function closeGame(){
  eggOpen=false;
  document.getElementById('eggOverlay').style.display='none';
  if(eggRaf)cancelAnimationFrame(eggRaf);
}
/* v507c: flappy gets a taller window */
function setDims(){
  const f=!eggSelecting&&isFlappy();EGG_H=f?330:200;EGG_GROUND_Y=f?290:160;
  const c=document.getElementById('eggCanvas');if(c&&c.height!==EGG_H)c.height=EGG_H;
}
function startGame(){eggSelecting=false;setDims();eggReset();eggStarted=true;}
function action(){
  if(!eggOpen)return;
  if(eggSelecting){startGame();return;}
  if(eggGameOver){eggReset();eggStarted=true;return;}
  if(isFlappy()){fVY=F_FLAP;return;}
  if(eggPlayerY>=0&&!duckKey)eggPlayerVY=EGG_JUMP_V;
}
function beamUp(){
  if(!isFlappy()||!eggStarted||eggGameOver||fBeam)return;
  const g=fGuys.find(g=>Math.abs(g.x-F_X)<20);
  if(g)fBeam={g,t:0,y0:EGG_GROUND_Y};
}
let lastPick=[];
function pickElev(){
  const P=pool();let pk=null;
  for(let i=0;i<6;i++){pk=P[Math.floor(Math.random()*P.length)];if(!lastPick.includes(pk.id))break;}
  lastPick.push(pk.id);if(lastPick.length>Math.min(4,P.length-1))lastPick.shift();
  return pk;
}
/* keep the drawing's proportions: scale height, derive width, cap width */
function sizeFor(pk,h,wMax){const ar=pk.ar||1.28;let w=h*ar;if(w>wMax){w=wMax;h=w/ar;}return {w:Math.max(10,w),h};}
function obst(kind,pk,w,h){return {kind,x:EGG_W+10,w,h,prof:pk.prof,img:pk.img,groups:pk.groups,id:pk.id};}
function spawnGround(){
  const pk=pickElev();
  const z=sizeFor(pk,EGG_OBST_H_MIN+Math.random()*(EGG_OBST_H_MAX-EGG_OBST_H_MIN),EGG_OBST_W_MAX+20);
  eggObstacles.push(obst('elev',pk,z.w,z.h));
}
function spawnUfo(){eggObstacles.push({kind:'ufo',x:EGG_W+10,w:46,h:14,y:EGG_GROUND_Y-EGG_FLOAT-27-14});}
/* flappy: a pair like the pipes - one building hanging from the sky (mirrored), one standing on the
   ground, with a gap between them. Sometimes only one of the two. */
function spawnHanging(){
  const G=EGG_GROUND_Y,gap=Math.max(92,124-eggDistance*0.0015);
  const gc=gap/2+34+Math.random()*(G-gap-68);   /* gap centre */
  const topH=gc-gap/2,botH=G-(gc+gap/2);
  const r=Math.random(),both=r<0.7,onlyTop=!both&&r<0.85;
  const x0=EGG_W+10;
  if((both||onlyTop)&&topH>=22){const pk=pickElev(),z=sizeFor(pk,topH,150),o=obst('hang',pk,z.w,z.h);eggObstacles.push(o);}
  if((both||!onlyTop)&&botH>=22){const pk=pickElev(),z=sizeFor(pk,botH,150),o=obst('elev',pk,z.w,z.h);o.x=x0+(Math.random()*30-15);eggObstacles.push(o);}
}

/* ---------- tick ---------- */
function eggTick(ts){
  if(!eggLastTs)eggLastTs=ts;
  const dt=Math.min(2.5,(ts-eggLastTs)/16.67);eggLastTs=ts;
  if(!eggSelecting&&eggStarted&&!eggGameOver){
    if(isFlappy())tickFlappy(dt);else tickRunner(dt);
    eggScore=eggDistance/8;
    if(eggScore>eggHigh){eggHigh=eggScore;setHigh(eggHigh);}
    eggCheckMilestones();eggUpdateScoreLine();
  }
  eggDraw();
  if(eggOpen)eggRaf=requestAnimationFrame(eggTick);
}
function runnerBox(){
  const ducking=duckKey&&eggPlayerY>=0;
  const bottom=EGG_GROUND_Y-EGG_FLOAT+eggPlayerY,hgt=ducking?20:36;
  return {l:EGG_PLAYER_X-9,r:EGG_PLAYER_X+9,t:bottom-hgt,b:bottom,ducking};
}
function tickRunner(dt){
  if(duckKey&&eggPlayerY<0)eggPlayerVY+=0.9*dt;   /* fast fall */
  eggPlayerVY+=EGG_GRAVITY*dt;eggPlayerY+=eggPlayerVY*dt;
  if(eggPlayerY>=0){eggPlayerY=0;eggPlayerVY=0;}
  eggSpeed=Math.min(11,4.6+eggDistance*0.0009);eggDistance+=eggSpeed*dt;
  runPh+=0.075*eggSpeed*dt;
  eggFramesSinceSpawn+=dt;
  if(eggFramesSinceSpawn>=eggNextSpawnFrames){
    if(eggDistance>2600&&Math.random()<0.3)spawnUfo();else spawnGround();
    eggFramesSinceSpawn=0;
    const minGap=58,maxGap=Math.max(minGap,130-eggDistance*0.01);
    eggNextSpawnFrames=minGap+Math.random()*(maxGap-minGap);
  }
  const P=runnerBox();
  for(let i=eggObstacles.length-1;i>=0;i--){
    const o=eggObstacles[i];o.x-=eggSpeed*dt*(o.kind==='ufo'?1.15:1);
    if(o.x+o.w<-20){eggObstacles.splice(i,1);continue;}
    if(o.kind==='ufo'){
      if(P.r>o.x+4&&P.l<o.x+o.w-4&&P.t<o.y+o.h-2&&P.b>o.y+2)eggGameOver=true;
    }else{
      for(const cx of [P.l+2,(P.l+P.r)/2,P.r-2]){
        if(P.b>EGG_GROUND_Y-profAt(o,cx)*o.h+1){eggGameOver=true;break;}
      }
    }
  }
}
function tickFlappy(dt){
  fVY=Math.min(9,fVY+F_GRAV*dt);fY+=fVY*dt;
  if(fY<F_H/2+2){fY=F_H/2+2;fVY=0;}
  if(fY+F_H/2>=EGG_GROUND_Y)eggGameOver=true;
  eggSpeed=Math.min(7.5,3.4+eggDistance*0.0005);eggDistance+=eggSpeed*dt;
  eggFramesSinceSpawn+=dt;
  if(eggFramesSinceSpawn>=eggNextSpawnFrames){
    spawnHanging();eggFramesSinceSpawn=0;
    eggNextSpawnFrames=Math.max(48,(118-eggDistance*0.004))*(0.8+Math.random()*0.4);
  }
  /* running guys */
  fGuyTimer-=dt;
  if(fGuyTimer<=0&&fGuys.length<2){fGuys.push({x:EGG_W+10,ph:0});fGuyTimer=260+Math.random()*260;}
  for(let i=fGuys.length-1;i>=0;i--){
    const g=fGuys[i];if(fBeam&&fBeam.g===g)continue;
    g.x-=eggSpeed*0.72*dt;g.ph+=0.35*dt;
    if(g.x<-20)fGuys.splice(i,1);
  }
  if(fBeam){
    fBeam.t+=dt;const k=Math.min(1,fBeam.t/26);
    fBeam.g.x+= (F_X-fBeam.g.x)*0.25;fBeam.g.lift=k;
    if(k>=1){fStack++;fGuys=fGuys.filter(g=>g!==fBeam.g);fBeam=null;}
  }
  /* collisions: UFO box plus the stack of rescued guys on top */
  const top=fY-F_H/2-Math.min(fStack,8)*8,l=F_X-F_W/2+4,r=F_X+F_W/2-4;
  for(let i=eggObstacles.length-1;i>=0;i--){
    const o=eggObstacles[i];o.x-=eggSpeed*dt;
    if(o.x+o.w<-20){eggObstacles.splice(i,1);continue;}
    const bot=fY+F_H/2;
    for(const cx of [l,F_X,r]){
      if(o.kind==='hang'?top<profAt(o,cx)*o.h-1:bot>EGG_GROUND_Y-profAt(o,cx)*o.h+1){eggGameOver=true;break;}
    }
  }
}

/* ---------- drawing ---------- */
/* v507b: obstacles show the original coloured elevation drawing (the silhouette is only used for collisions).
   Hanging ones (flappy) are mirrored vertically. Fallback outlines draw their DXF line groups. */
function drawElev(ctx,o,col,hang){
  ctx.save();
  if(hang){ctx.translate(0,o.h);ctx.scale(1,-1);}
  const base=hang?0:EGG_GROUND_Y;   /* in the flipped frame the 'ground' sits at y=0 > draw building from 0 down to -h... */
  const y0=hang?0:EGG_GROUND_Y-o.h;
  if(o.img){
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(o.img,o.x,hang?0:y0,o.w,o.h);
  }else if(o.groups){
    const toX=px=>o.x+px*o.w,toY=py=>hang?o.h-py*o.h:EGG_GROUND_Y-py*o.h;
    Object.keys(o.groups).forEach(cat=>{
      const g=o.groups[cat];ctx.strokeStyle=g.color||col;ctx.lineWidth=cat==='opening'?1.1:1.4;
      g.lines.forEach(line=>{if(line.length<2)return;ctx.beginPath();line.forEach((p,i)=>{const X=toX(p[0]),Y=toY(p[1]);i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);});ctx.stroke();});
    });
  }else{ctx.restore();drawSil(ctx,o,col,hang);return;}
  ctx.restore();
}
function drawSil(ctx,o,col,hang){
  ctx.fillStyle=col;ctx.beginPath();
  const base=hang?0:EGG_GROUND_Y;
  ctx.moveTo(o.x,base);
  for(let i=0;i<N_PROF;i++){
    const x=o.x+o.w*i/(N_PROF-1),hh=o.prof[i]*o.h;
    ctx.lineTo(x,hang?hh:base-hh);
  }
  ctx.lineTo(o.x+o.w,base);ctx.closePath();ctx.fill();
}
/* run cycle used by the runner player and the running guys in flappy: hop + slight sway */
let runPh=0;
function drawGuy(ctx,cx,bottom,s,squash,ph){
  if(!(eggLogoReady&&eggLogoImg))return;
  const w=s*(squash?1.15:1),h=s*(squash?0.55:1);
  if(ph==null||squash){ctx.drawImage(eggLogoImg,cx-w/2,bottom-h,w,h);return;}
  const hop=Math.abs(Math.sin(ph))*s*0.07,tilt=Math.sin(ph)*0.09;
  ctx.save();ctx.translate(cx,bottom-hop);ctx.rotate(tilt);ctx.drawImage(eggLogoImg,-w/2,-h,w,h);ctx.restore();
}
function drawUfo(ctx,cx,cy,w){
  if(eggUfoReady&&eggUfoImg){const h=w*(116.65/377.96);ctx.drawImage(eggUfoImg,cx-w/2,cy-h/2,w,h);}
  else{ctx.fillStyle=cssVar('--terracotta');ctx.beginPath();ctx.ellipse(cx,cy,w/2,w/7,0,0,Math.PI*2);ctx.fill();}
}
function eggDraw(){
  const canvas=document.getElementById('eggCanvas');if(!canvas)return;
  const ctx=canvas.getContext('2d');ctx.clearRect(0,0,EGG_W,EGG_H);
  const inkColor=cssVar('--ink'),inkFaint=cssVar('--ink-faint'),lineColor=cssVar('--line-strong'),
        purple=cssVar('--terracotta'),bg=cssVar('--paper-dim');
  if(eggSelecting){drawSelect(ctx,canvas,inkColor,inkFaint,lineColor,purple,bg);return;}
  ctx.strokeStyle=lineColor;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(0,EGG_GROUND_Y+0.5);ctx.lineTo(EGG_W,EGG_GROUND_Y+0.5);ctx.stroke();
  ctx.font='8.5px "IBM Plex Mono",monospace';ctx.textAlign='center';
  eggObstacles.forEach(o=>{
    if(o.kind==='ufo'){drawUfo(ctx,o.x+o.w/2,o.y+o.h/2,o.w);return;}
    const hang=o.kind==='hang';
    drawElev(ctx,o,lineColor,hang);
    ctx.fillStyle=inkFaint;
    ctx.fillText(o.id,o.x+o.w/2,hang?o.h+11:EGG_GROUND_Y-o.h-4);
  });
  if(isFlappy()){
    fGuys.forEach(g=>{
      const lift=g.lift||0,bottom=EGG_GROUND_Y-EGG_FLOAT/2-lift*(EGG_GROUND_Y-fY-F_H/2-4);
      drawGuy(ctx,g.x,bottom,18-lift*8,false,lift?null:g.ph);
    });
    if(fBeam){
      const g=fBeam.g;ctx.save();ctx.globalAlpha=0.28;ctx.fillStyle=purple;
      ctx.beginPath();ctx.moveTo(F_X-8,fY+3);ctx.lineTo(F_X+8,fY+3);ctx.lineTo(g.x+14,EGG_GROUND_Y);ctx.lineTo(g.x-14,EGG_GROUND_Y);ctx.closePath();ctx.fill();ctx.restore();
    }
    const n=Math.min(fStack,8);
    for(let i=0;i<n;i++)drawGuy(ctx,F_X,fY-F_H/2+1-i*8,11,false);
    if(fStack>8){ctx.fillStyle=inkFaint;ctx.textAlign='left';ctx.fillText('×'+fStack,F_X+10,fY-F_H/2-n*8);ctx.textAlign='center';}
    drawUfo(ctx,F_X,fY,F_W);
  }else{
    const P=runnerBox();
    if(eggCharacter==='logo'&&eggLogoReady&&eggLogoImg)drawGuy(ctx,EGG_PLAYER_X,P.b+4,EGG_PLAYER_R*5,P.ducking,(eggPlayerY>=0&&eggStarted&&!eggGameOver)?runPh:null);
    else{ctx.fillStyle=purple;ctx.beginPath();ctx.arc(EGG_PLAYER_X,P.b-9,EGG_PLAYER_R,0,Math.PI*2);ctx.fill();}
  }
  ctx.textAlign='center';
  if(!eggStarted){
    ctx.fillStyle=inkFaint;ctx.font='10px "IBM Plex Mono",monospace';
    ctx.fillText('press space to start',EGG_W/2,EGG_H/2);
  }
  if(eggGameOver){
    const yr=eggCurrentYear(),anom=eggAnomalyForYear(yr).toFixed(3);
    ctx.fillStyle=inkColor;ctx.font='600 14px "IBM Plex Mono",monospace';
    ctx.fillText('game over',EGG_W/2,EGG_H/2-16);
    ctx.fillStyle=inkFaint;ctx.font='11px "IBM Plex Mono",monospace';
    ctx.fillText(`reached ${Math.floor(yr)} / +${anom}°C above pre-industrial`+(isFlappy()?`, ${fStack} rescued`:''),EGG_W/2,EGG_H/2+4);
    ctx.font='10px "IBM Plex Mono",monospace';
    ctx.fillText('press space or click to retry',EGG_W/2,EGG_H/2+20);
  }
  eggDrawMilestone(ctx,performance.now());
}
function drawSelect(ctx,canvas,inkColor,inkFaint,lineColor,purple,bg){
  ctx.fillStyle=bg;ctx.fillRect(0,0,EGG_W,EGG_H);
  ctx.fillStyle=inkColor;ctx.font='600 11px "IBM Plex Mono",monospace';ctx.textAlign='center';
  ctx.fillText('>choose your character',EGG_W/2,26);
  const optW=150,optH=104,gap=40,startX=(EGG_W-(optW*2+gap))/2,optY=40;
  const opts=[{key:'logo',label:'_little guy',sub:'runner: ↑ jump  ↓ duck',x:startX},
              {key:'ufo',label:'_UFO',sub:'flappy: space flap  Q beam',x:startX+optW+gap}];
  opts.forEach(opt=>{
    const sel=eggCharacter===opt.key;
    ctx.strokeStyle=sel?purple:lineColor;ctx.lineWidth=sel?2:1;ctx.strokeRect(opt.x,optY,optW,optH);
    if(sel){ctx.save();ctx.globalAlpha=0.12;ctx.fillStyle=purple;ctx.fillRect(opt.x,optY,optW,optH);ctx.restore();}
    if(opt.key==='ufo'&&eggUfoReady&&eggUfoImg){const pw=80,ph=pw*(116.65/377.96);ctx.drawImage(eggUfoImg,opt.x+(optW-pw)/2,optY+30,pw,ph);}
    else if(opt.key==='logo'&&eggLogoReady&&eggLogoImg){ctx.drawImage(eggLogoImg,opt.x+(optW-52)/2,optY+8,52,52);}
    ctx.fillStyle=sel?purple:inkColor;ctx.font=(sel?'600':'400')+' 9.5px "IBM Plex Mono",monospace';
    ctx.fillText(opt.label,opt.x+optW/2,optY+optH-22);
    ctx.fillStyle=inkFaint;ctx.font='8.5px "IBM Plex Mono",monospace';
    ctx.fillText(opt.sub,opt.x+optW/2,optY+optH-9);
  });
  ctx.fillStyle=inkFaint;ctx.font='9px "IBM Plex Mono",monospace';
  ctx.fillText('click a character, or press space to start with the highlighted one',EGG_W/2,EGG_H-12);
  canvas._eggSelBoxes=opts.map(o=>({key:o.key,x:o.x,y:optY,w:optW,h:optH}));
}

/* ---------- input ---------- */
document.getElementById('eggCloseBtn').addEventListener('click',()=>closeGame());
document.getElementById('eggCanvas').addEventListener('pointerdown',e=>{
  e.preventDefault();
  if(eggSelecting){
    const canvas=e.currentTarget,rect=canvas.getBoundingClientRect();
    const cx=(e.clientX-rect.left)*(EGG_W/rect.width),cy=(e.clientY-rect.top)*(EGG_H/rect.height);
    for(const b of canvas._eggSelBoxes||[])if(cx>=b.x&&cx<=b.x+b.w&&cy>=b.y&&cy<=b.y+b.h){eggCharacter=b.key;break;}
    startGame();return;
  }
  action();
});
document.getElementById('eggCanvas').addEventListener('pointermove',e=>{
  if(!eggSelecting)return;
  const canvas=e.currentTarget,rect=canvas.getBoundingClientRect();
  const cx=(e.clientX-rect.left)*(EGG_W/rect.width),cy=(e.clientY-rect.top)*(EGG_H/rect.height);
  let over=false;
  for(const b of canvas._eggSelBoxes||[])if(cx>=b.x&&cx<=b.x+b.w&&cy>=b.y&&cy<=b.y+b.h){eggCharacter=b.key;over=true;break;}
  canvas.style.cursor=over?'pointer':'default';
});
document.addEventListener('keydown',e=>{
  if(!eggOpen)return;
  if(e.key==='Escape'){closeGame();return;}
  if(eggSelecting&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();eggCharacter=eggCharacter==='ufo'?'logo':'ufo';return;}
  if(e.code==='Space'||e.key===' '||e.key==='ArrowUp'){e.preventDefault();action();return;}
  if(e.key==='ArrowDown'){e.preventDefault();duckKey=true;return;}
  if(e.key==='q'||e.key==='Q'){e.preventDefault();beamUp();}
});
document.addEventListener('keyup',e=>{if(e.key==='ArrowDown')duckKey=false;});

window.CR={pool:()=>ELEV.list.map(e=>({id:e.id,ar:e.ar,prof:e.prof})),bad:()=>[...ELEV_BAD].length,open:openGame,close:closeGame,rebuildSprites:()=>{eggSpriteTheme=null;eggBuildSprites();},state:()=>({mode:isFlappy()?'flappy':'runner',elev:ELEV.list.length,cors:ELEV.cors,stack:fStack,obst:eggObstacles.length,over:eggGameOver,y:Math.round(fY),guys:fGuys.map(g=>Math.round(g.x))})};

})();
