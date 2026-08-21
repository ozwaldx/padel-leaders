import Link from "next/link";
import { CourtMark } from "./CourtMark";

export function Header() {
  return (
    <header className="top wrap">
      <Link className="brand" href="/">
        <CourtMark className="brand-mark" />
        <span className="brand-name">
          Padel <em>Leaders</em>
        </span>
      </Link>
      <div className="nav-meta">
        <span className="nav-kicker">The room is the product</span>
        <Link className="btn btn-ball" href="/join">
          Ask to join
        </Link>
      </div>
    </header>
  );
}
