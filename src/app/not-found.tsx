import Link from "next/link";

export default function NotFound() {
  return (
    <div className="simple-page">
      <p className="eyebrow">Page not found</p>
      <h1 className="h-section">This page isn’t here.</h1>
      <p>The memory you are looking for may have moved.</p>
      <Link className="btn btn-royal" href="/">Return home</Link>
    </div>
  );
}
