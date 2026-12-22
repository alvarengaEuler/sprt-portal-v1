import type { Locale } from "@/i18n";

// Ilustrações dos cards. As medidas usam cqw para acompanhar a largura do card.

const reports = [
  { patient: { pt: "Paciente A", en: "Patient A" }, exam: { pt: "Ultrassom", en: "Ultrasound" }, status: { pt: "Pronto", en: "Ready" }, tone: "bg-[#173b2a] text-[#7fe0ac]" },
  { patient: { pt: "Paciente B", en: "Patient B" }, exam: { pt: "Raio-X", en: "X-ray" }, status: { pt: "Em revisão", en: "In review" }, tone: "bg-[#3d3013] text-[#f3c96b]" },
  { patient: { pt: "Paciente C", en: "Patient C" }, exam: { pt: "Hemograma", en: "Blood count" }, status: { pt: "Rascunho", en: "Draft" }, tone: "bg-[#28302c] text-[#b9c4be]" },
];

type ArtProps = { locale: Locale };

export function LauddeArt({ locale }: ArtProps) {
  return (
    <div className="flex h-full flex-col bg-[#a9e3c4] px-[4.2cqw] pt-[4.2cqw] text-[#10261c]">
      <p className="text-[7cqw] leading-[1.05] font-semibold tracking-[-0.05em] whitespace-nowrap">
        {locale === "pt" ? "Seus laudos em um só lugar." : "Your reports, all in one place."}
      </p>
      <div className="mt-[3.4cqw] flex flex-1 flex-col gap-[2.7cqw] rounded-t-[1.8cqw] bg-[#0d1110] p-[3.4cqw] text-[3.3cqw] leading-[1.35] text-[#f2f5f3]">
        {reports.map((r) => (
          <div key={r.patient.pt} className="flex items-center gap-[3cqw] border-[#35403b] not-last:border-b not-last:pb-[2.7cqw]">
            <span className="w-[21cqw]">{r.patient[locale]}</span>
            <span className="flex-1 text-[#93a39b]">{r.exam[locale]}</span>
            <span className={`rounded-[1.1cqw] px-[1.8cqw] py-[0.5cqw] text-[2.8cqw] ${r.tone}`}>{r.status[locale]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tile({ headline, className, children }: { headline: string; className: string; children: React.ReactNode }) {
  return (
    <div className={`relative h-full p-[6cqw] ${className}`}>
      <svg viewBox="0 0 330 173" preserveAspectRatio="xMaxYMax slice" fill="none" className="absolute inset-0 size-full">
        {children}
      </svg>
      <p className="relative max-w-[60%] text-[8.4cqw] leading-[1.05] font-semibold tracking-[-0.05em]">{headline}</p>
    </div>
  );
}

export function WhatsAppLinkArt({ locale }: ArtProps) {
  return (
    <Tile headline={locale === "pt" ? "Um link. A mensagem pronta." : "One link. Message ready."} className="bg-[#173a2d] text-[#e9f7e2]">
      <rect x="196" y="58" width="122" height="34" rx="12" fill="#285443" />
      <path d="M210 71h76M210 80h48" stroke="#b4d3c1" strokeWidth="3" strokeLinecap="round" />
      <rect x="222" y="102" width="96" height="30" rx="12" fill="#b9f27c" />
      <path d="M236 117h58" stroke="#173a2d" strokeWidth="3" strokeLinecap="round" />
    </Tile>
  );
}

export function ZapBussArt({ locale }: ArtProps) {
  return (
    <Tile headline={locale === "pt" ? "Que horas passa?" : "When is the next bus?"} className="bg-[#26220f] text-[#fff6dd]">
      {["06:40", "07:10", "07:35"].map((time, i) => {
        const ink = i === 1 ? "#26220f" : "#d5c79c";
        const y = 52 + i * 31;
        return (
          <g key={time}>
            <rect x="206" y={y} width="108" height="25" rx="6" fill={i === 1 ? "#f3c04b" : "#3d3719"} />
            <text x="218" y={y + 17} fontSize="13" fontWeight="600" fill={ink}>{time}</text>
            <path d={`M290 ${y + 12.5}h12`} stroke={ink} strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      })}
    </Tile>
  );
}

const nodes: [x: number, y: number, r: number, fill: string][] = [
  [262, 118, 8, "#4f74f0"],
  [226, 92, 7, "#4f74f0"],
  [298, 88, 7, "#4f74f0"],
  [262, 66, 9, "#fff"],
  [206, 66, 6, "#8fb0ff"],
  [236, 58, 6, "#fff"],
  [288, 52, 6, "#8fb0ff"],
  [316, 64, 6, "#fff"],
];

export function LinkForestArt({ locale }: ArtProps) {
  return (
    <Tile headline={locale === "pt" ? "Plante seus links." : "Plant your links."} className="bg-[#0e1324] text-[#f1f4ff]">
      <path d="M262 173V66M262 118 226 92M262 118 298 88M226 92 206 66M226 92 236 58M298 88 288 52M298 88 316 64" stroke="#8fa0dc" strokeWidth="1.8" />
      {nodes.map(([x, y, r, fill]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />
      ))}
    </Tile>
  );
}

export function BemzinhoArt({ locale }: ArtProps) {
  return (
    <Tile headline={locale === "pt" ? "Um app para o seu bem." : "An app for your sweetheart."} className="bg-[#f3ece5] text-[#2a1c14]">
      <path d="M262 150C232 128 208 108 208 82a27 27 0 0 1 54-3 27 27 0 0 1 54 3c0 26-24 46-54 68z" fill="#d9512c" />
    </Tile>
  );
}

const textTiles = {
  "text-green": "bg-[#a9e3c4] text-[#10261c]",
  "text-blue": "bg-[#16244f] text-[#e3eaff]",
  "text-sand": "bg-[#f3ece5] text-[#2a1c14]",
  "text-dark": "bg-[#0d1110] text-[#f2f5f3]",
};

export function TextArt({ title, tone }: { title: string; tone: keyof typeof textTiles }) {
  return (
    <div className={`flex h-full items-end p-[6cqw] ${textTiles[tone]}`}>
      <p className="line-clamp-3 text-[11cqw] leading-[1.05] font-semibold tracking-[-0.05em] break-words">{title}</p>
    </div>
  );
}
