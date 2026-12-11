import {
  Award, Banknote, Building2, CalendarCheck, CheckCircle2, ClipboardCheck, Droplets, Factory, FileCheck2, Hammer,
  HardHat, Home, Landmark, Leaf, Package, Route, ShieldCheck, Sofa, Store, Sun, Zap, type LucideProps
} from 'lucide-react';
import type { ComponentType } from 'react';

const map: Record<string, ComponentType<LucideProps>> = {
  award: Award, banknote: Banknote, building: Building2, calendar: CalendarCheck, check: CheckCircle2,
  clipboard: ClipboardCheck, droplets: Droplets, factory: Factory, file: FileCheck2, hammer: Hammer,
  hardhat: HardHat, home: Home, landmark: Landmark, leaf: Leaf, package: Package, route: Route,
  shield: ShieldCheck, sofa: Sofa, store: Store, sun: Sun, zap: Zap
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name] ?? Building2;
  return <C aria-hidden="true" {...props} />;
}
