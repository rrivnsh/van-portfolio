export const InteractiveBackground = () => (
  <div
    className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    aria-hidden="true"
  >
    {/* Pure radial-gradient ambient glows (zero giant Gaussian blur passes on mobile GPUs) */}
    <div
      className="absolute -top-48 -left-48 w-[820px] h-[820px] rounded-full pointer-events-none"
      style={{
        background:
          'radial-gradient(circle, rgba(52, 211, 153, 0.055) 0%, rgba(16, 185, 129, 0.02) 38%, rgba(16, 185, 129, 0) 70%)',
      }}
    />

    <div
      className="absolute top-1/3 -right-24 w-[760px] h-[760px] rounded-full pointer-events-none"
      style={{
        background:
          'radial-gradient(circle, rgba(56, 189, 248, 0.045) 0%, rgba(14, 165, 233, 0.015) 38%, rgba(14, 165, 233, 0) 70%)',
      }}
    />

    <div
      className="absolute -bottom-24 left-1/4 w-[860px] h-[860px] rounded-full pointer-events-none"
      style={{
        background:
          'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, rgba(99, 102, 241, 0.018) 38%, rgba(99, 102, 241, 0) 70%)',
      }}
    />
  </div>
);
