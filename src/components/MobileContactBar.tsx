"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// After a reload the browser restores the scroll position late (once images and layout settle, or once the top
// page's loader is gone), so the bar first appears only after the position has been still for this long.
const SETTLE_MS = 600;

export function MobileContactBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const settled = useRef(false);

  useEffect(() => {
    let reached = true;
    let timer = 0;
    const update = () => {
      window.clearTimeout(timer);
      if (reached) return setShow(false);
      if (settled.current) return setShow(true);
      timer = window.setTimeout(function check() {
        if (document.querySelector(".fl-loader")) timer = window.setTimeout(check, 200);
        else {
          settled.current = true;
          setShow(true);
        }
      }, SETTLE_MS);
    };
    const io = new IntersectionObserver(([e]) => {
      reached = e.isIntersecting || e.boundingClientRect.top < 0;
      update();
    });
    io.observe(document.getElementById("cta-band")!);
    const onScroll = () => !settled.current && update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  if (pathname.startsWith("/contact")) return null;

  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-30 bg-white px-5 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 shadow-[0_-1px_0_#eee] transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${show ? "" : "translate-y-full"}`}
    >
      <Link href="/contact" className="btn btn-accent block rounded-full py-[15px] text-center font-bold">
        お問い合わせ
      </Link>
    </div>
  );
}
