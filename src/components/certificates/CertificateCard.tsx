"use client";

import { useRef } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import type { Certification } from "@/data/experience";
import { StaggerItem } from "@/components/motion/Stagger";

export function CertificateCard({ certificate }: { certificate: Certification }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { name, issuer, period, image, imageWidth, imageHeight } = certificate;
  const alt = `${name} certificate from ${issuer}, ${period}`;

  return (
    <StaggerItem className="h-full">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`View certificate: ${name}`}
        className="neu-raised group flex h-full w-full flex-col overflow-hidden rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="relative m-3 block aspect-[1.414] overflow-hidden rounded-xl">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </span>

        <span className="flex flex-1 flex-col gap-2 px-6 pb-6 pt-1">
          <span className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-primary">
            {period}
            <Maximize2 className="h-4 w-4 transition-transform group-hover:scale-110" aria-hidden />
          </span>
          <span className="text-lg font-medium leading-snug text-foreground">{name}</span>
          <span className="text-sm text-muted-foreground">Awarded by {issuer}</span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={name}
        // A click on the dialog element itself is a click on the backdrop.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(92vw,1000px)] rounded-2xl bg-background p-0 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="font-medium text-foreground">{name}</p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close certificate"
              className="icon-tile h-10 w-10 shrink-0 rounded-full"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          {/* Sized from the image's shape, so the popup never jumps while it loads. */}
          <div
            className="relative mx-auto overflow-hidden rounded-xl"
            style={{
              aspectRatio: `${imageWidth} / ${imageHeight}`,
              width: `min(100%, calc(75vh * ${imageWidth / imageHeight}))`,
            }}
          >
            <Image src={image} alt={alt} fill sizes="(min-width: 1000px) 950px, 90vw" className="object-contain" />
          </div>
        </div>
      </dialog>
    </StaggerItem>
  );
}
