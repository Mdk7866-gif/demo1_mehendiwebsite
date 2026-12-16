"use client";

import { useRef, useState } from "react";
import { categories, categoryKeys, designName, rupees, type Category, type Design } from "@/data/designs";
import { whatsappUrl } from "@/data/site";
import { useDemoCatalog } from "./DemoCatalogProvider";
import DesignImage from "./DesignImage";

const pageSize = 12;

export default function SampleGallery({ initial }: { initial: Design[] }) {
  const { designs } = useDemoCatalog(initial);
  const [filter, setFilter] = useState<Category | "all">("all");
  const [limit, setLimit] = useState(pageSize);
  const [selected, setSelected] = useState<Design | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const cards = useRef(new Map<string, HTMLButtonElement>());
  const filtered = filter === "all" ? designs : designs.filter((design) => design.category === filter);
  const firstNew = filtered[limit]?.id;

  function openDesign(design: Design) {
    setSelected(design);
    dialog.current?.showModal();
  }

  return (
    <section className="gallery-section shell" id="designs" aria-labelledby="gallery-title">
      <div className="section-heading">
        <div><p className="eyebrow">The design collection</p><h2 id="gallery-title">Find your mehendi style</h2></div>
        <p>Pick an occasion, then tap any design to see it up close.</p>
      </div>
      <div className="filters" role="group" aria-label="Filter designs by occasion">
        {(["all", ...categoryKeys] as const).map((key) => <button key={key} type="button" aria-pressed={filter === key} onClick={() => { setFilter(key); setLimit(pageSize); }}>{key === "all" ? "All designs" : categories[key]}</button>)}
      </div>
      <p className="result-count" role="status">Showing {Math.min(limit, filtered.length)} of {filtered.length} {filtered.length === 1 ? "design" : "designs"}</p>
      {filtered.length === 0 ? <div className="empty-state">No designs in this category yet.</div> : <ul className="sample-grid">
        {filtered.slice(0, limit).map((design) => <li key={design.id}>
          <button type="button" className="sample-card" onClick={() => openDesign(design)} ref={(element) => { if (element) cards.current.set(design.id, element); else cards.current.delete(design.id); }}>
            <DesignImage key={design.image} src={design.image} width={design.width} height={design.height} alt="" />
            <span className="sample-caption"><span>{designName(design)}</span><strong>{rupees.format(design.price)}</strong></span>
          </button>
        </li>)}
      </ul>}
      {firstNew && <div className="gallery-more"><button type="button" className="button button-outline" onClick={(event) => {
        const keyboard = event.detail === 0;
        setLimit((current) => current + pageSize);
        if (keyboard) requestAnimationFrame(() => cards.current.get(firstNew)?.focus());
      }}>Show more designs <span aria-hidden="true">↓</span></button></div>}
      <dialog ref={dialog} className="design-dialog" aria-labelledby="design-dialog-title" onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="dialog-body">
          <button type="button" className="dialog-close" aria-label="Close design preview" onClick={() => dialog.current?.close()}>×</button>
          {selected && <>
            <DesignImage key={selected.image} src={selected.image} width={selected.width} height={selected.height} alt={`${designName(selected)} mehendi design`} eager contain />
            <div className="dialog-caption"><div><p className="eyebrow">{categories[selected.category]}</p><h2 id="design-dialog-title">{designName(selected)}</h2><p className="dialog-price">{rupees.format(selected.price)}</p></div>
              <a className="button button-primary" href={whatsappUrl(`Hi! I’d like to enquire about ${designName(selected)} (${rupees.format(selected.price)}) mehendi.`)} target="_blank" rel="noopener noreferrer">Ask about this design</a>
            </div>
          </>}
        </div>
      </dialog>
    </section>
  );
}
