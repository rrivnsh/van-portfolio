import type { CSSProperties } from "react";
import { projectImage } from "@/assets/projects";
import { LazyImage } from "@/components";

// pieces of the tr-moments.my.id home page at 1440x900. at is x, y, width in percent of the screen
const LAYERS = [
  { image: projectImage("tr-moments/background", 1440, 836), at: [0, 7.11, 100] },
  { image: projectImage("tr-moments/navigation", 1440, 78), at: [0, 0, 100] },
  { image: projectImage("tr-moments/headline", 616, 679), at: [8.06, 16.67, 42.78] },
  { image: projectImage("tr-moments/invitation", 446, 594), at: [58.33, 20.56, 30.97] },
  { image: projectImage("tr-moments/ribbon", 490, 122), at: [56.81, 69.11, 34.03] },
];

export const TrMoments = ({ alt }: { alt: string }) => (
  <div className="tr-stage">
    <div className="tr-screen" role="img" aria-label={alt}>
      {LAYERS.map(({ image, at }, i) => (
        <LazyImage
          key={image.src}
          image={image}
          alt=""
          style={{ "--i": i, "--x": at[0], "--y": at[1], "--w": at[2] } as CSSProperties}
        />
      ))}
    </div>
  </div>
);
