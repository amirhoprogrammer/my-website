import Image from "next/image";
import Link from "next/link";
import SteadyHeader from "./SteadyHeader";
import { HeaderData } from "@/data/HeaderData";
import PortfolioDropdown from "../PortfolioDropdown";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex border-b border-border bg-background/80 backdrop-blur-md">
      <div className="w90 flex h-20 items-center justify-between">
        <Link
          href="/"
          aria-label="Amirhossein Aminnegreshi Home"
          className="relative block size-14 shrink-0 overflow-hidden rounded-lg border border-border-secondary glow-cyan lg:size-16"
        >
          <Image
            src="/Logo/logo.png"
            alt="AH Logo"
            fill
            sizes="64px"
            priority
            className="object-contain p-1"
          />
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="flex flex-wrap items-center justify-between gap-4 p-2 lg:gap-7 lg:p-0">
            <SteadyHeader item={HeaderData[0]} />
            <SteadyHeader item={HeaderData[1]} />
            <SteadyHeader item={HeaderData[2]} />
            <SteadyHeader item={HeaderData[3]} />
            <SteadyHeader item={HeaderData[4]} />
          </ul>
        </nav>

        <PortfolioDropdown />
      </div>
    </header>
  );
}