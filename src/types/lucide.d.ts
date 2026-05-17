declare module "lucide-react" {
  import { FC, SVGProps } from "react"
  export type Icon = FC<SVGProps<SVGSVGElement>>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export function createLucideIcon(name: string, icon: any): Icon
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const icons: { [key: string]: any }
  export default icons
}

// Re-export specific icons needed by the project
declare module "lucide-react" {
  export const LayoutDashboard: Icon
  export const Users: Icon
  export const CreditCard: Icon
  export const Dumbbell: Icon
  export const Calendar: Icon
  export const DollarSign: Icon
  export const Settings: Icon
  export const ChevronLeft: Icon
  export const ChevronRight: Icon
  export const ChevronDown: Icon
  export const ChevronsUpDown: Icon
  export const X: Icon
  export const Menu: Icon
  export const Bell: Icon
  export const Search: Icon
  export const Sun: Icon
  export const Moon: Icon
  export const Monitor: Icon
  export const GraduationCap: Icon
  export const TrendingUp: Icon
  export const TrendingDown: Icon
  export const Activity: Icon
  export const ArrowUpRight: Icon
  export const ArrowDownRight: Icon
  export const Plus: Icon
  export const MoreHorizontal: Icon
  export const Mail: Icon
  export const Phone: Icon
  export const Filter: Icon
  export const CheckCircle2: Icon
  export const Clock: Icon
  export const AlertCircle: Icon
  export const XCircle: Icon
  export const User: Icon
  export const MapPin: Icon
  export const Download: Icon
  export const Save: Icon
  export const Building: Icon
  export const Palette: Icon
  export const Shield: Icon
}
