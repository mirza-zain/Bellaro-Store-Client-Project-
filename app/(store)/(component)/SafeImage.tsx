'use client';

import Image, { type ImageProps } from "next/image";
import { useEffect, useState } from "react";
import { PRODUCT_IMAGE_FALLBACK } from "@/app/lib/utils/image";

type SafeImageProps = ImageProps & {
  /** Shown only after both the optimized and direct source fail. */
  fallbackSrc?: string;
};

/**
 * next/image with a two-step recovery path.
 *
 * The on-demand `/_next/image` optimizer occasionally fails for an individual
 * image (cold cache, timeout, mobile network hiccup) and leaves a broken icon
 * on the page. On the first error we retry the same image with `unoptimized`,
 * which loads it straight from Cloudinary/Unsplash. Only if that also fails do
 * we fall back to a bundled placeholder, so a card never renders as broken.
 */
export default function SafeImage({
  src,
  fallbackSrc = PRODUCT_IMAGE_FALLBACK,
  unoptimized,
  onError,
  ...rest
}: SafeImageProps) {
  const [attempt, setAttempt] = useState(0);

  // A new source (e.g. next photo in the gallery) gets a fresh recovery path.
  useEffect(() => {
    setAttempt(0);
  }, [src]);

  const currentSrc = attempt >= 2 ? fallbackSrc : src;

  return (
    <Image
      {...rest}
      src={currentSrc}
      unoptimized={unoptimized || attempt >= 1}
      onError={(event) => {
        if (attempt < 2) {
          setAttempt((value) => value + 1);
        }
        onError?.(event);
      }}
    />
  );
}
