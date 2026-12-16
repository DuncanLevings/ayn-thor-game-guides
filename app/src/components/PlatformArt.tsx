// Original library illustrations on a shared 128 × 76 canvas.
import type { JSX } from 'preact';
import { isPlatform, type Platform } from '../lib/platforms';

const ink = '#171e31';
const silver = '#c6cfdf';
const slate = '#546481';
const blue = '#7d9eea';
const lavender = '#9b9bea';
const red = '#ff6e76';

function Screen({ x, y, width, height, tint = '#395d89' }: {
  x: number; y: number; width: number; height: number; tint?: string;
}) {
  return (
    <svg x={x} y={y} width={width} height={height} viewBox="0 0 100 100" preserveAspectRatio="none">
      <rect width="100" height="100" rx="5" fill={tint} />
      <path d="M5 0H69L22 100H5Q0 100 0 95V5Q0 0 5 0Z" fill="#fff" opacity=".14" />
      <path d="M6 92H94" stroke="#fff" stroke-width="2" opacity=".12" />
    </svg>
  );
}

function Dpad({ x, y, color = ink }: { x: number; y: number; color?: string }) {
  return <path transform={`translate(${x} ${y})`} d="M-2-6h4v4h4v4H2v4h-4V2h-4v-4h4Z" fill={color} />;
}

function Buttons({ x, y, color = ink }: { x: number; y: number; color?: string }) {
  return <path transform={`translate(${x} ${y})`} d="M0-5h.01M5 0h.01M0 5h.01M-5 0h.01" stroke={color} stroke-width="3.2" stroke-linecap="round" />;
}

const art: Record<Platform, JSX.Element> = {
  pc: <>
    <path d="M53 52h12l3 10h9v4H41v-4h9Z" fill={slate} />
    <rect x="20" y="11" width="78" height="44" rx="6" fill={silver} />
    <rect x="23" y="14" width="72" height="37" rx="3" fill={ink} />
    <Screen x={26} y={17} width={66} height={31} tint="#396d91" />
    <rect x="102" y="27" width="14" height="39" rx="3" fill={slate} />
    <path d="M106 33h6m-6 4h6" stroke={ink} stroke-width="2" stroke-linecap="round" />
    <circle cx="109" cy="59" r="2" fill="#89e2da" />
  </>,
  switch: <>
    <rect x="25" y="16" width="78" height="46" rx="4" fill={ink} stroke={slate} stroke-width="2" />
    <Screen x={32} y={21} width={64} height={36} />
    <path d="M20 15h10v48H20A11 11 0 0 1 9 52V26a11 11 0 0 1 11-11Z" fill="#40cee4" />
    <path d="M98 15h10a11 11 0 0 1 11 11v26a11 11 0 0 1-11 11H98Z" fill={red} />
    <circle cx="20" cy="30" r="5" fill={ink} />
    <circle cx="108" cy="46" r="5" fill={ink} />
    <Buttons x={20} y={46} />
    <Buttons x={108} y={30} />
    <path d="M23 21h4m74 0h4m-2-2v4" stroke={ink} stroke-width="1.5" />
  </>,
  'switch-2': <>
    <rect x="7" y="13" width="114" height="50" rx="16" fill="#414d67" />
    <path d="M25 14h78v48H25Z" fill={ink} stroke={slate} stroke-width="1.5" />
    <Screen x={29} y={18} width={70} height={40} tint="#465e8c" />
    <circle cx="17" cy="28" r="5" fill={ink} stroke="#76c9fa" stroke-width="1.6" />
    <circle cx="111" cy="44" r="5" fill={ink} stroke="#ff907c" stroke-width="1.6" />
    <Buttons x={17} y={44} color={silver} />
    <Buttons x={111} y={28} color={silver} />
    <rect x="108" y="53" width="5" height="4" rx="1" fill="#ff907c" />
  </>,
  '3ds': <>
    <rect x="28" y="5" width="72" height="34" rx="6" fill="#ba526e" />
    <rect x="34" y="8" width="60" height="28" rx="3" fill={ink} />
    <Screen x={40} y={12} width={48} height={20} tint="#6b5d9e" />
    <rect x="24" y="38" width="80" height="32" rx="6" fill="#e17a96" />
    <rect x="47" y="42" width="34" height="23" rx="3" fill={ink} />
    <Screen x={50} y={45} width={28} height={17} tint="#6b5d9e" />
    <circle cx="36" cy="47" r="4.5" fill={silver} />
    <Dpad x={36} y={59} />
    <Buttons x={92} y={51} />
  </>,
  nds: <>
    <rect x="26" y="5" width="76" height="33" rx="7" fill={silver} />
    <rect x="42" y="8" width="44" height="28" rx="3" fill={ink} />
    <Screen x={46} y={11} width={36} height={22} />
    <path d="M33 18h4m-4 4h4m54-4h4m-4 4h4" stroke={slate} stroke-width="1.6" stroke-linecap="round" />
    <rect x="22" y="36" width="84" height="34" rx="7" fill={silver} />
    <path d="M27 38h74" stroke={slate} stroke-width="3" stroke-linecap="round" />
    <rect x="42" y="41" width="44" height="26" rx="3" fill={ink} />
    <Screen x={46} y={44} width={36} height={20} />
    <Dpad x={34} y={54} />
    <Buttons x={94} y={54} />
  </>,
  gba: <>
    <path d="M20 24q17-8 44-8t44 8q8 5 7 17l-5 17q-2 6-14 6H32q-12 0-14-6l-5-17q-1-12 7-17Z" fill="#8e83de" />
    <path d="M21 25q43-18 86 0" fill="none" stroke="#b5aff5" stroke-width="2" stroke-linecap="round" />
    <rect x="39" y="20" width="50" height="38" rx="5" fill={ink} />
    <Screen x={44} y={24} width={40} height={28} tint="#585e9e" />
    <Dpad x={29} y={40} />
    <circle cx="97" cy="43" r="3.4" fill={ink} />
    <circle cx="105" cy="37" r="3.4" fill={ink} />
    <path d="M27 53h4m2 4h4m63-6v5m4-6v5" stroke={ink} stroke-width="1.6" stroke-linecap="round" />
  </>,
  gbc: <>
    <rect x="40" y="5" width="48" height="65" rx="8" fill="#bba1f0" />
    <rect x="44" y="9" width="40" height="31" rx="5" fill={ink} />
    <Screen x={50} y={13} width={28} height={22} tint="#638658" />
    <Dpad x={53} y={50} />
    <circle cx="72" cy="51" r="3.4" fill="#592861" />
    <circle cx="79" cy="47" r="3.4" fill="#592861" />
    <path d="m57 62 4-2m2 2 4-2m9 3 5-4m-2 6 5-4" stroke="#694e9c" stroke-width="1.7" stroke-linecap="round" />
  </>,
  psp: <>
    <rect x="12" y="16" width="104" height="47" rx="18" fill={slate} />
    <rect x="13" y="17" width="102" height="43" rx="17" fill={ink} />
    <Screen x={33} y={21} width={62} height={34} tint="#425e9a" />
    <Dpad x={24} y={34} color={silver} />
    <circle cx="24" cy="48" r="4" fill={slate} />
    <Buttons x={104} y={34} color={silver} />
    <path d="M37 59h5m5 0h5m29 0h5m5 0h5" stroke={silver} stroke-linecap="round" />
  </>,
  vita: <>
    <rect x="9" y="15" width="110" height="48" rx="23" fill="#6885b3" />
    <rect x="11" y="17" width="106" height="44" rx="22" fill="#253450" />
    <Screen x={33} y={20} width={62} height={38} tint="#386e89" />
    <Dpad x={23} y={32} color={silver} />
    <Buttons x={105} y={32} color={silver} />
    <circle cx="24" cy="48" r="5" fill={ink} stroke={slate} />
    <circle cx="104" cy="48" r="5" fill={ink} stroke={slate} />
  </>,
  ps1: <>
    <path d="M21 35q3-10 12-11h62q9 1 12 11l5 19q1 9-7 9H23q-8 0-7-9Z" fill={silver} />
    <path d="M17 53h94v7l-5 5H22l-5-5Z" fill="#8c9bb4" />
    <ellipse cx="64" cy="39" rx="23" ry="12" fill="#a2aec5" stroke="#73829f" stroke-width="1.4" />
    <ellipse cx="33" cy="46" rx="5" ry="3" fill={slate} />
    <ellipse cx="95" cy="46" rx="5" ry="3" fill={slate} />
    <path d="M41 58h14m18 0h14" stroke={ink} stroke-width="3" stroke-linecap="round" />
  </>,
  ps2: <>
    <path d="M37 16h43l11 7v38H37Z" fill="#6b82ac" />
    <path d="M28 20h50v42H28Z" fill="#313c59" />
    <path d="M28 58h65v8H28Z" fill="#495a7b" />
    <path d="M35 25v28m6-28v28m6-28v28m6-28v28m6-28v28" stroke={ink} stroke-width="2" />
    <path d="M75 25v27m8-24v24" stroke={ink} stroke-width="3" />
    <circle cx="72" cy="56" r="1.8" fill="#72e3ca" />
  </>,
  ps3: <>
    <path d="M18 43q4-19 20-24 25-8 54 1 12 4 18 22l-4 14H22Z" fill="#485773" />
    <path d="M26 33q12-15 38-15 22 0 36 11" fill="none" stroke="#7889a9" stroke-width="2" stroke-linecap="round" />
    <path d="M18 43h92l-4 14H22Z" fill="#7989a5" />
    <path d="M20 50h88l-4 11H24Z" fill="#303c56" />
    <path d="M49 47h41M32 56h4m4 0h4" stroke={ink} stroke-width="2" stroke-linecap="round" />
    <circle cx="99" cy="47" r="1.7" fill="#8de5c1" />
  </>,
  ps4: <>
    <path d="m30 22 67-6 17 14-13 13-83 2 1-13Z" fill="#566886" />
    <path d="m30 22 67-6 17 14-83 7-12-5Z" fill="#697e9f" />
    <path d="m19 32 12 5 83-7-5 13-87 8-8-6Z" fill="#354360" />
    <path d="m15 48 15-2 79-7-5 15-78 10-14-7Z" fill="#465671" />
    <path d="m14 45 12 5 83-8" fill="none" stroke={ink} stroke-width="2" />
    <path d="m71 19-10 16-4 12" fill="none" stroke="#89b5fa" stroke-width="1.6" stroke-linecap="round" />
    <path d="m69 43 21-2m-17 10 5-.5m5-.5 5-.5" fill="none" stroke={ink} stroke-width="2" stroke-linecap="round" />
  </>,
  xbox: <>
    <path d="m24 27 13-9h54l13 9 10 20-8 15H22l-8-15Z" fill="#65758f" />
    <path d="M36 20 64 31 92 20l12 7-24 12 28 9H20l28-9-24-12Z" fill="#34425d" />
    <path d="M14 47h100l-8 15H22Z" fill="#34425d" />
    <path d="M47 50h34m-47 5h.01m7 0h.01m46 0h.01m7 0h.01" stroke={ink} stroke-width="3" stroke-linecap="round" />
    <circle cx="64" cy="34" r="6" fill="#a3d67a" stroke="#273a3b" stroke-width="2" />
    <circle cx="64" cy="56" r="1.6" fill="#a3d67a" />
  </>,
  'xbox-360': <>
    <path d="m45 11 36-5 13 8q-4 23 0 47l-14 8-35-5q7-26 0-53Z" fill="#9caec7" />
    <path d="M45 11h35q-5 25 0 58l-35-5q7-26 0-53Z" fill="#dce3ee" />
    <path d="m47 12 33 1m-33 49 31 5" stroke="#a9b7cc" stroke-width="2" stroke-linecap="round" />
    <rect x="55" y="17" width="10" height="21" rx="2" fill="#8b9bb4" />
    <path d="M60 20v14m10-16v5m-9 34v5" stroke="#52627f" stroke-width="1.5" stroke-linecap="round" />
    <circle cx="62" cy="47" r="5" fill="#becbdc" stroke="#72ad51" stroke-width="2" />
    <path d="M87 27v22" stroke="#7385a3" stroke-width="2" stroke-linecap="round" />
  </>,
  gc: <>
    <path d="M52 20v-7q0-4 5-4h28q5 0 5 4v9" fill="none" stroke={lavender} stroke-width="4" />
    <path d="m31 27 17-11h39l16 11v29L86 69H31Z" fill="#6559a3" />
    <path d="M31 27h55v42H31Z" fill="#9684db" />
    <path d="m31 27 17-11h39l16 11H86Z" fill="#b6a9f0" />
    <ellipse cx="67" cy="22" rx="15" ry="3.5" fill="#6559a3" />
    <rect x="37" y="34" width="43" height="24" rx="5" fill={silver} />
    <path d="M43 46h.01m10 0h.01m11 0h.01m10 0h.01" stroke={ink} stroke-width="5" stroke-linecap="round" />
  </>,
  wii: <>
    <path d="m23 61 65-10 12 11-65 6Z" fill={slate} />
    <path d="m31 21 45-12 13 7v40l-45 8-13-6Z" fill={silver} />
    <path d="m76 9 13 7v40l-13 4Z" fill="#9faec8" />
    <path d="M81 19v29" stroke="#315887" stroke-width="2" stroke-linecap="round" />
    <path d="M81 23v23" stroke="#61d9fb" stroke-width="1.2" stroke-linecap="round" />
    <rect x="99" y="19" width="12" height="40" rx="4" fill="#d6ddeb" />
    <path d="M105 27v6m-3-3h6m-3 9h.01m0 7h.01" stroke={slate} stroke-width="1.5" stroke-linecap="round" />
  </>,
  wiiu: <>
    <path d="M48 22h49l10 7v23H48Z" fill={slate} />
    <path d="M102 31h5m-5 6h5" stroke={ink} stroke-width="2" />
    <rect x="12" y="28" width="86" height="37" rx="11" fill="#4a5878" />
    <rect x="14" y="30" width="82" height="32" rx="9" fill={ink} />
    <Screen x={32} y={33} width={46} height={25} />
    <circle cx="24" cy="39" r="3.7" fill={silver} />
    <circle cx="86" cy="39" r="3.7" fill={silver} />
    <path d="M24 46v8m-4-4h8m58-3h.01m4 3h.01m-4 3h.01m-4-3h.01" stroke={silver} stroke-width="1.6" stroke-linecap="round" />
  </>,
  n64: <>
    <path d="M22 37q6-16 21-18h42q15 2 21 18l9 16-8 9H21l-8-9Z" fill="#65738e" />
    <path d="M15 49q13 8 22 4l12-7h30l12 7q9 4 22-4l2 8-8 8H21l-8-8Z" fill="#3c4a66" />
    <path d="M47 21h34l6 9H41Z" fill={ink} />
    <path d="M50 23h28" stroke="#9dabc2" stroke-width="2" />
    <path d="M38 58h.01m17 0h.01m18 0h.01m17 0h.01" stroke={ink} stroke-width="5" stroke-linecap="round" />
    <circle cx="64" cy="42" r="2.5" fill={red} />
  </>,
  snes: <>
    <path d="M24 30q0-6 8-8h64q8 2 8 8l6 21q2 10-6 12H24q-8-2-6-12Z" fill={silver} />
    <path d="M20 51h88v8l-5 5H25l-5-5Z" fill="#8c9bb4" />
    <path d="M47 25h34l4 16H43Z" fill="#abb7cf" />
    <path d="M49 29h30" stroke={ink} stroke-width="3" stroke-linecap="round" />
    <rect x="26" y="33" width="14" height="7" rx="2" fill="#8e78d3" />
    <rect x="88" y="33" width="14" height="7" rx="2" fill="#8e78d3" />
    <path d="M55 56h18" stroke={ink} stroke-width="3" stroke-linecap="round" />
  </>,
  dreamcast: <>
    <path d="M25 26q0-6 7-8h64q7 2 7 8l6 25q2 11-8 13H27q-10-2-8-13Z" fill="#d6ddeb" />
    <path d="M22 51h84l2 5-6 9H26l-6-9Z" fill="#99a9c3" />
    <ellipse cx="64" cy="34" rx="22" ry="13" fill="none" stroke="#8b9bb5" stroke-width="1.8" />
    <circle cx="64" cy="36" r="3" fill="#f99960" />
    <circle cx="33" cy="41" r="3.2" fill={slate} />
    <circle cx="95" cy="41" r="3.2" fill={slate} />
    <path d="M43 57h.01m14 0h.01m14 0h.01m14 0h.01" stroke={ink} stroke-width="4" stroke-linecap="round" />
  </>,
  saturn: <>
    <path d="M22 27h84l9 18v12q0 7-8 7H21q-8 0-8-7V45Z" fill={slate} />
    <path d="M22 26h84l9 19H13Z" fill="#7888a5" />
    <path d="M14 45h100v11H14Z" fill="#34415c" />
    <ellipse cx="65" cy="35" rx="21" ry="7" fill="#3c4a66" stroke="#a5b3cc" />
    <path d="M21 50h13m62 0h11M51 59h8m12 0h8" stroke={ink} stroke-width="3" stroke-linecap="round" />
    <circle cx="25" cy="36" r="2" fill="#8ddec2" />
  </>,
  android: <>
    <rect x="43" y="4" width="42" height="66" rx="8" fill={slate} />
    <rect x="46" y="7" width="36" height="60" rx="6" fill={ink} />
    <Screen x={48} y={11} width={32} height={50} tint="#315968" />
    <path d="M54 39h20v5a3 3 0 0 1-3 3H57a3 3 0 0 1-3-3Zm0-3a10 10 0 0 1 20 0Z" fill="#91e5ae" />
    <path d="m57 26 2 3m12-3-2 3" stroke="#91e5ae" stroke-width="1.5" stroke-linecap="round" />
    <path d="M60 33h.01m8 0h.01" stroke={ink} stroke-width="2" stroke-linecap="round" />
    <path d="M60 64h8" stroke={silver} stroke-linecap="round" />
  </>,
  demo: <>
    <rect x="29" y="15" width="62" height="46" rx="6" fill={slate} />
    <rect x="36" y="20" width="63" height="46" rx="6" fill="#353e61" stroke={blue} stroke-width="2" />
    <path d="M36 30h63m-57-5h.01m5 0h.01m5 0h.01" stroke={blue} stroke-width="2" stroke-linecap="round" />
    <path d="M62 39v17l15-8.5Z" fill={lavender} stroke={lavender} stroke-width="2" stroke-linejoin="round" />
  </>,
};

const fallback = <>
  <path d="M40 23h48q12 0 16 12l7 16q5 14-8 15-5 0-12-7l-9-9H46l-9 9q-7 7-12 7-13-1-8-15l7-16q4-12 16-12Z" fill={slate} stroke={silver} stroke-width="2" />
  <Dpad x={39} y={38} color={silver} />
  <Buttons x={89} y={38} color={silver} />
</>;

export function PlatformArt({ slug }: { slug: string }) {
  return (
    <svg width="128" height="76" viewBox="0 0 128 76" aria-hidden="true" focusable="false">
      <ellipse cx="64" cy="68" rx="48" ry="5" fill="#000" opacity=".35" />
      {isPlatform(slug) ? art[slug] : fallback}
    </svg>
  );
}
