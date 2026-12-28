import {
  Code2,
  Compass,
  Hotel,
  MonitorSmartphone,
  Smartphone,
  Users,
  UtensilsCrossed,
  Workflow,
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
} satisfies Record<IconName, React.ComponentType<LucideProps>>;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = map[name];
  return <Component aria-hidden strokeWidth={1.6} {...props} />;
}
