import React from "react";
import {
  Home,
  Folder,
  BriefcaseBusiness,
  GraduationCap,
  Wrench,
  Mail,
  Sun,
  Moon,
  Github,
  Linkedin,
  MapPin,
  Code2,
  Layers,
  Sparkles,
  X,
  Check,
  Copy,
  ExternalLink,
  Menu,
  Palette,
  Database,
  Braces,
} from "lucide-react";
const icons = {
  home: Home,
  folder: Folder,
  briefcase: BriefcaseBusiness,
  graduation: GraduationCap,
  wrench: Wrench,
  mail: Mail,
  sun: Sun,
  moon: Moon,
  github: Github,
  linkedin: Linkedin,
  pin: MapPin,
  code: Code2,
  layers: Layers,
  spark: Sparkles,
  close: X,
  check: Check,
  copy: Copy,
  external: ExternalLink,
  menu: Menu,
  palette: Palette,
  database: Database,
  braces: Braces,
};
export default function Icon({ name, size = 20, ...props }) {
  const Component = icons[name] || Code2;
  return (
    <Component size={size} strokeWidth={1.65} aria-hidden="true" {...props} />
  );
}
