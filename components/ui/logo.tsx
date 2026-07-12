import Link from "next/link";
import { profile } from "@/lib/data/profile";

export default function Logo() {
  return (
    <Link href="/" className="group flex items-baseline gap-2">
      <span className="text-base font-medium tracking-tight">
        {profile.name}
      </span>
      <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent">
        /portfólio
      </span>
    </Link>
  );
}
