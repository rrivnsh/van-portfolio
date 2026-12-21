export const InteractiveBackground = () => (
  <div
    className="fixed inset-0 pointer-events-none z-0 overflow-hidden hidden dark:block"
    aria-hidden="true"
  >
    <div
      className="absolute inset-x-0 top-0 h-[420px]"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 255, 255, 0.035) 0%, rgba(255, 255, 255, 0) 75%)",
      }}
    />
  </div>
);
