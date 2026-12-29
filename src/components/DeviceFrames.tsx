import type { ProjectImage } from "@/assets/projects";
import { LazyImage } from "./LazyImage";

interface FrameProps {
  image: ProjectImage;
  alt: string;
}

export const BrowserFrame = ({ image, alt, label }: FrameProps & { label: string }) => (
  <div className="browser">
    <div className="browser-bar" aria-hidden="true">
      <i />
      <i />
      <i />
      <span>{label}</span>
    </div>
    <LazyImage image={image} alt={alt} />
  </div>
);

export const PhoneFrame = ({ image, alt }: FrameProps) => (
  <div className="phone">
    <LazyImage image={image} alt={alt} />
  </div>
);
