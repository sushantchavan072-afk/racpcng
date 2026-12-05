/** Re-mounts on every navigation, so each page plays its entrance. */
export default function Template({ children }) {
  return <div className="page-enter">{children}</div>;
}
