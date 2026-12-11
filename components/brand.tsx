import Link from "next/link";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="BNCC home">
      <span className="brandMark" aria-hidden="true">B</span>
      <span><strong>BNCC INC</strong><small>CONSULTING</small></span>
    </Link>
  );
}
