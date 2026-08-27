"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";

// Lottie playback needs the browser (canvas), so this stays a client
// component and gets imported into the server-rendered ContactSection.
export function PartnershipAnimation() {
  return (
    <DotLottieReact
      src="/Partnership.lottie"
      loop
      autoplay
      className="h-full w-full p-4"
    />
  );
}
