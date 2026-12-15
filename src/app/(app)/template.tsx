// Recriado a cada navegação: a página nova entra com um fade curto (120 ms).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-in fade-in animation-duration-[120ms]">{children}</div>;
}
