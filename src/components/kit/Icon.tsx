import { createElement } from "react";
import * as LucideIcons from "lucide-react";
import type { LucideProps } from "lucide-react";

export type IconName = string;

export default function Icon({ name, ...props }: LucideProps & { name?: IconName }) {
  const key = (name ?? "").split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");
  const IconComponent = (LucideIcons as unknown as Record<string, React.ComponentType<LucideProps>>)[key];
  return IconComponent ? createElement(IconComponent, props) : null;
}
