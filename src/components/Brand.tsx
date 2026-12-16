import Link from "next/link";
import { site } from "@/data/site";

export function FloralMark({ className }: { className?: string }) {
  return (
    <svg className={className} width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <path d="M20 15c-6.2-2-6-8.1 0-12 6 3.9 6.2 10 0 12Zm5 5c2-6.2 8.1-6 12 0-3.9 6-10 6.2-12 0Zm-5 5c6.2 2 6 8.1 0 12-6-3.9-6.2-10 0-12Zm-5-5c-2 6.2-8.1 6-12 0 3.9-6 10-6.2 12 0Z" />
      <path d="M15 15C10 16 8 13 8 8c5 0 8 2 7 7Zm10 0c-1-5 2-7 7-7 0 5-2 8-7 7Zm0 10c5-1 7 2 7 7-5 0-8-2-7-7Zm-10 0c1 5-2 7-7 7 0-5 2-8 7-7Z" /><circle cx="20" cy="20" r="2.2" />
    </svg>
  );
}

export default function Brand() {
  return <Link href="/samples" className="brand"><span className="brand-mark"><FloralMark /></span>{site.name}</Link>;
}