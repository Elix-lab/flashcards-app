import { Logo } from "./Logo";
import { StreakBadge } from "./StreakBadge";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between py-4">
      <Logo />
      <StreakBadge />
    </nav>
  );
}
