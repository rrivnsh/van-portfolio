import type { CSSProperties } from "react";
import background from "@/assets/projects/tr-moments/background.webp";
import navigation from "@/assets/projects/tr-moments/navigation.webp";
import headline from "@/assets/projects/tr-moments/headline.webp";
import invitation from "@/assets/projects/tr-moments/invitation.webp";
import ribbon from "@/assets/projects/tr-moments/ribbon.webp";

// pieces of the tr-moments.my.id home page at 1440x900. at is x, y, width in percent of the screen
const LAYERS = [
  { src: background, size: [1440, 836], at: [0, 7.11, 100] },
  { src: navigation, size: [1440, 78], at: [0, 0, 100] },
  { src: headline, size: [616, 679], at: [8.06, 16.67, 42.78] },
  { src: invitation, size: [446, 594], at: [58.33, 20.56, 30.97] },
  { src: ribbon, size: [490, 122], at: [56.81, 69.11, 34.03] },
];

export const TrMoments = ({ alt }: { alt: string }) => (
  <div className="tr-stage">
    <div className="tr-screen" role="img" aria-label={alt}>
      {LAYERS.map(({ src, size, at }, i) => (
        <img
          key={src}
          src={src}
          alt=""
          width={size[0]}
          height={size[1]}
          loading="lazy"
          decoding="async"
          style={{ "--i": i, "--x": at[0], "--y": at[1], "--w": at[2] } as CSSProperties}
        />
      ))}
    </div>
  </div>
);
