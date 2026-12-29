interface BrowserFrameProps {
  src: string;
  alt: string;
  label: string;
  width?: number;
  height?: number;
}

export const BrowserFrame = ({
  src,
  alt,
  label,
  width = 1280,
  height = 800,
}: BrowserFrameProps) => (
  <div className="browser">
    <div className="browser-bar" aria-hidden="true">
      <i />
      <i />
      <i />
      <span>{label}</span>
    </div>
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
  </div>
);

export const PhoneFrame = ({ src, alt }: { src: string; alt: string }) => (
  <div className="phone">
    <img src={src} alt={alt} width={480} height={1039} loading="lazy" decoding="async" />
  </div>
);
