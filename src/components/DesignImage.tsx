"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { src: string; alt: string; width: number; height: number; eager?: boolean; contain?: boolean };

export default function DesignImage({ src, alt, width, height, eager = false, contain = false }: Props) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  return <div className={`design-image${contain ? " contain" : ""}`} data-status={status}>
    {status !== "ready" && <span className="media-placeholder" role={status === "error" ? "status" : undefined} aria-hidden={status === "loading" ? true : undefined}>{status === "error" ? "Photo unavailable" : "Loading photo…"}</span>}
    {status !== "error" && <Image src={src} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} unoptimized onLoad={() => setStatus("ready")} onError={() => setStatus("error")} />}
  </div>;
}