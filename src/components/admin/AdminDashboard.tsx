"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { CATEGORIES, SUBGROUPS } from "@/content/categories";
import type { AdminTribute } from "@/lib/data";
import type { TributeStatus } from "@/lib/models/Tribute";
import { deleteTribute, updateTribute } from "@/app/admin/actions";
import { Icon } from "../ui/Icon";
import { TributeText } from "../tributes/text";

const fmt = (iso: string) => new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

const textFields = [
  { key: "name", label: "Author name", max: 120, required: true },
  { key: "role", label: "Role or relationship shown to visitors", max: 160 },
  { key: "title", label: "Title", max: 200, required: true },
  { key: "subtitle", label: "Subtitle", max: 200 },
  { key: "signPrefix", label: "Sign-off introduction", max: 80 },
  { key: "sign", label: "Signature", max: 120 },
] as const;

function TributeEditor({ t: tribute, pending, error, onSave, onCancel }: {
  t: AdminTribute;
  pending: boolean;
  error: string;
  onSave: (fields: Record<string, string>) => void;
  onCancel: () => void;
}) {
  const [t] = useState(tribute);
  const [cat, setCat] = useState(t.cat);
  const body = t.paras.join("\n\n");

  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const before = {
      category: t.cat, subgroup: t.sub, body,
      ...Object.fromEntries(textFields.map(({ key }) => [key, t[key] ?? ""])),
    } as Record<string, string>;
    const changes = Object.fromEntries(
      [...new FormData(e.currentTarget)].filter(([key, value]) => typeof value === "string" && value !== before[key]),
    ) as Record<string, string>;
    if (Object.keys(changes).length) onSave(changes);
    else onCancel();
  };

  return (
    <form className="admin-tribute-form" aria-label="Edit tribute" onSubmit={save}>
      <h4>Edit tribute</h4>
      {error && <p className="form-error" role="alert">{error}</p>}
      <fieldset className="admin-edit" disabled={pending}>
        <label>Chapter
          <select name="category" value={cat} onChange={(e) => setCat(e.target.value as typeof cat)}>
            {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </label>
        <label>Group
          <input name="subgroup" list={`subs-${t.id}`} defaultValue={t.sub} maxLength={80} />
          <datalist id={`subs-${t.id}`}>{(SUBGROUPS[cat] ?? []).map((s) => <option key={s} value={s} />)}</datalist>
        </label>
        {textFields.map((field) => (
          <label key={field.key}>{field.label}
            <input name={field.key} defaultValue={t[field.key] ?? ""} maxLength={field.max} required={"required" in field} />
          </label>
        ))}
        <label className="admin-edit-body">Tribute text
          <textarea name="body" defaultValue={body} rows={10} maxLength={12000} required />
        </label>
      </fieldset>
      <div className="admin-form-buttons">
        <button type="submit" className="abtn abtn-primary" disabled={pending}>{pending ? "Saving…" : "Save changes"}</button>
        <button type="button" className="abtn" onClick={onCancel} disabled={pending}>Cancel</button>
      </div>
    </form>
  );
}

function TributeRow({ t, onDone }: { t: AdminTribute; onDone: (msg: string, ok: boolean) => void }) {
  const [editing, setEditing] = useState(false);
  const [editError, setEditError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pending, start] = useTransition();

  const run = (status: TributeStatus) =>
    start(async () => {
      const res = await updateTribute({ id: t.id, status });
      onDone(res.ok ? res.message ?? "Saved." : res.error, res.ok);
    });
  const closeEditor = () => {
    setEditing(false);
    setEditError("");
  };
  const save = (fields: Record<string, string>) =>
    start(async () => {
      setEditError("");
      try {
        const res = await updateTribute({ ...fields, id: t.id });
        if (!res.ok) {
          setEditError(Object.values(res.fieldErrors ?? {})[0] ?? res.error);
          return;
        }
        closeEditor();
        onDone(res.message ?? "Saved.", true);
      } catch {
        setEditError("The tribute could not be saved. Please try again.");
      }
    });
  const remove = () =>
    start(async () => {
      const res = await deleteTribute(t.id);
      onDone(res.ok ? res.message ?? "Deleted." : res.error, res.ok);
    });

  return (
    <article className={`admin-item${pending ? " busy" : ""}`}>
      <header>
        <div>
          <h3>{t.name}</h3>
          <p className="admin-muted">
            {t.role || t.relationship}
            {t.email && <> · <a href={`mailto:${t.email}`}>{t.email}</a></>}
            {" · "}{t.source === "seed" ? "From the family’s collection" : `Submitted ${fmt(t.createdAt)}`}
          </p>
        </div>
        <span className={`badge badge-${t.status}`}>{t.status}</span>
      </header>

      <details>
        <summary><Icon name="eye" size={16} /> Read tribute ({t.paras.join(" ").split(/\s+/).length} words)</summary>
        <div className="admin-text">
          <p><strong>{t.title}</strong>{t.subtitle && <><br />{t.subtitle}</>}</p>
          <TributeText paras={t.paras} />
        </div>
      </details>
      {t.photoUrl && (
        <a href={t.photoUrl} target="_blank" rel="noreferrer" className="admin-photo">
          <Image src={t.photoUrl} alt={`Photo from ${t.name}`} width={120} height={120} unoptimized />
          <span>View photograph</span>
        </a>
      )}

      {editing ? <TributeEditor t={t} pending={pending} error={editError} onSave={save} onCancel={closeEditor} /> : (
        <footer>
          <button className="abtn" disabled={pending} onClick={() => { setConfirmDelete(false); setEditing(true); }}>Edit tribute</button>
          {t.status !== "approved" && <button className="abtn abtn-primary" disabled={pending} onClick={() => run("approved")}>Publish</button>}
          {t.status !== "rejected" && <button className="abtn" disabled={pending} onClick={() => run("rejected")}>{t.status === "approved" ? "Unpublish" : "Decline"}</button>}
          {t.status !== "pending" && <button className="abtn" disabled={pending} onClick={() => run("pending")}>Back to review</button>}
          <span className="spacer" />
          {confirmDelete ? (
            <>
              <span className="admin-muted">Delete forever?</span>
              <button className="abtn abtn-danger" disabled={pending} onClick={remove}>Yes, delete</button>
              <button className="abtn" onClick={() => setConfirmDelete(false)}>Cancel</button>
            </>
          ) : (
            <button className="abtn abtn-ghost" onClick={() => setConfirmDelete(true)} aria-label={`Delete tribute from ${t.name}`}><Icon name="trash" size={16} /></button>
          )}
        </footer>
      )}
    </article>
  );
}

export function AdminDashboard({
  status,
  tributes,
  counts,
  candles,
}: {
  status: TributeStatus;
  tributes: AdminTribute[];
  counts: Record<TributeStatus, number>;
  candles: number;
}) {
  const router = useRouter();
  const [notice, setNotice] = useState<{ msg: string; ok: boolean } | null>(null);
  const tabs: { id: TributeStatus; label: string }[] = [
    { id: "pending", label: "Awaiting review" },
    { id: "approved", label: "Published" },
    { id: "rejected", label: "Declined" },
  ];
  const done = (msg: string, ok: boolean) => {
    setNotice({ msg, ok });
    router.refresh();
    setTimeout(() => setNotice(null), 3500);
  };

  return (
    <>
      <div className="admin-stats">
        <div><b>{counts.pending}</b><span>awaiting review</span></div>
        <div><b>{counts.approved}</b><span>published tributes</span></div>
        <div><b>{candles.toLocaleString("en-GB")}</b><span>candles lit</span></div>
      </div>

      <nav className="admin-tabs" aria-label="Tribute status">
        {tabs.map((t) => (
          <Link key={t.id} href={`/admin?status=${t.id}`} className={status === t.id ? "on" : ""} aria-current={status === t.id ? "page" : undefined}>
            {t.label} <em>{counts[t.id]}</em>
          </Link>
        ))}
      </nav>

      {notice && <div className={`admin-notice ${notice.ok ? "ok" : "bad"}`} role="status">{notice.msg}</div>}

      {tributes.length === 0 ? (
        <div className="admin-empty">
          {status === "pending" ? "No new tributes to review. You’re all caught up." : "Nothing here yet."}
        </div>
      ) : (
        <div className="admin-list">
          {tributes.map((t) => <TributeRow key={`${t.id}-${t.status}`} t={t} onDone={done} />)}
        </div>
      )}
    </>
  );
}
