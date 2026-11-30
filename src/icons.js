// Single place that maps icon names (used in data files) to Lucide components.
import {
  Activity,
  Code2,
  Lock,
  Network,
  Radar,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react'

export const ICONS = {
  Activity,
  Code2,
  Lock,
  Network,
  Radar,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
}

export const getIcon = (name) => ICONS[name] || ShieldCheck
