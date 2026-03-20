export function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(59,158,255,0.08)] ${className}`}
    >
      {children}
    </div>
  );
}
