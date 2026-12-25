import Image from "next/image";
import Icon from "@/components/Icon";
import { iconData } from "@/data/iconData";
import FooterLists from "@/components/Homepage/footer/FooterLists";
import { footerData } from "@/data/footerData";

export default function Footer() {
  return (
    <footer className="border-t border-footer-border bg-footer-bg text-footer-foreground">
      <div className="w90 flex flex-col gap-10 py-12 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm space-y-3">
          <div className="relative size-16 overflow-hidden rounded-xl border border-border-secondary glow-cyan">
            <Image
              src="/Logo/logo.png"
              alt="AH Logo"
              fill
              sizes="64px"
              className="object-contain p-1.5"
            />
          </div>

          <p className="text-sm leading-6 text-footer-muted">
            To get in touch with me, you can email me at{" "}
            <a
              href="mailto:amirhanegareshi@gmail.com"
              className="text-[#00f0ff] underline-offset-4 hover:underline"
            >
              amirhanegareshi@gmail.com
            </a>
            .
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-3 lg:w-[68%]">
          <FooterLists items={footerData[0]} />
          <FooterLists items={footerData[1]} />
          <FooterLists items={footerData[2]} />
        </div>
      </div>

      <div className="border-t border-footer-border">
        <div className="w90 flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <p className="text-xs text-footer-muted">
            ©Copyright 2026. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3">
            <Icon item={iconData[0]} />
            <Icon item={iconData[1]} />
            <Icon item={iconData[2]} />
          </div>
        </div>
      </div>
    </footer>
  );
}