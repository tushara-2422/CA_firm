import {
  BookOpen,
  Briefcase,
  ChartColumn,
  FileSpreadsheet,
  Handshake,
  ClipboardList,
  MessagesSquare,
  Building2,
  Calculator,
  Cpu,
  Factory,
  FileCheck,
  HeartPulse,
  Landmark,
  ReceiptText,
  Rocket,
  SearchCheck,
  ShoppingBag,
  Store,
  TrendingUp,
} from 'lucide-react';

const icons = {
  ledger: Calculator,
  tax: ReceiptText,
  audit: SearchCheck,
  advisory: TrendingUp,
  registration: Landmark,
  compliance: FileCheck,
  startup: Rocket,
  tech: Cpu,
  factory: Factory,
  health: HeartPulse,
  estate: Building2,
  retail: ShoppingBag,
  professional: Briefcase,
  sme: Store,
  books: BookOpen,
  chart: ChartColumn,
  sheet: FileSpreadsheet,
  handshake: Handshake,
  plan: ClipboardList,
  talk: MessagesSquare,
};

export default function Icon({ name, size = 28, className }) {
  const Glyph = icons[name];
  return Glyph ? <Glyph size={size} strokeWidth={1.25} className={className} aria-hidden="true" /> : null;
}
