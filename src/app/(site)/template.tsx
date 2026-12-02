/** Re-mounts on every navigation, giving each page its gentle fade-in. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page">{children}</div>;
}
