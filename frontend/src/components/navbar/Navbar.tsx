import { Logo } from "./Logo";
import { NavigationToggle } from "./NavigationToggle";
import { StreakBadge } from "./StreakBadge";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between py-4">
      <Logo />
      <NavigationToggle />
      <StreakBadge />
    </nav>
  );
}
