/*
 * Barra superior del dashboard: logo a la izquierda y StreakBadge a la derecha.
 */
import { Logo } from "@/components/navbar/Logo";
import { StreakBadge } from "@/components/navbar/StreakBadge";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between py-4">
      <Logo />
      <StreakBadge />
    </nav>
  );
}
