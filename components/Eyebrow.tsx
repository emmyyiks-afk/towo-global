export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`font-mono text-[13px] font-bold uppercase tracking-[.4em] text-[#B8860B] ${className}`}>{children}</div>;
}

export function BigHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`font-display text-[clamp(34px,5.5vw,62px)] font-black uppercase leading-none tracking-[-.04em] ${className}`}>{children}</h2>;
}

export function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-8 rounded-[18px] border border-line bg-[#F4EEDD] p-5 text-center">
      <b className="font-mono text-[13px] uppercase tracking-[.28em]">{title}</b>
      <p className="mx-auto mt-2 max-w-[72ch] text-mute">{children}</p>
    </div>
  );
}
