export const statuses = {
  success: { label: "Sucesso", color: "#3f9d5a", badge: "bg-[#e4f3e8] text-[#1f6b38]" },
  paused: { label: "Pausado", color: "#e09a2b", badge: "bg-[#fbf0dc] text-[#845208]" },
  failed: { label: "Falhou", color: "#d64b45", badge: "bg-[#fbe7e6] text-[#a82f2a]" },
  nonprofit: { label: "Sem fins lucrativos", color: "#8d52dd", badge: "bg-[#f0e8fb] text-[#6a34b5]" },
  building: { label: "Em construção", color: "#3f78e0", badge: "bg-[#e5edfc] text-[#2657b0]" },
} as const;

export type Status = keyof typeof statuses;

export type Project = {
  name: string;
  year: number;
  status: Status;
  description: string;
};

// Lista provisória, feita com os repositórios públicos. Os status são exemplos. Depois de trocar pelos reais, mude para false
// e o aviso "status de exemplo" some do site.
export const statusesAreSamples = true;

// Do mais novo ao mais antigo. O widget e a timeline são calculados desta lista.
export const projects: Project[] = [
  { name: "SealClub", year: 2026, status: "building", description: "E-commerce com checkout transparente do Mercado Pago." },
  { name: "WaterYo", year: 2025, status: "paused", description: "App mobile para lembrar de beber água, inspirado no Water Llama." },
  { name: "Zap Buss", year: 2025, status: "nonprofit", description: "App para listar os horários de ônibus da sua cidade." },
  { name: "Laudde Vet", year: 2025, status: "success", description: "SaaS para gerenciar laudos veterinários." },
  { name: "Link Forest", year: 2025, status: "failed", description: "Microblog para criar florestas de links." },
  { name: "BubbleSpark", year: 2025, status: "failed", description: "Plataforma básica de gestão de leads para redes sociais." },
  { name: "Bemzinho", year: 2024, status: "nonprofit", description: "App para o Dia dos Namorados." },
  { name: "WhatsApp Link", year: 2024, status: "paused", description: "Gera um link direto com mensagem para o WhatsApp." },
  { name: "Playlistron", year: 2022, status: "failed", description: "App de automação de rádio inspirado no Playlist Digital." },
];

export const statusKeys = Object.keys(statuses) as Status[];

export const statusCounts = Object.fromEntries(
  statusKeys.map((key) => [key, projects.filter((p) => p.status === key).length]),
) as Record<Status, number>;

export const hitRate = projects.length
  ? Math.round((statusCounts.success / projects.length) * 100)
  : 0;

export const projectsByYear = [...new Set(projects.map((p) => p.year))]
  .sort((a, b) => b - a)
  .map((year) => ({ year, items: projects.filter((p) => p.year === year) }));
