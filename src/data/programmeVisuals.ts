import {
  Apple,
  Atom,
  BarChart3,
  Briefcase,
  Building2,
  Calculator,
  ClipboardCheck,
  Code2,
  Cog,
  Coins,
  Cpu,
  Database,
  Dna,
  Droplets,
  Factory,
  Fish,
  Flame,
  FlaskConical,
  HardHat,
  HeartPulse,
  Landmark,
  Leaf,
  Lock,
  Microscope,
  PawPrint,
  PieChart,
  Recycle,
  ShieldCheck,
  Sprout,
  Stethoscope,
  Store,
  Sun,
  Tractor,
  TreePine,
  Trees,
  TrendingUp,
  Truck,
  Users,
  Waves,
  Wheat,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface ProgrammeVisual {
  icon: LucideIcon;
  accent: string;
  deep: string;
  rgb: string;
}

const PALETTES = {
  emerald: { accent: '#0A7C4A', deep: '#064E30', rgb: '10, 124, 74' },
  pine: { accent: '#15803D', deep: '#14532D', rgb: '21, 128, 61' },
  teal: { accent: '#0E7C86', deep: '#0B4A52', rgb: '14, 124, 134' },
  cyan: { accent: '#0891B2', deep: '#164E63', rgb: '8, 145, 178' },
  sky: { accent: '#0284C7', deep: '#0C4A6E', rgb: '2, 132, 199' },
  cobalt: { accent: '#2563B8', deep: '#153A70', rgb: '37, 99, 184' },
  indigo: { accent: '#4F46E5', deep: '#312E81', rgb: '79, 70, 229' },
  violet: { accent: '#5B46C8', deep: '#33237D', rgb: '91, 70, 200' },
  plum: { accent: '#8D3E9B', deep: '#511D5B', rgb: '141, 62, 155' },
  rose: { accent: '#BE123C', deep: '#7F1D1D', rgb: '190, 18, 60' },
  coral: { accent: '#C25634', deep: '#732A14', rgb: '194, 86, 52' },
  amber: { accent: '#B97415', deep: '#6B4007', rgb: '185, 116, 21' },
  ochre: { accent: '#B45309', deep: '#78350F', rgb: '180, 83, 9' },
  sienna: { accent: '#7C4D2B', deep: '#4A2C16', rgb: '124, 77, 43' },
} as const;

export const PROGRAMME_VISUALS: Record<string, ProgrammeVisual> = {
  // Faculty of Agriculture (FAGR)
  'crop-production-and-protection': { icon: Sprout, ...PALETTES.emerald },
  agribusiness: { icon: Store, ...PALETTES.amber },
  'agricultural-economics-and-rural-development': { icon: BarChart3, ...PALETTES.teal },
  'soil-science-and-irrigation-management': { icon: Droplets, ...PALETTES.sky },
  'fisheries-aquaculture-and-hydroponics': { icon: Fish, ...PALETTES.cobalt },
  'agricultural-extension-and-rural-development': { icon: Users, ...PALETTES.coral },
  'forest-wildlife-and-ecotourism': { icon: Trees, ...PALETTES.pine },
  'livestock-development-and-environmental-resources': { icon: PawPrint, ...PALETTES.ochre },

  // Faculty of Occupational Health & Environmental Sustainability (FOHES)
  'community-health-sciences': { icon: HeartPulse, ...PALETTES.rose },
  'water-sanitation-and-hygiene-wash': { icon: Waves, ...PALETTES.cyan },
  'environmental-management-and-toxicology': { icon: Recycle, ...PALETTES.teal },
  'public-health': { icon: Stethoscope, ...PALETTES.cobalt },
  'intelligence-and-security-studies': { icon: ShieldCheck, ...PALETTES.indigo },

  // Faculty of Food Science & Nutrition (FFSN)
  'food-science-and-technology': { icon: Wheat, ...PALETTES.amber },
  'food-safety-and-quality-control': { icon: ClipboardCheck, ...PALETTES.emerald },
  'human-nutrition-and-dietetics': { icon: Apple, ...PALETTES.coral },
  'agro-processing-preservation-and-value-addition': { icon: Factory, ...PALETTES.ochre },

  // Faculty of Engineering & Technology (FENG)
  'agricultural-engineering-and-technology': { icon: Tractor, ...PALETTES.emerald },
  'mechanical-engineering': { icon: Cog, ...PALETTES.cobalt },
  'electrical-and-electronics-engineering': { icon: Zap, ...PALETTES.amber },
  'petroleum-and-gas-engineering': { icon: Flame, ...PALETTES.coral },
  'wood-technology': { icon: TreePine, ...PALETTES.sienna },
  'civil-engineering': { icon: HardHat, ...PALETTES.cyan },

  // Faculty of Computing Technology (FCMP)
  'computer-science': { icon: Cpu, ...PALETTES.violet },
  'information-systems': { icon: Database, ...PALETTES.cobalt },
  'software-engineering': { icon: Code2, ...PALETTES.teal },
  cybersecurity: { icon: Lock, ...PALETTES.plum },

  // Faculty of Agribusiness & Management Technology (FAMT)
  'agribusiness-management': { icon: Briefcase, ...PALETTES.coral },
  economics: { icon: TrendingUp, ...PALETTES.cobalt },
  'public-administration': { icon: Landmark, ...PALETTES.indigo },
  'cooperative-and-rural-finance': { icon: Coins, ...PALETTES.amber },
  accounting: { icon: Calculator, ...PALETTES.emerald },
  'business-management': { icon: Building2, ...PALETTES.teal },
  'procurement-and-supply-chain-management': { icon: Truck, ...PALETTES.plum },

  // Faculty of Applied Science & Technology (FAST)
  'biotechnology-and-molecular-food-science': { icon: Dna, ...PALETTES.plum },
  'industrial-chemistry': { icon: FlaskConical, ...PALETTES.teal },
  'applied-microbiology': { icon: Microscope, ...PALETTES.emerald },
  biochemistry: { icon: Atom, ...PALETTES.violet },
  'applied-physics-and-renewable-energy': { icon: Sun, ...PALETTES.amber },
  'mathematics-and-applied-statistics': { icon: PieChart, ...PALETTES.cobalt },
};

export function getProgrammeVisual(slug: string, fallbackIcon: LucideIcon = Leaf): ProgrammeVisual {
  return (
    PROGRAMME_VISUALS[slug] || {
      icon: fallbackIcon,
      ...PALETTES.emerald,
    }
  );
}
