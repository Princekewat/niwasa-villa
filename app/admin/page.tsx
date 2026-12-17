"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type Booking = {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  message?: string;
  createdAt: string;
};

type Contact = {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
};

type Review = {
  _id: string;
  name: string;
  rating: number;
  message: string;
  createdAt: string;
};

type AdminData = {
  bookings: Booking[];
  contacts: Contact[];
  reviews: Review[];
};

type Tab = "overview" | "bookings" | "enquiries" | "reviews";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [loginError, setLoginError] = useState("");
  const [dataError, setDataError] = useState("");
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<Tab>("overview");
  const [query, setQuery] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setDataError("");
    try {
      const response = await fetch("/api/admin/data", {
        cache: "no-store",
        credentials: "include",
      });
      if (response.status === 401) {
        setAuthenticated(false);
        setData(null);
        return;
      }

      const body = await response.json();
      if (!response.ok) {
        setAuthenticated((current) => current ?? false);
        setDataError(body.error || "Unable to load admin data.");
        return;
      }

      setAuthenticated(true);
      setData(body);
    } catch {
      setAuthenticated((current) => current ?? false);
      setDataError("Could not connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadData();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadData]);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          username: form.get("username"),
          password: form.get("password"),
        }),
      });
      const body = await response.json();
      if (response.ok) {
        setAuthenticated(true);
        await loadData();
      } else {
        setLoginError(body.error || "Unable to sign in.");
      }
    } catch {
      setLoginError("Could not connect to the server. Please try again.");
    }
  }

  async function logout() {
    try {
      await fetch("/api/admin/auth", {
        method: "DELETE",
        credentials: "include",
      });
      setAuthenticated(false);
      setData(null);
      setDataError("");
    } catch {
      setDataError("Could not sign out. Please try again.");
    }
  }

  const formatDate = (value: string) =>
    value ? new Date(value).toLocaleDateString("en-IN", { dateStyle: "medium" }) : "-";

  if (authenticated === null) {
    return <main className="admin-loading">Loading admin panel...</main>;
  }

  if (!authenticated) {
    return (
      <main className="admin-login-page">
        <form className="admin-login-card" onSubmit={login}>
          <div className="admin-login-mark">N</div>
          <p className="admin-kicker">NIWASA VILLA</p>
          <h1>Administration</h1>
          <p className="admin-login-copy">Sign in to manage bookings and guest enquiries.</p>
          <label>
            Username
            <input name="username" autoComplete="username" required />
          </label>
          <label>
            Password
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          {loginError && <p className="admin-error">{loginError}</p>}
          <button type="submit" className="admin-primary-button">Sign in</button>
        </form>
      </main>
    );
  }

  const bookings = data?.bookings || [];
  const contacts = data?.contacts || [];
  const reviews = data?.reviews || [];
  const normalizedQuery = query.toLowerCase();
  const visibleBookings = bookings.filter((item) =>
    [item.fullName, item.email, item.phone, item.roomType].join(" ").toLowerCase().includes(normalizedQuery)
  );
  const visibleContacts = contacts.filter((item) =>
    [item.name, item.email, item.subject, item.message].join(" ").toLowerCase().includes(normalizedQuery)
  );
  const visibleReviews = reviews.filter((item) =>
    [item.name, item.message, String(item.rating)].join(" ").toLowerCase().includes(normalizedQuery)
  );

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/admin">
          <span>N</span>
          <div><strong>Niwasa Villa</strong><small>Admin panel</small></div>
        </a>
        <nav className="admin-nav" aria-label="Admin navigation">
          {[
            ["overview", "Overview", "OV"],
            ["bookings", "Bookings", "BK"],
            ["enquiries", "Enquiries", "EQ"],
            ["reviews", "Reviews", "RV"],
          ].map(([id, label, icon]) => (
            <button
              key={id}
              type="button"
              className={tab === id ? "is-active" : ""}
              onClick={() => setTab(id as Tab)}
            >
              <span className="admin-nav-label"><b>{icon}</b>{label}</span>
              {id === "bookings" && <span className="admin-nav-count">{bookings.length}</span>}
              {id === "enquiries" && <span className="admin-nav-count">{contacts.length}</span>}
            </button>
          ))}
        </nav>
        <button type="button" className="admin-logout" onClick={logout}>Sign out</button>
      </aside>

      <section className="admin-content">
        <header className="admin-topbar">
          <div>
            <p>NIWASA VILLA</p>
            <h1>{tab[0].toUpperCase() + tab.slice(1)}</h1>
          </div>
          <div className="admin-topbar-actions">
            {tab !== "overview" && (
              <label className="admin-search">
                <span>Search</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search records..." />
              </label>
            )}
            <button type="button" className="admin-refresh" onClick={loadData} disabled={loading} aria-label="Refresh records">
              <span>{loading ? "..." : "REFRESH"}</span>
            </button>
            <div className="admin-profile">
              <span>A</span>
              <div><strong>Administrator</strong><small>Staff access</small></div>
            </div>
          </div>
        </header>

        {dataError && (
          <div className="admin-error-banner" role="alert">
            <span>{dataError}</span>
            <button type="button" onClick={loadData} disabled={loading}>Try again</button>
          </div>
        )}

        {loading ? (
          <div className="admin-loading-inline">Loading records...</div>
        ) : tab === "overview" ? (
          <>
            <div className="admin-stats">
              <article><div><span>Bookings</span><strong>{bookings.length}</strong><small>All reservations</small></div><b>BK</b></article>
              <article><div><span>Enquiries</span><strong>{contacts.length}</strong><small>Guest messages</small></div><b>EQ</b></article>
              <article><div><span>Reviews</span><strong>{reviews.length}</strong><small>Guest feedback</small></div><b>RV</b></article>
              <article><div><span>Average rating</span><strong>{reviews.length ? (reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length).toFixed(1) : "0.0"}</strong><small>Out of 5 stars</small></div><b>5</b></article>
            </div>
            <div className="admin-overview-grid">
              <article className="admin-panel">
                <div className="admin-panel-heading"><h2>Recent bookings</h2><button onClick={() => setTab("bookings")}>View all</button></div>
                {bookings.slice(0, 5).map((item) => (
                  <div className="admin-record-row" key={item._id}>
                    <div className="admin-avatar">{item.fullName.charAt(0).toUpperCase()}</div>
                    <div><strong>{item.fullName}</strong><small>{item.roomType} · {item.guests} guest(s)</small></div>
                    <time>{formatDate(item.createdAt)}</time>
                  </div>
                ))}
                {!bookings.length && <p className="admin-empty">No bookings yet.</p>}
              </article>
              <article className="admin-panel">
                <div className="admin-panel-heading"><h2>Latest enquiries</h2><button onClick={() => setTab("enquiries")}>View all</button></div>
                {contacts.slice(0, 5).map((item) => (
                  <div className="admin-record-row" key={item._id}>
                    <div className="admin-avatar">{item.name.charAt(0).toUpperCase()}</div>
                    <div><strong>{item.name}</strong><small>{item.subject}</small></div>
                    <time>{formatDate(item.createdAt)}</time>
                  </div>
                ))}
                {!contacts.length && <p className="admin-empty">No enquiries yet.</p>}
              </article>
            </div>
          </>
        ) : tab === "bookings" ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Guest</th><th>Room</th><th>Stay</th><th>Guests</th><th>Contact</th><th>Submitted</th></tr></thead>
              <tbody>{visibleBookings.map((item) => (
                <tr key={item._id}>
                  <td><strong>{item.fullName}</strong>{item.message && <small>{item.message}</small>}</td>
                  <td>{item.roomType}</td>
                  <td>{formatDate(item.checkIn)} - {formatDate(item.checkOut)}</td>
                  <td>{item.guests}</td>
                  <td><a href={`mailto:${item.email}`}>{item.email}</a><small>{item.phone}</small></td>
                  <td>{formatDate(item.createdAt)}</td>
                </tr>
              ))}</tbody>
            </table>
            {!visibleBookings.length && <p className="admin-empty">No matching bookings.</p>}
          </div>
        ) : tab === "enquiries" ? (
          <div className="admin-card-grid">
            {visibleContacts.map((item) => (
              <article className="admin-message-card" key={item._id}>
                <div><span className="admin-avatar">{item.name.charAt(0).toUpperCase()}</span><div><strong>{item.name}</strong><small>{formatDate(item.createdAt)}</small></div></div>
                <h2>{item.subject}</h2>
                <p>{item.message}</p>
                <a href={`mailto:${item.email}`}>Reply by email</a>
              </article>
            ))}
            {!visibleContacts.length && <p className="admin-empty">No matching enquiries.</p>}
          </div>
        ) : (
          <div className="admin-card-grid">
            {visibleReviews.map((item) => (
              <article className="admin-review-card" key={item._id}>
                <div className="admin-review-head"><strong>{item.name}</strong><span>{"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}</span></div>
                <p>{item.message}</p>
                <small>{formatDate(item.createdAt)}</small>
              </article>
            ))}
            {!visibleReviews.length && <p className="admin-empty">No matching reviews.</p>}
          </div>
        )}
      </section>
    </main>
  );
}
