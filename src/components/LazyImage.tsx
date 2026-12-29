import type { CSSProperties } from "react";
import type { ProjectImage } from "@/assets/projects";

interface LazyImageProps {
  image: ProjectImage;
  alt: string;
  style?: CSSProperties;
}

// loading and sizes come before src, otherwise some browsers start the download too early
export const LazyImage = ({ image, alt, style }: LazyImageProps) => (
  <img loading="lazy" decoding="async" sizes="auto, 100vw" {...image} alt={alt} style={style} />
);
