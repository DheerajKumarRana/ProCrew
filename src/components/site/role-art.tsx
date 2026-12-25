import type { CSSProperties, ReactNode } from "react";
import type { RoleIcon } from "@/content/careers";
import { cn } from "@/lib/utils";

// Animated illustrations for the role pages' hero, one per job. Pure SVG; the
// motion lives in globals.css (.ra-*). Every shape's resting state is its
// finished look, so with reduced motion the picture is simply still.

const at = (s: number, extra?: Record<string, string>) => ({ animationDelay: `${s}s`, ...extra }) as CSSProperties;

const INK = "#1A1410";
const PEACH = "#FFD2B0";
const ORANGE = "#FF6600";

function Frame({ children }: { children: ReactNode }) {
  return (
    <>
      <rect x="16" y="16" width="368" height="268" rx="20" fill="#fff" fillOpacity=".12" stroke="#fff" strokeOpacity=".35" />
      {[38, 52, 66].map((cx) => (
        <circle key={cx} cx={cx} cy="35" r="4" fill="#fff" fillOpacity=".7" />
      ))}
      {children}
    </>
  );
}

const Heart = ({ fill = "#FF3B5C", className, style }: { fill?: string; className?: string; style?: CSSProperties }) => (
  <path className={className} style={style} d="M0 -3C-2-7.5-9-6.5-9-1c0 4.5 9 9.5 9 9.5S9 3.5 9-1C9-6.5 2-7.5 0-3Z" fill={fill} />
);

function VideoArt() {
  return (
    <Frame>
      {/* Preview monitor */}
      <rect x="36" y="52" width="214" height="126" rx="12" fill={INK} fillOpacity=".55" />
      <circle cx="214" cy="80" r="12" fill={PEACH} />
      <path d="M48 178 102 118l38 34 40-44 58 70Z" fill="#FF8B33" />
      <circle className="ra-blink" cx="52" cy="68" r="4" fill="#FF3B30" />
      <text x="61" y="71.5" fontSize="9" fontWeight="600" fill="#fff">REC</text>
      <g className="ra-pulse">
        <circle cx="143" cy="114" r="20" fill="#fff" />
        <path d="M137 104l16 10-16 10Z" fill={ORANGE} />
      </g>
      <rect className="ra-type" style={at(0.4)} x="96" y="160" width="94" height="8" rx="4" fill="#fff" />

      {/* Audio meter */}
      <rect x="262" y="52" width="104" height="126" rx="12" fill="#fff" fillOpacity=".14" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} className="ra-eq" style={at(i * 0.13)} x={274 + i * 10} y="88" width="5" height="52" rx="2.5" fill={i % 3 === 1 ? PEACH : "#fff"} />
      ))}
      <rect x="274" y="154" width="80" height="5" rx="2.5" fill="#fff" fillOpacity=".35" />

      {/* Timeline */}
      {[194, 218, 242].map((y) => (
        <rect key={y} x="36" y={y} width="330" height="16" rx="5" fill="#fff" fillOpacity=".1" />
      ))}
      <rect className="ra-clip" style={at(0.2)} x="40" y="196" width="92" height="12" rx="4" fill="#fff" />
      <rect className="ra-clip" style={at(0.35)} x="138" y="196" width="118" height="12" rx="4" fill="#fff" fillOpacity=".8" />
      <rect className="ra-clip" style={at(0.5)} x="262" y="196" width="72" height="12" rx="4" fill={PEACH} />
      <rect className="ra-clip" style={at(0.45)} x="40" y="220" width="146" height="12" rx="4" fill={INK} fillOpacity=".7" />
      <rect className="ra-clip" style={at(0.6)} x="192" y="220" width="104" height="12" rx="4" fill={INK} fillOpacity=".5" />
      <rect className="ra-clip" style={at(0.7)} x="40" y="244" width="300" height="12" rx="4" fill={PEACH} fillOpacity=".55" />
      <g className="ra-playhead">
        <line x1="40" y1="188" x2="40" y2="264" stroke="#fff" strokeWidth="2" />
        <path d="M34 184h12l-6 7Z" fill="#fff" />
      </g>

      {/* Scissors badge */}
      <g className="ra-float">
        <circle cx="360" cy="40" r="22" fill={INK} />
        <g fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
          <circle cx="352" cy="34" r="4.5" />
          <circle cx="352" cy="46" r="4.5" />
          <path d="M356 37l13 12M356 43l13-12" />
        </g>
      </g>
    </Frame>
  );
}

function DesignArt() {
  return (
    <Frame>
      {/* Tools */}
      <rect x="30" y="56" width="32" height="150" rx="16" fill="#fff" fillOpacity=".16" />
      <rect x="37" y="64" width="18" height="18" rx="6" fill="#fff" />
      <path d="M42 77l3-9 6 6Z" fill={ORANGE} />
      {[100, 128, 156, 184].map((cy) => (
        <circle key={cy} cx="46" cy={cy} r="7" fill="#fff" fillOpacity=".35" />
      ))}

      {/* Artboard */}
      <rect x="76" y="52" width="204" height="200" rx="12" fill="#fff" />
      <rect x="94" y="68" width="74" height="7" rx="3.5" fill={INK} fillOpacity=".85" />
      <rect x="94" y="81" width="48" height="5" rx="2.5" fill={INK} fillOpacity=".3" />
      <circle className="ra-draw" cx="146" cy="140" r="40" fill="none" stroke={ORANGE} strokeWidth="7" strokeLinecap="round" pathLength="100" />
      <rect className="ra-wiggle" x="176" y="146" width="62" height="62" rx="12" fill={INK} />
      <rect className="ra-dash" x="170" y="140" width="74" height="74" rx="14" fill="none" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="5 3" />
      <path className="ra-draw" style={at(1)} d="M96 232c40-40 92 24 160-34" fill="none" stroke={ORANGE} strokeWidth="3" strokeLinecap="round" pathLength="100" />
      <path d="M256 198l-18-24" stroke={INK} strokeWidth="1.2" strokeOpacity=".5" />
      <circle cx="238" cy="174" r="3.5" fill="#fff" stroke={INK} strokeWidth="1.2" />
      <rect x="92" y="228" width="8" height="8" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.5" />
      <rect x="252" y="194" width="8" height="8" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.5" />

      {/* Swatches */}
      <rect x="296" y="56" width="66" height="150" rx="18" fill="#fff" fillOpacity=".16" />
      {[ORANGE, INK, PEACH, "#fff"].map((c, i) => (
        <circle key={c} className="ra-pop" style={at(i * 0.6)} cx="329" cy={84 + i * 32} r="11" fill={c} stroke="#fff" strokeWidth="2.5" />
      ))}

      {/* Cursor */}
      <g className="ra-cursor">
        <path d="M206 96v24l6-6 5 11 4.5-2-5-11h8.5Z" fill={INK} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </g>

      {/* Pen badge */}
      <g className="ra-float" style={at(-1.5)}>
        <circle cx="356" cy="250" r="22" fill={INK} />
        <path d="M347 259l3-11 9-9 4 4-9 9Z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="353" cy="253" r="1.6" fill="#fff" />
      </g>
    </Frame>
  );
}

function SocialArt() {
  return (
    <>
      {/* Analytics card */}
      <g className="ra-float" style={at(-1)}>
        <rect x="14" y="66" width="112" height="104" rx="16" fill="#fff" />
        <text x="28" y="88" fontSize="9" fill="#5E5650">Reach</text>
        <text x="28" y="107" fontSize="16" fontWeight="600" fill="#16120F">+184%</text>
        {[16, 24, 20, 32, 28, 42].map((h, i) => (
          <rect key={i} className="ra-bar" style={at(i * 0.18)} x={28 + i * 14} y={156 - h} width="8" height={h} rx="3" fill={ORANGE} fillOpacity={0.45 + i * 0.11} />
        ))}
      </g>

      {/* Phone */}
      <rect x="138" y="16" width="128" height="268" rx="26" fill={INK} />
      <rect x="145" y="23" width="114" height="254" rx="20" fill="#fff" />
      <rect x="184" y="29" width="36" height="6" rx="3" fill={INK} />
      <circle cx="161" cy="53" r="8" fill={ORANGE} stroke="#FFE2CC" strokeWidth="2" />
      <rect x="175" y="48" width="46" height="5" rx="2.5" fill="#16120F" fillOpacity=".7" />
      <rect x="175" y="56" width="28" height="4" rx="2" fill="#16120F" fillOpacity=".3" />
      <rect x="151" y="68" width="102" height="104" rx="8" fill="#FFE2CC" />
      <circle cx="226" cy="94" r="10" fill={ORANGE} />
      <path d="M151 164l29-34 20 20 22-28 31 42v2a8 8 0 0 1-8 8h-86a8 8 0 0 1-8-8Z" fill="#FF8B33" />
      <g transform="translate(161 187)">
        <Heart className="ra-beat" />
      </g>
      <circle cx="181" cy="187" r="6" fill="none" stroke="#16120F" strokeOpacity=".6" strokeWidth="1.6" />
      <path d="M195 183l10 4-10 4 2-4Z" fill="none" stroke="#16120F" strokeOpacity=".6" strokeWidth="1.6" strokeLinejoin="round" />
      {[204, 214, 224].map((y, i) => (
        <rect key={y} x="152" y={y} width={[96, 80, 54][i]} height="5" rx="2.5" fill="#16120F" fillOpacity={i ? 0.2 : 0.55} />
      ))}

      {/* Hearts floating up */}
      {[
        { x: 280, y: 206, dx: "12px", d: 0 },
        { x: 292, y: 214, dx: "-8px", d: 0.9 },
        { x: 272, y: 220, dx: "18px", d: 1.8 },
        { x: 300, y: 204, dx: "4px", d: 2.4 },
      ].map((h, i) => (
        <g key={i} transform={`translate(${h.x} ${h.y})`}>
          <Heart className="ra-rise" fill={i % 2 ? "#fff" : PEACH} style={at(h.d, { "--dx": h.dx })} />
        </g>
      ))}

      {/* Follower notification */}
      <g className="ra-show">
        <rect x="274" y="44" width="112" height="38" rx="19" fill="#fff" />
        <circle cx="294" cy="63" r="11" fill={ORANGE} />
        <path d="M294 58v10M289 63h10" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <text x="311" y="61" fontSize="11" fontWeight="600" fill="#16120F">248</text>
        <text x="311" y="73" fontSize="8" fill="#5E5650">new followers</text>
      </g>
      <g className="ra-show" style={at(2.2)}>
        <rect x="280" y="236" width="104" height="30" rx="15" fill={INK} />
        <text x="294" y="255" fontSize="9.5" fill="#fff">Love this! 🔥</text>
      </g>
    </>
  );
}

function CopyArt() {
  return (
    <>
      {/* Document */}
      <rect x="56" y="26" width="236" height="248" rx="18" fill="#fff" />
      <rect x="76" y="46" width="54" height="18" rx="9" fill="#FFF0E5" />
      <text x="89" y="58.5" fontSize="9" fontWeight="700" letterSpacing=".08em" fill={ORANGE}>HOOK</text>
      <rect className="ra-type" style={at(0)} x="76" y="78" width="180" height="11" rx="5.5" fill="#16120F" />
      <rect className="ra-type" style={at(1.1)} x="72" y="95" width="144" height="19" rx="6" fill={PEACH} />
      <rect className="ra-type" style={at(0.5)} x="76" y="99" width="134" height="11" rx="5.5" fill="#16120F" />
      {[134, 148, 162, 176].map((y, i) => (
        <rect key={y} className="ra-type" style={at(1.6 + i * 0.35)} x="76" y={y} width={[188, 166, 176, 112][i]} height="6" rx="3" fill="#16120F" fillOpacity=".22" />
      ))}
      <rect className="ra-blink" x="194" y="173" width="2.5" height="12" rx="1" fill={ORANGE} />
      <g className="ra-pulse" style={at(0.6)}>
        <rect x="76" y="204" width="98" height="28" rx="14" fill={INK} />
        <text x="96" y="222" fontSize="10" fontWeight="600" fill="#fff">Shop now →</text>
      </g>
      <text x="206" y="256" fontSize="8.5" fill="#968C84">124 / 150</text>

      {/* Quote bubble */}
      <g className="ra-float">
        <rect x="300" y="52" width="86" height="70" rx="18" fill={INK} />
        <path d="M322 122l-6 14 18-14Z" fill={INK} />
        <text x="314" y="104" fontSize="46" fontFamily="Georgia, serif" fill={ORANGE}>“</text>
        <rect x="342" y="78" width="30" height="5" rx="2.5" fill="#fff" />
        <rect x="342" y="90" width="22" height="5" rx="2.5" fill="#fff" fillOpacity=".5" />
      </g>

      {/* Chips */}
      <g className="ra-show" style={at(0.8)}>
        <rect x="300" y="166" width="88" height="28" rx="14" fill="#fff" />
        <text x="313" y="184" fontSize="9.5" fontWeight="600" fill="#16120F">✨ Viral hook</text>
      </g>
      <g className="ra-show" style={at(2.6)}>
        <rect x="18" y="140" width="62" height="26" rx="13" fill={INK} />
        <text x="30" y="157" fontSize="9" fill="#fff">Caption</text>
      </g>

      {/* Pen */}
      <g className="ra-float" style={at(-2)}>
        <g transform="rotate(35 340 236)">
          <rect x="332" y="196" width="16" height="56" rx="5" fill={INK} />
          <rect x="332" y="204" width="16" height="6" fill={ORANGE} />
          <path d="M332 252h16l-8 15Z" fill={PEACH} />
        </g>
      </g>
    </>
  );
}

const art = { video: VideoArt, design: DesignArt, social: SocialArt, copy: CopyArt } as const;

export function RoleArt({ icon, className }: { icon: RoleIcon; className?: string }) {
  const Art = art[icon];
  return (
    <div aria-hidden className={cn("ra", className)}>
      <svg viewBox="0 0 400 300" className="h-auto w-full overflow-visible drop-shadow-[0_24px_40px_rgba(26,20,16,0.18)]">
        <Art />
      </svg>
    </div>
  );
}
