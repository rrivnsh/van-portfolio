export const InteractiveBackground = () => (
  <div
    className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    aria-hidden="true"
  >
    {/* Subtle global ambient glow accents */}
    <div
      className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none"
      style={{
        background:
          'radial-gradient(circle, rgba(52, 211, 153, 0.05) 0%, rgba(16, 185, 129, 0) 70%)',
      }}
    />

    <div
      className="absolute top-1/3 right-10 w-[550px] h-[550px] rounded-full blur-[170px] pointer-events-none"
      style={{
        background:
          'radial-gradient(circle, rgba(56, 189, 248, 0.04) 0%, rgba(14, 165, 233, 0) 70%)',
      }}
    />

    <div
      className="absolute bottom-10 left-1/3 w-[650px] h-[650px] rounded-full blur-[180px] pointer-events-none"
      style={{
        background:
          'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, rgba(99, 102, 241, 0) 70%)',
      }}
    />
  </div>
);
