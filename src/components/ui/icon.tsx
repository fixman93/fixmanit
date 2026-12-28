import {
  Code2,
  Compass,
  Hotel,
  LayoutTemplate,
  MonitorSmartphone,
  Palette,
  Search,
  Smartphone,
  Users,
  UtensilsCrossed,
  Workflow,
  Wrench,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/types";

const map = {
  code: Code2,
  browser: MonitorSmartphone,
  phone: Smartphone,
  compass: Compass,
  users: Users,
  workflow: Workflow,
  hotel: Hotel,
  utensils: UtensilsCrossed,
  layout: LayoutTemplate,
  wrench: Wrench,
  palette: Palette,
  search: Search,
} satisfies Record<IconName, React.ComponentType<LucideProps>>;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = map[name];
  return <Component aria-hidden strokeWidth={1.6} {...props} />;
}
