import Link from "next/link";
export default function Missing() {
  return (
    <div className="wrap py-40">
      <span className="eyebrow">404 / Page missing</span>
      <h1 className="build">Loose end.</h1>
      <p className="lead mb-8">
        This link doesn’t lead anywhere. Pick up the thread with my projects.
      </p>
      <Link className="pill" href="/work">
        Explore work →
      </Link>
    </div>
  );
}
