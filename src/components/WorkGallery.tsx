"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { asset } from "@/lib/paths";

export function WorkGallery({ title, mainPhoto, subPhotos }: { title: string; mainPhoto: string; subPhotos: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<{ src: string; alt: string } | null>(null);
  const [closing, setClosing] = useState(false);
  const photos = [
    { src: mainPhoto, alt: title },
    ...subPhotos.map((src, i) => ({ src, alt: `${title}（${i + 1}）` })),
  ];

  function show(i: number) {
    setOpen(photos[i]);
    setClosing(false);
    dialog.current?.showModal();
  }

  function close() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) dialog.current?.close();
    else setClosing(true);
  }

  return (
    <>
      <button type="button" onClick={() => show(0)} aria-label={`${title}の写真を拡大`} className="relative block aspect-[16/8] cursor-zoom-in overflow-hidden rounded-[20px]">
        <Image
          src={asset(mainPhoto)}
          alt={title}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1112px) 1072px, 100vw"
          className="object-cover"
        />
      </button>
      {subPhotos.length > 0 && (
        <div className="grid grid-cols-3 gap-[clamp(8px,1.4vw,16px)]">
          {photos.slice(1).map((p, i) => (
            <button key={p.src} type="button" onClick={() => show(i + 1)} aria-label={`${p.alt}を拡大`} className="relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl">
              <Image src={asset(p.src)} alt={p.alt} fill sizes="(min-width: 768px) 340px, 33vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dialog}
        aria-label={open?.alt}
        data-closing={closing || undefined}
        onCancel={e => {
          e.preventDefault();
          close();
        }}
        onAnimationEnd={e => {
          if (closing && e.target === e.currentTarget) {
            setClosing(false);
            dialog.current?.close();
          }
        }}
        onClose={() => setOpen(null)}
        onClick={e => {
          if (!(e.target instanceof HTMLImageElement)) close();
        }}
        className="lightbox m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-black/85"
      >
        {open && (
          <div className="flex size-full items-center justify-center p-[clamp(16px,4vw,48px)] pt-16">
            <Image src={asset(open.src)} alt={open.alt} width={0} height={0} sizes="100vw" loading="eager" className="h-auto max-h-full w-auto max-w-full rounded-lg" />
          </div>
        )}
        <button
          type="button"
          aria-label="閉じる"
          className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-white text-ink shadow-md md:right-5 md:top-5"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
            <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
