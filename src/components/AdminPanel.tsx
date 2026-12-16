"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { categories, categoryKeys, designName, rupees, type Category, type Design } from "@/data/designs";
import { useDemoCatalog } from "./DemoCatalogProvider";
import DesignImage from "./DesignImage";

const demoPassword = "1234"; // Deliberately public. This is not authentication.
const formats = ["image/jpeg", "image/png", "image/webp"];

async function preparePhoto(file: File): Promise<Pick<Design, "image" | "width" | "height">> {
  if (!formats.includes(file.type) || file.size > 12 * 1024 * 1024) {
    throw new Error("Choose a JPEG, PNG or WebP photo under 12 MB.");
  }
  const photo = await createImageBitmap(file).catch(() => { throw new Error("Could not read that photo. Please try another file."); });
  try {
    const scale = Math.min(1, 960 / photo.width, 1100 / photo.height);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(photo.width * scale));
    canvas.height = Math.max(1, Math.round(photo.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not prepare the photo in this browser.");
    context.drawImage(photo, 0, 0, canvas.width, canvas.height);
    const image = canvas.toDataURL("image/webp", 0.8);
    if (!image.startsWith("data:image/webp;")) throw new Error("This browser could not create a WebP photo.");
    return { image, width: canvas.width, height: canvas.height };
  } finally {
    photo.close();
  }
}

function DesignForm({ editing, onCancel, onSave }: { editing: Design | null; onCancel: () => void; onSave: (design: Design) => void }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    const category = String(form.get("category")) as Category;
    const price = Number(form.get("price"));
    const file = form.get("photo");
    if (!title || !categoryKeys.includes(category) || !Number.isSafeInteger(price) || price < 1 || price > 1000000) {
      setError("Enter a name, select an occasion and provide a whole rupee price from ₹1 to ₹10,00,000.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const media = file instanceof File && file.size > 0 ? await preparePhoto(file) : editing;
      if (!media) throw new Error("Choose a photo to add this design.");
      const id = editing?.id ?? `demo-${Array.from(crypto.getRandomValues(new Uint32Array(3)), (part) => part.toString(16)).join("-")}`;
      onSave({ id, category, title, price, image: media.image, width: media.width, height: media.height });
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not save the design.");
    } finally {
      setBusy(false);
    }
  }

  return <form className="admin-form" onSubmit={save}>
    <h2>{editing ? "Edit design" : "Add a design"}</h2>
    <fieldset disabled={busy}>
      <label>Design name<input id="design-name" name="title" required maxLength={70} defaultValue={editing ? designName(editing) : ""} placeholder="e.g. Floral bridal mehendi" /></label>
      <label>Occasion<select name="category" defaultValue={editing?.category ?? "bridal"}>{categoryKeys.map((key) => <option key={key} value={key}>{categories[key]}</option>)}</select></label>
      <label>Price (₹)<input name="price" type="number" inputMode="numeric" required min={1} max={1000000} step={1} defaultValue={editing?.price} placeholder="e.g. 500" /></label>
      <label>{editing ? "Replace photo (optional)" : "Mehendi photo"}<input name="photo" type="file" accept={formats.join(",")} required={!editing} aria-describedby="photo-help" /></label>
      <p id="photo-help" className="field-help">JPEG, PNG or WebP · Up to 12 MB</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions"><button className="button button-primary" type="submit">{busy ? "Preparing…" : editing ? "Save changes" : "Add design"}</button>{editing && <button className="button button-outline" type="button" onClick={onCancel}>Cancel edit</button>}</div>
    </fieldset>
  </form>;
}

export default function AdminPanel({ initial }: { initial: Design[] }) {
  const { designs, updateDesigns, unlocked, setUnlocked } = useDemoCatalog(initial);
  const [authError, setAuthError] = useState("");
  const [editing, setEditing] = useState<Design | null>(null);
  const [formVersion, setFormVersion] = useState(0);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const formArea = useRef<HTMLDivElement>(null);

  function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (new FormData(event.currentTarget).get("password") !== demoPassword) {
      setAuthError("That password didn’t match. Try the demo password below.");
      return;
    }
    setAuthError("");
    setUnlocked(true);
    requestAnimationFrame(() => formArea.current?.querySelector("input")?.focus({ preventScroll: true }));
  }

  function edit(design: Design) {
    setEditing(design);
    setNotice("");
    requestAnimationFrame(() => formArea.current?.querySelector("input")?.focus());
  }

  function save(design: Design) {
    updateDesigns((current) => editing ? current.map((item) => item.id === design.id ? design : item) : [design, ...current]);
    setNotice(`${designName(design)} ${editing ? "updated" : "added"}.`);
    setEditing(null);
    setSearch("");
    setFormVersion((version) => version + 1);
    requestAnimationFrame(() => formArea.current?.querySelector("input")?.focus({ preventScroll: true }));
  }

  function remove(design: Design) {
    if (!window.confirm(`Delete ${designName(design)} from this demo?`)) return;
    updateDesigns((current) => current.filter((item) => item.id !== design.id));
    if (editing?.id === design.id) setEditing(null);
    setNotice(`${designName(design)} deleted.`);
  }

  if (!unlocked) return <div className="shell admin-locked">
    <form className="admin-form" onSubmit={unlock}>
      <p className="eyebrow">Demo only</p><h1>Studio admin</h1>
      <p>Unlock the demo to add photos, change prices or remove designs.</p>
      <label>Demo password<input name="password" type="password" inputMode="numeric" required autoComplete="off" aria-describedby="password-hint" aria-invalid={Boolean(authError)} /></label>
      <p id="password-hint" className="field-help">Try <strong>1234</strong>. This is not a secure login.</p>
      {authError && <p className="form-error" role="alert">{authError}</p>}
      <button type="submit" className="button button-primary">Unlock admin</button>
    </form>
  </div>;

  const query = search.trim().toLowerCase();
  const matching = designs.filter((design) => `${designName(design)} ${categories[design.category]}`.toLowerCase().includes(query));

  return <div className="shell admin-page">
    <div className="admin-heading"><div><p className="eyebrow">Demo workspace</p><h1>Studio admin</h1><p>Changes appear on Samples in this tab and reset when you refresh.</p></div><button type="button" className="button button-outline" onClick={() => { setUnlocked(false); setEditing(null); setSearch(""); setNotice(""); }}>Lock admin</button></div>
    <p className="admin-notice" role="status">{notice}</p>
    <div className="admin-grid">
      <div ref={formArea}><DesignForm key={`${editing?.id ?? "new"}-${formVersion}`} editing={editing} onCancel={() => setEditing(null)} onSave={save} /></div>
      <section className="inventory" aria-labelledby="inventory-heading">
        <div className="inventory-header"><div><h2 id="inventory-heading">Gallery designs</h2><Link href="/samples" className="text-link">View Samples ↗</Link></div><label className="inventory-search">Search designs<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} /></label></div>
        <p className="result-count" role="status">{matching.length} {matching.length === 1 ? "design" : "designs"}</p>
        {matching.length === 0 ? <p className="empty-state">No designs found.</p> : <ul className="inventory-list">
          {matching.map((design) => <li key={design.id}>
            <DesignImage key={design.image} src={design.image} width={design.width} height={design.height} alt="" />
            <div className="inventory-info"><strong>{designName(design)}</strong><span>{rupees.format(design.price)}</span></div>
            <div className="inventory-actions"><button type="button" aria-label={`Edit ${designName(design)}`} onClick={() => edit(design)}>Edit</button><button type="button" aria-label={`Delete ${designName(design)}`} onClick={() => remove(design)}>Delete</button></div>
          </li>)}
        </ul>}
      </section>
    </div>
  </div>;
}
