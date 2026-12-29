const files = import.meta.glob<string>("./**/*.webp", { eager: true, import: "default" });

export interface ProjectImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

/** every name.webp needs a name-small.webp at 60% of its width */
export const projectImage = (name: string, width: number, height: number): ProjectImage => {
  const src = files[`./${name}.webp`];
  const small = files[`./${name}-small.webp`];
  if (!src || !small) throw new Error(`missing image: ${name}`);
  return { src, srcSet: `${small} ${Math.round(width * 0.6)}w, ${src} ${width}w`, width, height };
};
