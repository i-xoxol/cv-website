/* eslint-disable @next/next/no-img-element */
import type { Locale } from "../data/types";
import HeroMotion from "./HeroMotion";
import { person } from "../data/profile";

// Each trace runs from the edge of the portrait out to a solder pad.
// Coordinates are local to the centre of the portrait.
const paths = [
  "M125 -65H230l62 -62h64l70 -70h68",
  "M130 -52H236l62 -62h64l70 -70h26",
  "M140 -38h101l62 -62h91l48 -48h130",
  "M145 -24h122l42 -42h52",
  "M153 -10h143l35 -35h111l34 -34h100",
  "M160 4h217l35 -35h112",
  "M156 18h174l34 34h97l48 48h96",
  "M144 32h180l36 36h94l32 32",
  "M140 46h100l74 74h90l68 68h125",
  "M138 60h96l74 74h38",
  "M130 74h96l85 85h70l48 48h92",
  "M120 88h90l118 118h28l27 27h93",
  "M123 -92h85l109 -109v-102",
  "M104 -106h96l77 -77v-56l58 -58",
  "M92 -122h100l57 -57v-31",
  "M86 -135h98l45 -45v-44l92 -92",
  "M60 -155h104l48 -48v-37",
  "M102 108h100l82 82v74l54 54",
  "M96 122h98l72 72v82l29 29",
  "M90 136h94l54 54v32",
  "M64 153h100l54 54v44l26 26v62",
];

function Circuit() {
  return (
    <svg className="circuit" aria-hidden="true" viewBox="-600 -360 1200 720" fill="none">
      <defs>
        <radialGradient id="glow">
          <stop stopColor="#98fff2" />
          <stop offset=".15" stopColor="#3ef6dc" />
          <stop offset=".35" stopColor="#1dffe1" stopOpacity=".32" />
          <stop offset="1" stopColor="#04eedb" stopOpacity="0" />
        </radialGradient>
        <marker id="pad" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="8" markerHeight="8">
          <circle r="3" cx="4" cy="4" fill="#0a1a25" stroke="#37ccb7" />
        </marker>
        <g id="traces">
          {paths.map((d, i) => (
            <path key={d} d={d} stroke="#28d3c3" opacity={i % 4 === 0 ? .48 : .25} markerEnd="url(#pad)" />
          ))}
        </g>
      </defs>
      <use href="#traces" />
      <use href="#traces" transform="scale(-1 -1)" />
      <g stroke="#2dbbaa" opacity=".35" markerEnd="url(#pad)">
        <path d="M-34 -156v-87l-52 -52v-43M-20 -156v-95l-49 -49v-27M-6 -170v-61" />
        <path d="M8 -170v-96l42 -42v-48M22 -170v-90l44 -44M36 -172v-74l46 -46v-48" />
        <path d="M-18 160v77l-65 65v38M0 164v93l-44 44M18 163v89l48 48v33" />
      </g>
      {[[292,-127],[361,-66],[377,4],[270,76],[404,120],[218,251],[229,-224],[-238,-222],[-308,-134],[-330,-18],[-236,52],[-394,100],[-212,240],[-6,-231],[0,257]].map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i % 3 === 0 ? 13 : 8} fill="url(#glow)" />
      ))}
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side})`} className="packets">
          {[0, 3, 5, 8, 11, 13, 15, 18, 20].map((index, i) => (
            <g key={index} style={{ animationDelay: `-${(i * 1.67 + side * .61 + 1).toFixed(2)}s` }}>
              <path className="packet packet--tail" pathLength={100} d={paths[index]} />
              <path className="packet packet--tip" pathLength={100} d={paths[index]} />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

function Bezel() {
  return (
    <svg className="bezel" aria-hidden="true" viewBox="-240 -240 480 480" stroke="currentColor" fill="none">
      <circle r="214" opacity=".25" strokeDasharray="2 5" />
      <circle r="199" opacity=".42" />
      <circle className="dial dial--outer" r="199" strokeWidth="3" strokeDasharray="112 110 4 5 4 119 55 26 4 6 4 162" transform="rotate(9)" />
      <circle r="189" strokeWidth="8" strokeDasharray="1 5.6" opacity=".55" />
      <circle className="dial dial--inner" r="177" strokeWidth="1.5" strokeDasharray="203 43 4 8 4 16" transform="rotate(-28)" />
      <circle r="168" opacity=".65" />
      {[15, 145, 221, 313].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <circle cx="199" r="9" opacity=".4" />
          <circle cx="199" r="4" fill="currentColor" />
        </g>
      ))}
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M205 0h26m-13 -5v10" />
          <path d="M181 0l9 -4v8z" fill="currentColor" />
          <path d="M142 157h16v-16" opacity=".7" />
        </g>
      ))}
    </svg>
  );
}

export function Portrait({ locale }: { locale: Locale }) {
  return (
    <div className="portrait">
      <HeroMotion locale={locale} />
      <Circuit />
      <div className="portrait__disc">
        <img src="/images/igor-khokhlov-portrait.jpg" alt={person.name[locale]} width={600} height={900} fetchPriority="high" />
      </div>
      <Bezel />
    </div>
  );
}
