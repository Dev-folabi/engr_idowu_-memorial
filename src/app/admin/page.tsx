import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/dal";
import { getAdminCandles, getAdminTributes, getCandleCount, getTributeCounts } from "@/lib/data";
import { TRIBUTE_STATUSES, type TributeStatus } from "@/lib/models/Tribute";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { EmblemMini } from "@/components/ui/Emblem";
import { Icon } from "@/components/ui/Icon";
import { logout } from "./actions";

export const metadata: Metadata = { title: "Family Admin" };

const candleDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Lagos",
});

async function CandleHistory({ page: requestedPage }: { page: number }) {
  const { total, named, page, pageCount, entries } = await getAdminCandles(requestedPage);

  return (
    <>
      <h1>Candles</h1>
      <div className="admin-stats">
        <div><b>{total.toLocaleString("en-GB")}</b><span>candles lit</span></div>
        <div><b>{named.toLocaleString("en-GB")}</b><span>with a name</span></div>
        <div><b>{(total - named).toLocaleString("en-GB")}</b><span>anonymous</span></div>
      </div>
      {entries.length ? (
        <>
          <div className="admin-item candle-history">
            <table>
              <caption>Candle history · newest first</caption>
              <thead><tr><th scope="col">Name</th><th scope="col">Lit at (WAT)</th></tr></thead>
              <tbody>
                {entries.map(({ _id, name, createdAt }) => (
                  <tr key={_id.toString()}>
                    <td>{name?.trim() || <span className="admin-muted">Anonymous</span>}</td>
                    <td><time dateTime={createdAt.toISOString()}>{candleDate.format(createdAt)}</time></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {pageCount > 1 && (
            <nav className="admin-pagination admin-tabs" aria-label="Candle history pages">
              {page > 1 && <Link href={`/admin?view=candles&page=${page - 1}`}>Previous</Link>}
              <span>Page {page} of {pageCount}</span>
              {page < pageCount && <Link href={`/admin?view=candles&page=${page + 1}`}>Next</Link>}
            </nav>
          )}
        </>
      ) : <div className="admin-empty">No candles have been lit yet.</div>}
    </>
  );
}

async function TributeManagement({ status }: { status: TributeStatus }) {
  const [tributes, counts, candles] = await Promise.all([getAdminTributes(status), getTributeCounts(), getCandleCount()]);
  return (
    <>
      <h1>Tributes</h1>
      <p className="admin-muted">Every tribute shared on the website waits here until you publish it.</p>
      <AdminDashboard status={status} tributes={tributes} counts={counts} candles={candles} />
    </>
  );
}

export default async function AdminPage({ searchParams }: {
  searchParams: Promise<{ view?: string; status?: string; page?: string }>;
}) {
  const admin = await requireAdmin();
  const { view, status: raw, page: rawPage } = await searchParams;
  const status: TributeStatus = (TRIBUTE_STATUSES as readonly string[]).includes(raw ?? "") ? (raw as TributeStatus) : "pending";
  const showCandles = view === "candles";
  const parsedPage = /^\d+$/.test(rawPage ?? "") ? Number(rawPage) : 1;
  const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  return (
    <div className="admin-wrap">
      <header className="admin-top">
        <Link href="/" className="brand"><EmblemMini /><span><strong>Family Admin</strong><small>Engr. S. A. Idowu memorial</small></span></Link>
        <div className="admin-user">
          <span className="admin-muted">Signed in as <b>{admin.name}</b></span>
          <form action={logout}>
            <button className="abtn"><Icon name="logout" size={16} /> Sign out</button>
          </form>
        </div>
      </header>
      <main>
        <nav className="admin-tabs admin-sections" aria-label="Admin sections">
          <Link href="/admin" className={!showCandles ? "on" : undefined} aria-current={!showCandles ? "page" : undefined}>Tributes</Link>
          <Link href="/admin?view=candles" className={showCandles ? "on" : undefined} aria-current={showCandles ? "page" : undefined}>Candles</Link>
        </nav>
        {showCandles ? <CandleHistory page={page} /> : <TributeManagement status={status} />}
      </main>
    </div>
  );
}
