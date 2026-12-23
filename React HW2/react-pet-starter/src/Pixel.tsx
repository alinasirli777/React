import { useId } from 'react';
import type { Action } from './pet.ts';

const cocoa = '#49322c';
const cream = '#fff8df';
const orange = '#ffab51';
const stripe = '#df692f';
const jade = '#0e786a';

function Spark({ x, y, size, color }: { x: number; y: number; size: number; color: string }) {
  return <path transform={`translate(${x} ${y}) scale(${size / 10})`} fill={color}
    d="M0-10Q1-1 8 0 1 1 0 10-1 1-8 0-1-1 0-10" />;
}

function Room({ night, id }: { night: boolean; id: string }) {
  return <>
    <defs>
      <clipPath id={id}>
        <path d="M-24 163V94a81 81 0 0 1 162 0v69Z" />
      </clipPath>
    </defs>
    <rect width="360" height="300" fill={night ? '#9aafcd' : '#ffe6b5'} />
    <path d="M0 0h248L24 203H0Z" fill={night ? '#a9bed4' : '#fff1c9'} />
    <path d="M-24 163V94a81 81 0 0 1 162 0v69Z" fill="none" stroke={night ? '#c6d3e6' : '#fff9e8'} strokeWidth="18"/>
    <g clipPath={`url(#${id})`}>
      <rect width="142" height="168" fill={night ? '#444e7e' : '#9adcd8'}/>
      {night ? <>
        <path d="M59 36a18 18 0 1 0 20 23Q53 64 59 36" fill="#fff2a6" />
        <Spark x={28} y={68} color="#fffadc" size={6} />
        <Spark x={87} y={31} color="#fffadc" size={4} />
        <Spark x={80} y={98} color="#fffadc" size={7} />
      </> : <>
        <circle cx="61" cy="54" r="20" fill="#ffe879"/>
        <path d="M0 51h7a12 12 0 0 1 21 9 10 10 0 0 1 12 8H0zm67 26a11 11 0 0 1 12-8 16 16 0 0 1 30 0l11 8z" fill="#fffdf1"/>
      </>}
      <path d="M0 139q29-49 68-24t72-19v74H0Z" fill={night ? '#546595' : '#80c7a3'}/>
      <path d="M0 144Q44 131 82 147l62-53v80H0Z" fill={night ? '#303961' : '#53a98a'}/>
      <path d="M0 88h140M51 9v155" fill="none" stroke={night ? '#ccd7e8' : '#fff9ec'} strokeWidth="6"/>
    </g>
    <path d="M0 169h149" stroke={night ? '#7e8eb3' : '#edbe80'} strokeWidth="10" strokeLinecap="round"/>
    <path d="M0 166h149" stroke={night ? '#d8e3f3' : '#fffbec'} strokeWidth="8" strokeLinecap="round"/>
    <path d="M0 203h360v97H0z" fill={night ? '#687da8' : '#eca872'}/>
    <path d="M0 198h360" stroke={night ? '#d2dcec' : '#fff1cf'} strokeWidth="12" />
    <path d="M0 219h360M0 254h360M0 291h360M81 219l-9 35M287 219l9 35M29 254l-27 37m334-37 24 31" stroke={night ? '#60739c' : '#db9764'} strokeWidth="2" />
    <ellipse cx="181" cy="263" rx="149" ry="32" fill={night ? '#52668e' : '#d98d59'}/>
    <ellipse cx="181" cy="258" rx="149" ry="32" fill={night ? '#b7b0db' : '#fff4cc'}/>
    <ellipse cx="181" cy="258" rx="137" ry="26" fill="none" stroke={night ? '#958dc7' : '#e9bf74'} strokeWidth="2.5" strokeDasharray="6 6" />
    <g transform="translate(321 167)" opacity={night ? .68 : 1}>
      <ellipse cy="56" rx="35" ry="5" fill={night ? '#53658b' : '#d68c53'} />
      <path d="M-4 8Q-47-4-48-43-10-43-4 8" fill="#5da686"/>
      <path d="M-4-12Q-31-75 10-89 32-44-4-12" fill="#248c78"/>
      <path d="M2 1Q9-57 54-57 52-8 2 1Z" fill="#51b295"/>
      <path d="M-4 0-35-32M-4 2 4-64M-2 5 35-42" stroke="#216d60" strokeWidth="3" strokeLinecap="round"/>
      <path d="M-29 5h58l-6 42q-1 7-9 7h-28q-8 0-9-7Z" fill="#cf764b"/>
      <path d="M-24 10H8L1 48h-14q-6 0-7-5Z" fill="#fda870"/>
      <path d="M-30 4h60" stroke="#f58756" strokeWidth="14" strokeLinecap="round"/>
      <path d="M-22 26l10 7 11-7 10 7 11-7" stroke="#ffe3af" strokeWidth="4" fill="none" />
    </g>
  </>;
}

function Eye({ x, asleep }: { x: number; asleep: boolean }) {
  return <g transform={`translate(${x} 136)`}>
    {asleep
      ? <path d="M-14 1Q0 15 14 1" fill="none" stroke={cocoa} strokeWidth="5" />
      : <g className="pixel-eye">
        <ellipse rx="13" ry="17" fill="#302022" />
        <path d="M-8 6q9 5 16-1Q3 21-6 12Z" fill="#99613a"/>
        <circle cx="-4" cy="-7" r="4.8" fill="white"/>
        <circle cx="5" cy="2" r="2.3" fill="white"/>
      </g>}
  </g>;
}

function Head({ action }: { action?: Action }) {
  return <g className="pixel-head">
    <path d="M96 109C90 88 85 40 98 34Q109 30 146 66Q182 54 216 65Q252 29 264 35C275 41 269 91 264 108Q275 125 272 142L280 140Q278 153 266 160L273 162C253 194 215 199 180 199S107 194 87 162L94 160Q82 153 80 140L88 142Q85 125 96 109Z"
      stroke={cocoa} strokeWidth="4.5" fill={orange} />
    <path d="M104 88Q96 51 104 49Q109 47 129 71Z M256 88Q264 51 256 49Q251 47 231 71Z" fill="#f47c69" stroke="#bd5432" strokeWidth="2.7" />
    <path d="M103 88l10-13 1 6 10-4-18 21m151-10-10-13-1 6-10-4 18 21" fill={cream} />
    <path d="M147 68q11 29 16 25t-2-29Zm24-5q9 59 18 0Zm29 1q-9 25-3 29t16-25Z" fill={stripe} />
    <path d="M97 111q29 9 28-1-1-6-22-9Zm-6 19q20 8 23 2t-22-11Zm172-19q-29 9-28-1 1-6 22-9Zm6 19q-20 8-23 2t22-11Z" fill={stripe} />
    <path d="M92 163Q104 147 128 152Q154 159 169 139Q180 124 191 139Q206 159 232 152Q256 147 268 163Q248 195 180 197Q112 195 92 163" fill={cream} />
    <path d="M126 103q5-7 13-7m82 0q8 0 13 7" fill="none" stroke="#864124" strokeWidth="3.7" />
    <ellipse cx="121" cy="155" rx="13" ry="6.5" fill="#ff927a" />
    <ellipse cx="239" cy="155" rx="13" ry="6.5" fill="#ff927a" />
    <g transform={action === 'play' ? 'translate(6 -4)' : undefined}>
      <Eye x={141} asleep={action === 'sleep'} />
      <Eye x={219} asleep={action === 'sleep'} />
    </g>
    <path d="M174 148q-3-6 6-5t6 5l-4 4q-2 2-4 0Z" fill="#b95640" stroke={cocoa} strokeWidth="2.6" />
    {action === 'play' && <path d="M168 161q11 32 24 0l-12-4Z" fill="#fd8c89" stroke={cocoa} strokeWidth="3" />}
    <path d="M180 152v5q-6 10-15 2m15-2q6 10 15 2" stroke={cocoa} strokeWidth="3.6" fill="none" />
    {action === 'feed' && <path className="pixel-tongue" d="M180 159q12-1 14-9 8-3 6 6-6 15-20 3Z" stroke={cocoa} strokeWidth="2.6" fill="#ff948c"/>}
    <path d="M111 145 75 138m35 19-30 8m169-20 36-7m-35 19 30 8" stroke={cocoa} strokeWidth="3" fill="none" />
  </g>;
}

function Treat() {
  return <g transform="translate(180 247)" stroke={cocoa} strokeWidth="3">
    <path fill="#b66b3e" d="M-42 0q0-15 11-11 6-16 21-9 11-12 20-1 8-6 17 7 11-4 15 14Z"/>
    <path d="M-27-9h4m14-4 4 4m10-2 3-3m9 6h6" stroke="#f2ae61" />
    <path d="M-45 0Q-42 23-30 25H30Q42 23 45 0Z" fill="#149785"/>
    <rect x="-48" y="-5" width="96" height="9" rx="4.5" fill="#7be1c6"/>
    <path d="M-13 14q11-10 20 0l6-5v10l-6-5q-9 10-20 0" stroke="none" fill={cream}/>
  </g>;
}

export function Pixel({ action, compact = false }: { action?: Action; compact?: boolean }) {
  const windowId = useId();
  const sleeping = action === 'sleep';
  const playing = action === 'play';
  const descriptions = { feed: 'Котёнок облизывается у миски', play: 'Котёнок ловит мяч', sleep: 'Котёнок спит' };
  return <svg className="pixel-art" data-action={action} viewBox={compact ? '40 10 280 280' : '0 0 360 300'}
    fill="none" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={action ? descriptions[action] : 'Рыжий котёнок с зелёной косынкой'}>
    {!compact && <Room night={sleeping} id={windowId} />}
    <ellipse cx="168" cy="255" rx="110" ry="14" fill="#713a20" opacity=".16" />
    <g className="pixel-body" strokeWidth="4">
      <g className="pixel-tail">
        <path d="M158 251Q56 262 57 208C55 186 84 183 86 204Q87 227 149 218Z" fill={orange} stroke={cocoa} />
        <path d="M61 222q14 0 24-11l5 5q-8 15-24 16Zm17 18q13-2 19-21l10 2q-3 18-13 25Z" fill={stripe} />
        <path d="M59 209q0-17 12-17 12-1 14 15l-9-1-4 7-6-4-6 6Z" fill={cream} />
      </g>
      <path d="M132 178Q94 244 123 254Q180 266 237 254Q266 244 228 178Z" fill={orange} stroke={cocoa}/>
      <path d="M119 214q12 6 15 2t-11-11Zm122 0q-12 6-15 2t11-11Z" fill={stripe}/>
      <path d="M166 196Q133 253 180 257Q227 253 194 196" fill={cream}/>
      <path d="M142 186Q105 189 101 215Q131 220 151 198" fill={jade} stroke={cocoa}/>
      <path d="M133 175Q180 193 227 175L231 195Q208 205 180 211Q152 205 129 195Z" fill="#12b6a0" stroke={cocoa}/>
      <path d="M143 195Q180 206 217 195" fill="none" stroke="#7ce8c6" strokeWidth="2" strokeDasharray="3 5" />
      <circle cx="180" cy="212" r="10" fill="#ffca4c" stroke={cocoa} strokeWidth="3" />
      <path d="M177 208h4" stroke={cream} strokeWidth="3" />
      <path d="M180 217v3" stroke={cocoa} />
      <path d="M136 218q-1 21 8 31h22l-3-21" fill={orange} stroke={cocoa} />
      <path d="M140 258q-7-4-4-12 2-8 15-8t17 8q6 13-7 13Z" fill={cream} stroke={cocoa}/>
      <path d="M145 258v-5m9 6v-6" stroke={cocoa} strokeWidth="2.5" />
      {playing ? <g className="pixel-paw">
        <path d="M202 230Q255 204 262 181C278 176 290 190 278 209Q252 241 224 249" fill={orange} stroke={cocoa}/>
        <path d="M254 202Q242 176 259 177Q265 166 274 175Q285 174 285 185Q296 197 278 208Q266 211 254 202Z" fill={cream} stroke={cocoa}/>
        <path d="M263 196q1-9 10-4t-4 8q-8 1-6-4" fill="#fe9276"/>
        <path d="M259 186h.1m9-5h.1m10 4h.1" stroke="#fe9276" strokeWidth="5" />
      </g> : <>
        <path d="M224 218q1 21-8 31h-22l3-21" fill={orange} stroke={cocoa} />
        <path d="M220 258q7-4 4-12-2-8-15-8t-17 8q-6 13 7 13Z" fill={cream} stroke={cocoa}/>
        <path d="M215 258v-5m-9 6v-6" stroke={cocoa} strokeWidth="2.5" />
      </>}
      <g transform={sleeping ? 'translate(0 10) rotate(-8 180 175)' : playing ? 'rotate(-5 180 175)' : undefined}>
        <Head action={action} />
      </g>
    </g>
    {action === 'feed' && <Treat />}
    {playing && <g transform="translate(44 17) scale(.875)"><g className="pixel-ball">
      <circle cx="285" cy="85" r="25" fill="#ffdc59" stroke={cocoa} strokeWidth="4"/>
      <path d="M262 80Q286 77 288 63L298 67Q296 88 263 91M279 108Q298 101 306 77Q316 100 290 108Z" fill="#ef6f55"/>
      <path d="M274 76q3-5 8-6" stroke="white" strokeWidth="4" />
    </g></g>}
    {sleeping ? <g className="pixel-snooze" stroke={compact ? '#6086ae' : '#fffde8'} strokeWidth="4.5">
      <path d="M264 63h10l-10 11h11m2-31h14l-14 14h15m-1-34h18l-18 19h20"/>
    </g> : <g className="pixel-sparkles">
      <Spark x={67} y={106} color={compact ? '#ffb135' : cream} size={14}/>
      <Spark x={78} y={86} color="#ffb135" size={6}/>
      <Spark x={292} y={playing ? 46 : 110} color="#ffa737" size={15}/>
      <Spark x={304} y={playing ? 30 : 91} color={compact ? '#ffce52' : '#fff'} size={7}/>
    </g>}
  </svg>;
}
