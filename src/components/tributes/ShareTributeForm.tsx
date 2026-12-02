"use client";

import { useEffect, useRef, useState, type DragEvent, type FormEvent } from "react";
import { RELATIONSHIPS } from "@/lib/validation";
import { CandleFigure } from "../ui/CandleFigure";
import { Icon } from "../ui/Icon";

type Errors = Partial<Record<"name" | "relationship" | "email" | "tribute" | "consent" | "photo" | "form", string>>;

/** Shrinks large photos in the browser before upload (max 1800px, JPEG). */
async function downscale(file: File): Promise<File> {
  if (file.size < 1.5 * 1024 * 1024 || !/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  try {
    const bmp = await createImageBitmap(file);
    const s = Math.min(1, 1800 / Math.max(bmp.width, bmp.height));
    const canvas = Object.assign(document.createElement("canvas"), { width: Math.round(bmp.width * s), height: Math.round(bmp.height * s) });
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

function validate(f: FormData): Errors {
  const e: Errors = {};
  if (String(f.get("name") ?? "").trim().length < 2) e.name = "Please share your name.";
  if (!f.get("relationship")) e.relationship = "Please choose how you knew him.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(f.get("email") ?? "").trim())) e.email = "Please enter a valid email address.";
  if (String(f.get("tribute") ?? "").trim().length < 4) e.tribute = "Please write a few words — even one memory is enough.";
  if (f.get("consent") !== "on") e.consent = "Please give consent so we can publish your tribute.";
  return e;
}

export function ShareTributeForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [words, setWords] = useState(0);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [over, setOver] = useState(false);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const pick = async (file?: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setErrors((e) => ({ ...e, photo: "Please choose an image file." }));
    const small = await downscale(file);
    if (small.size > 5 * 1024 * 1024) return setErrors((e) => ({ ...e, photo: "Please choose a photograph under 5 MB." }));
    setErrors((e) => ({ ...e, photo: undefined }));
    setPhoto(small);
    setPreview(URL.createObjectURL(small));
  };

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const errs = validate(fd);
    setErrors(errs);
    if (Object.keys(errs).length) {
      ev.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    fd.delete("photoPicker");
    if (photo) fd.set("photo", photo);
    setSending(true);
    try {
      const res = await fetch("/api/tributes", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors({ ...(data.fieldErrors ?? {}), form: data.error ?? "Something went wrong. Please try again." });
        return;
      }
      setDone(true);
    } catch {
      setErrors({ form: "You appear to be offline. Please try again." });
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    formRef.current?.reset();
    setPhoto(null);
    setPreview(null);
    setWords(0);
    setErrors({});
    setDone(false);
    setTimeout(() => formRef.current?.querySelector<HTMLInputElement>("#tName")?.focus(), 50);
  };

  const clear = (k: keyof Errors) => errors[k] && setErrors((e) => ({ ...e, [k]: undefined, form: undefined }));
  const field = (k: keyof Errors) => `field${errors[k] ? " err" : ""}`;
  const onDrop = (e: DragEvent) => { e.preventDefault(); setOver(false); void pick(e.dataTransfer.files[0]); };

  return (
    <div className="form-card rv d1">
      <h3>Submit Your Tribute</h3>
      <form ref={formRef} onSubmit={submit} noValidate aria-hidden={done}>
        <div className="row2">
          <div className={field("name")}>
            <label htmlFor="tName">Full Name</label>
            <input id="tName" name="name" autoComplete="name" maxLength={120} required onChange={() => clear("name")} aria-invalid={!!errors.name} aria-describedby="e-name" />
            <div className="msg" id="e-name">{errors.name}</div>
          </div>
          <div className={field("relationship")}>
            <label htmlFor="tRel">Relationship to Engr. S. A. Idowu</label>
            <select id="tRel" name="relationship" required defaultValue="" onChange={() => clear("relationship")} aria-invalid={!!errors.relationship} aria-describedby="e-rel">
              <option value="">Choose…</option>
              {RELATIONSHIPS.map((r) => <option key={r}>{r}</option>)}
            </select>
            <div className="msg" id="e-rel">{errors.relationship}</div>
          </div>
        </div>
        <div className={field("email")}>
          <label htmlFor="tEmail">Email Address <small>(not publicly displayed)</small></label>
          <input id="tEmail" name="email" type="email" autoComplete="email" maxLength={200} required onChange={() => clear("email")} aria-invalid={!!errors.email} aria-describedby="e-email" />
          <div className="msg" id="e-email">{errors.email}</div>
        </div>
        <div className={field("tribute")}>
          <label htmlFor="tMsg">Your Tribute or Memory <span className="count">{words} word{words === 1 ? "" : "s"}</span></label>
          <textarea
            id="tMsg"
            name="tribute"
            required
            maxLength={12000}
            placeholder="A memory, a lesson, a moment you shared…"
            onChange={(e) => { clear("tribute"); setWords(e.target.value.trim().split(/\s+/).filter(Boolean).length); }}
            aria-invalid={!!errors.tribute}
            aria-describedby="e-msg"
          />
          <div className="msg" id="e-msg">{errors.tribute}</div>
        </div>
        <div className={field("photo")}>
          <label htmlFor="tPhoto">Upload a Photograph <small>(optional)</small></label>
          <label
            className={`drop${over ? " over" : ""}`}
            onDragEnter={(e) => { e.preventDefault(); setOver(true); }}
            onDragOver={(e) => e.preventDefault()}
            onDragLeave={() => setOver(false)}
            onDrop={onDrop}
          >
            <span className={`thumb${preview ? " has" : ""}`} style={preview ? { backgroundImage: `url(${preview})` } : undefined}>
              <Icon name="upload" />
            </span>
            <span>
              <b>{photo ? photo.name : "Choose or drop a photograph"}</b>
              <span>{photo ? "Tap to change photograph" : "JPG, PNG or WebP · up to 5 MB"}</span>
            </span>
            <input id="tPhoto" name="photoPicker" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(e) => void pick(e.target.files?.[0])} />
          </label>
          <div className="msg">{errors.photo}</div>
        </div>
        {/* Honeypot: hidden from people, tempting to bots */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
        <label className={`consent${errors.consent ? " err" : ""}`}>
          <input type="checkbox" name="consent" required onChange={() => clear("consent")} />
          <span>I consent to my tribute and any accompanying photographs being published on this website.</span>
        </label>
        {errors.form && <p className="form-error" role="alert">{errors.form}</p>}
        <button className="btn btn-royal" type="submit" disabled={sending} style={{ width: "100%", justifyContent: "center" }}>
          {sending ? "Sending…" : "Submit Tribute"} <Icon name="arrow" />
        </button>
        <p className="form-note">All submissions are reviewed before publication. Your personal contact information will not be displayed publicly.</p>
      </form>
      <div className={`form-success${done ? " on" : ""}`} aria-live="polite">
        {done && (
          <>
            <div className="candle-stage lit">
              <CandleFigure haloStyle={{ bottom: 70, width: 220, height: 220, marginLeft: -110 }} />
            </div>
            <h4>Thank you for remembering him</h4>
            <p>Your tribute has been received and will be reviewed before publication. A new light will join the others.</p>
            <button className="btn btn-ghost" onClick={reset} style={{ color: "var(--ink)", borderColor: "#cfe0f7" }}>Share another memory</button>
          </>
        )}
      </div>
    </div>
  );
}
