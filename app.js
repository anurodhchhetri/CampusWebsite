const { useState, useEffect, useRef } = React;

const Icon = ({ name, size = 20, strokeWidth = 1.8 }) => {
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  switch (name) {
    case "home": return <svg {...p}><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>;
    case "search": return <svg {...p}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
    case "users": return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
    case "user": return <svg {...p}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
    case "sun": return <svg {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>;
    case "moon": return <svg {...p}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>;
    case "back": return <svg {...p}><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>;
    case "plus": return <svg {...p}><path d="M5 12h14"/><path d="M12 5v14"/></svg>;
    case "check": return <svg {...p}><path d="M20 6 9 17l-5-5"/></svg>;
    case "insta": return <svg {...p}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
    case "mail": return <svg {...p}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
    case "upload": return <svg {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>;
    case "close": return <svg {...p}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
    case "logout": return <svg {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>;
    case "music": return <svg {...p}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>;
    case "books": return <svg {...p}><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>;
    case "academics": return <svg {...p}><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>;
    case "philosophy": return <svg {...p}><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/></svg>;
    case "art": return <svg {...p}><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>;
    case "tv": return <svg {...p}><rect width="20" height="15" x="2" y="7" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>;
    case "sports": return <svg {...p}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>;
    case "fitness": return <svg {...p}><path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/></svg>;
    default: return null;
  }
};

const SECTIONS = [
  { id: "music", title: "Music", icon: "music", tabs: [["music.nepali", "Nepali"], ["music.hindi", "Hindi"], ["music.english", "English"]] },
  { id: "books", title: "Books & Literature", icon: "books", tabs: [["books", "Books I have read"]] },
  { id: "academics", title: "Research & Academics", icon: "academics", tabs: [["research", "Research"], ["learn", "I want to learn"], ["teach", "I can teach"]] },
  { id: "philosophy", title: "Philosophy & Ideas", icon: "philosophy", tabs: [["philosophy", "Philosophers"]] },
  { id: "art", title: "Drawing & Painting", icon: "art", tabs: [["art", "Styles"]] },
  { id: "tv", title: "TV & Films", icon: "tv", tabs: [["movies", "Movies"], ["series", "Series"]] },
  { id: "sports", title: "Sports & Games", icon: "sports", tabs: [["sports", "Games I play"]] },
  { id: "fitness", title: "Fitness", icon: "fitness", tabs: [["fitness", "Activities"], ["gymtime", "When I train"]] }
];

const KEY_LABELS = Object.fromEntries(
  SECTIONS.flatMap((s) => s.tabs.map(([k, label]) => [k, s.tabs.length > 1 ? `${s.title}: ${label}` : s.title]))
);

const picksOf = (u, key) => (u && u.picks && u.picks[key]) || [];
const hasItem = (arr, item) => arr.some((x) => x.toLowerCase() === item.toLowerCase());
const initialsOf = (u) => {
  const src = (u.name || u.insta || u.email || "P").trim();
  return src.slice(0, 2).toUpperCase();
};

const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} }
};

async function api(path, method = "GET", body = null) {
  const token = store.get("pc_token");
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || "Request failed");
    err.status = res.status;
    throw err;
  }
  return data;
}

function Avatar({ user, sizeClass = "" }) {
  if (user && user.avatar) {
    return <img className={`avatar ${sizeClass}`} src={user.avatar} alt={user.name || "Avatar"} />;
  }
  return <div className={`avatar ${sizeClass}`}>{initialsOf(user || {})}</div>;
}

function PersonCard({ person, extra, onInspect }) {
  const displayName = person.name || (person.insta ? `@${person.insta}` : "Pulchowk Member");
  return (
    <article className="card person">
      <div className="person-head">
        <Avatar user={person} />
        <div>
          <h3>{displayName}</h3>
          {person.department && <small className="muted">{person.department}</small>}
        </div>
      </div>

      <div className="links">
        {person.insta && (
          <a href={`https://instagram.com/${encodeURIComponent(person.insta)}`} target="_blank" rel="noreferrer">
            <Icon name="insta" size={15} /> @{person.insta}
          </a>
        )}
        {person.email && (
          <a href={`mailto:${person.email}`}>
            <Icon name="mail" size={15} /> {person.email}
          </a>
        )}
        {!person.insta && !person.email && <span className="muted">Contact hidden by user</span>}
      </div>

      {extra}

      {onInspect && (
        <button type="button" className="secondary" onClick={() => onInspect(person)} style={{ marginTop: "auto" }}>
          Inspect Profile
        </button>
      )}
    </article>
  );
}

function ProfileModal({ person, onClose }) {
  if (!person) return null;
  const displayName = person.name || (person.insta ? `@${person.insta}` : "Pulchowk Member");
  const pickEntries = Object.entries(KEY_LABELS)
    .map(([k, label]) => [label, picksOf(person, k)])
    .filter(([, list]) => list.length > 0);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-top">
          <div className="person-head">
            <Avatar user={person} sizeClass="avatar-lg" />
            <div>
              <h2 style={{ margin: 0 }}>{displayName}</h2>
              {person.department && <div className="muted">{person.department}</div>}
              <div className="muted" style={{ fontSize: "0.82rem" }}>{person.campus || "Pulchowk Campus"}</div>
            </div>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            <Icon name="close" size={18} />
          </button>
        </div>

        {person.bio && <p style={{ margin: 0 }}>{person.bio}</p>}

        <div className="links">
          {person.insta && (
            <a href={`https://instagram.com/${encodeURIComponent(person.insta)}`} target="_blank" rel="noreferrer">
              <Icon name="insta" size={16} /> @{person.insta}
            </a>
          )}
          {person.email && (
            <a href={`mailto:${person.email}`}>
              <Icon name="mail" size={16} /> {person.email}
            </a>
          )}
        </div>

        <div>
          <h3 style={{ margin: "6px 0 8px", fontSize: "1rem" }}>Interests & Picks</h3>
          {pickEntries.length === 0 ? (
            <p className="muted">No interests added yet.</p>
          ) : (
            pickEntries.map(([label, list]) => (
              <div key={label} style={{ marginBottom: "10px" }}>
                <dt>{label}</dt>
                <div className="tag-list">
                  {list.map((item) => <span key={item} className="tag">{item}</span>)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function Welcome({ onDone }) {
  const [form, setForm] = useState({ name: "", email: "", insta: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const res = await api("/api/enter", "POST", form);
      store.set("pc_token", res.token);
      onDone(res.me, !res.isExisting);
    } catch (ex) {
      setErr(ex.message);
      setBusy(false);
    }
  }

  return (
    <main className="welcome">
      <h1>Pulchowk Connect</h1>
      <p>Connect with fellow students through shared interests. This website is mainly for Pulchowk Campus for now.</p>
      <form onSubmit={submit} className="card">
        <label>
          Name (optional)
          <input value={form.name} maxLength={60} placeholder="e.g. Aarav Shrestha" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>
          Gmail (compulsory)
          <input type="email" required value={form.email} placeholder="you@gmail.com" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>
          Instagram username (optional)
          <input value={form.insta} maxLength={31} placeholder="@username" onChange={(e) => setForm({ ...form, insta: e.target.value })} />
        </label>
        <small>After proceeding, you can choose whether to share your Instagram or Gmail with other campus members.</small>
        {err && <p className="error" role="alert">{err}</p>}
        <button className="primary" type="submit" disabled={busy}>
          {busy ? "Entering..." : "Proceed"}
        </button>
      </form>
    </main>
  );
}

function SectionView({ section, me, people, onSave, onInspect }) {
  const [tab, setTab] = useState(section.tabs[0][0]);
  const [query, setQuery] = useState("");
  const [onlineList, setOnlineList] = useState([]);
  const [statusMsg, setStatusMsg] = useState("");
  const [openPick, setOpenPick] = useState("");

  const myPicks = picksOf(me, tab);
  const baseCatalog = window.CATALOG[tab === "learn" || tab === "teach" ? "subjects" : tab] || [];

  const allOptions = [...myPicks];
  [...baseCatalog, ...people.flatMap((p) => picksOf(p, tab)), ...onlineList].forEach((item) => {
    if (!hasItem(allOptions, item)) allOptions.push(item);
  });
  allOptions.sort((a, b) => a.localeCompare(b));

  const filtered = allOptions.filter((item) => item.toLowerCase().includes(query.trim().toLowerCase()));

  const togglePick = (item) => {
    const next = hasItem(myPicks, item)
      ? myPicks.filter((x) => x.toLowerCase() !== item.toLowerCase())
      : [...myPicks, item];
    onSave(tab, next);
  };

  const addCustom = (e) => {
    e.preventDefault();
    const val = query.trim();
    if (!val) return;
    if (!hasItem(myPicks, val)) {
      const canonical = allOptions.find((x) => x.toLowerCase() === val.toLowerCase()) || val;
      onSave(tab, [...myPicks, canonical]);
    }
    setQuery("");
  };

  async function searchMusicBrainz() {
    setStatusMsg("Searching online...");
    try {
      const res = await fetch(`https://musicbrainz.org/ws/2/artist?fmt=json&limit=15&query=${encodeURIComponent(query.trim())}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      const names = (data.artists || []).map((a) => a.name).filter(Boolean);
      setOnlineList(names);
      setStatusMsg(names.length ? "Online matches listed below." : "No online matches. You can still add it.");
    } catch {
      setStatusMsg("Online search unavailable. You can still add the name.");
    }
  }

  const peerKey = tab === "learn" ? "teach" : tab === "teach" ? "learn" : tab;
  const peersFor = (item) => people.filter((p) => hasItem(picksOf(p, peerKey), item));
  const peerVerb = tab === "learn" ? "can teach" : tab === "teach" ? "want to learn" : "share this";

  return (
    <>
      {section.tabs.length > 1 && (
        <div className="tabs">
          {section.tabs.map(([k, label]) => (
            <button
              key={k}
              type="button"
              className={k === tab ? "on" : ""}
              onClick={() => { setTab(k); setQuery(""); setOnlineList([]); setStatusMsg(""); setOpenPick(""); }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <form className="search" onSubmit={addCustom}>
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setStatusMsg(""); }}
          placeholder="Search, or type your own"
          maxLength={80}
        />
        <button className="primary" type="submit" disabled={!query.trim()}>
          <Icon name="plus" size={18} /> Add
        </button>
      </form>

      {tab.startsWith("music.") && query.trim() && (
        <button type="button" className="text" onClick={searchMusicBrainz}>
          Search more artists online
        </button>
      )}
      {statusMsg && <p className="muted">{statusMsg}</p>}

      <div className="chips">
        {filtered.map((item) => {
          const active = hasItem(myPicks, item);
          return (
            <button key={item} type="button" className={`chip ${active ? "on" : ""}`} onClick={() => togglePick(item)}>
              {active && <Icon name="check" size={15} />}
              {item}
            </button>
          );
        })}
        {filtered.length === 0 && <p className="muted">Nothing found. Press Add to save it.</p>}
      </div>

      {myPicks.length > 0 && (
        <>
          <h2>Your picks <small>saved automatically</small></h2>
          <ul className="rows">
            {myPicks.map((item) => {
              const matchedPeers = peersFor(item);
              const isOpen = openPick === item;
              return (
                <li key={item}>
                  <button type="button" onClick={() => setOpenPick(isOpen ? "" : item)}>
                    <b>{item}</b>
                    <span>{matchedPeers.length} {peerVerb}</span>
                  </button>
                  {isOpen && (
                    <div className="grid">
                      {matchedPeers.map((p) => <PersonCard key={p.id} person={p} onInspect={onInspect} />)}
                      {matchedPeers.length === 0 && <p className="muted">No one yet. Invite your friends!</p>}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </>
  );
}

function SearchSection({ onInspect }) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = setTimeout(() => {
      api(`/api/search?q=${encodeURIComponent(q.trim())}`)
        .then((res) => { if (active) setResults(res.people || []); })
        .catch(() => {})
        .finally(() => { if (active) setLoading(false); });
    }, 180);
    return () => { active = false; clearTimeout(timer); };
  }, [q]);

  return (
    <>
      <p className="muted">Search Pulchowk Campus profiles by Name, Gmail, or Instagram username.</p>
      <div className="search">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type a name, @instagram, or gmail..."
          aria-label="Search profiles"
        />
      </div>

      {loading && <p className="muted">Searching...</p>}
      <div className="grid">
        {results.map((p) => (
          <PersonCard
            key={p.id}
            person={p}
            onInspect={onInspect}
            extra={p.bio ? <p className="muted" style={{ margin: 0, fontSize: "0.88rem" }}>{p.bio}</p> : null}
          />
        ))}
      </div>
      {!loading && results.length === 0 && (
        <p className="muted">No matching profiles found.</p>
      )}
    </>
  );
}

function PeopleMatches({ me, people, onInspect }) {
  const ranked = people
    .map((person) => {
      const hits = [];
      Object.keys(KEY_LABELS).forEach((k) => {
        const peerKey = k === "learn" ? "teach" : k === "teach" ? "learn" : k;
        const shared = picksOf(me, k).filter((item) => hasItem(picksOf(person, peerKey), item));
        if (shared.length) {
          const label = k === "learn" ? "Can teach you" : k === "teach" ? "Wants to learn from you" : KEY_LABELS[k];
          hits.push([label, shared]);
        }
      });
      const score = hits.reduce((sum, [, list]) => sum + list.length, 0);
      return { person, hits, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!ranked.length) {
    return <p className="muted">No matches yet. Pick a few interests or use Search to explore profiles.</p>;
  }

  return (
    <div className="grid">
      {ranked.map(({ person, hits }) => (
        <PersonCard
          key={person.id}
          person={person}
          onInspect={onInspect}
          extra={
            <dl>
              {hits.map(([label, list]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{list.join(", ")}</dd>
                </div>
              ))}
            </dl>
          }
        />
      ))}
    </div>
  );
}

function MyProfile({ me, onUpdate, onSignOut, onDelete }) {
  const [form, setForm] = useState({
    name: me.name || "",
    insta: me.insta || "",
    department: me.department || "",
    bio: me.bio || "",
    share: { name: true, insta: true, email: false, ...(me.share || {}) }
  });
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);

  async function handleAvatarChange(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setUploading(true);
    setStatus("");
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const max = 360;
            const scale = Math.min(1, max / Math.max(img.width, img.height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL("image/jpeg", 0.85));
          };
          img.onerror = reject;
          img.src = reader.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const res = await api("/api/avatar", "POST", { dataUrl });
      onUpdate(res.me);
      setStatus("Profile picture updated!");
    } catch (ex) {
      setStatus(ex.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function saveProfile(e) {
    e.preventDefault();
    setStatus("");
    try {
      const res = await api("/api/profile", "POST", form);
      onUpdate(res.me);
      setStatus("Profile saved!");
    } catch (ex) {
      setStatus(ex.message);
    }
  }

  return (
    <>
      <div className="card" style={{ marginBottom: "16px" }}>
        <div className="avatar-upload-row">
          <Avatar user={me} sizeClass="avatar-lg" />
          <div>
            <div style={{ fontWeight: 600, marginBottom: "6px" }}>Profile Picture</div>
            <label className="file-btn">
              <Icon name="upload" size={16} />
              <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
              <input type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={handleAvatarChange} disabled={uploading} />
            </label>
          </div>
        </div>
      </div>

      <form className="card" onSubmit={saveProfile}>
        <p className="muted" style={{ margin: 0 }}>{me.email}</p>
        <label>
          Name
          <input value={form.name} maxLength={60} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>
          Instagram username
          <input value={form.insta} maxLength={31} placeholder="@username" onChange={(e) => setForm({ ...form, insta: e.target.value })} />
        </label>
        <label>
          Batch & Department (optional)
          <input value={form.department} maxLength={50} placeholder="e.g. 079 BCT / 078 BCE" onChange={(e) => setForm({ ...form, department: e.target.value })} />
        </label>
        <label>
          Short Bio (optional)
          <textarea rows={2} maxLength={220} placeholder="Tell campus peers a bit about yourself..." value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        </label>

        <fieldset>
          <legend>Show to other members</legend>
          {[
            ["name", "My Name"],
            ["insta", "My Instagram (IG)"],
            ["email", "My Gmail"]
          ].map(([k, label]) => (
            <label key={k} className="check">
              <input
                type="checkbox"
                checked={Boolean(form.share[k])}
                onChange={(e) => setForm({ ...form, share: { ...form.share, [k]: e.target.checked } })}
              />
              {label}
            </label>
          ))}
        </fieldset>

        <button className="primary" type="submit">Save changes</button>
        {status && <p role="status" style={{ margin: 0 }}>{status}</p>}
      </form>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "8px" }}>
        <button type="button" className="text" onClick={onSignOut}>
          <Icon name="logout" size={16} /> Sign out
        </button>
        <button type="button" className="text error" onClick={onDelete}>
          Delete my account
        </button>
      </div>
    </>
  );
}

function App() {
  const [me, setMe] = useState(null);
  const [people, setPeople] = useState([]);
  const [ready, setReady] = useState(false);
  const [err, setErr] = useState("");
  const [route, setRoute] = useState(() => (window.location.hash || "").slice(1));
  const [theme, setTheme] = useState(() => store.get("pc_theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  const [showIgPrompt, setShowIgPrompt] = useState(false);
  const [inspectedPerson, setInspectedPerson] = useState(null);
  const saveQueue = useRef(Promise.resolve());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    store.set("pc_theme", theme);
  }, [theme]);

  useEffect(() => {
    const onHash = () => {
      setRoute((window.location.hash || "").slice(1));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!store.get("pc_token")) {
      setReady(true);
      return;
    }
    api("/api/me")
      .then((res) => setMe(res.me))
      .catch((ex) => { if (ex.status === 401) store.set("pc_token", null); else setErr(ex.message); })
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!me) return;
    api("/api/people")
      .then((res) => setPeople(res.people || []))
      .catch((ex) => { if (ex.status === 401) { store.set("pc_token", null); setMe(null); } });
  }, [Boolean(me), route]);

  const savePicks = (key, items) => {
    setErr("");
    setMe((prev) => ({ ...prev, picks: { ...(prev.picks || {}), [key]: items } }));
    saveQueue.current = saveQueue.current
      .then(() => api("/api/picks", "POST", { key, items }))
      .then((res) => setMe(res.me))
      .catch((ex) => setErr("Not saved: " + ex.message));
  };

  const setShareIg = async (allowIg) => {
    try {
      const nextShare = { ...(me.share || { name: true, email: false }), insta: allowIg };
      const res = await api("/api/profile", "POST", { share: nextShare });
      setMe(res.me);
      setShowIgPrompt(false);
    } catch (ex) {
      setErr(ex.message);
    }
  };

  if (!ready) return null;

  const activeSection = SECTIONS.find((s) => s.id === route);
  const pageTitle = activeSection
    ? activeSection.title
    : route === "search"
    ? "Search Profiles"
    : route === "people"
    ? "Your People"
    : route === "profile"
    ? "My Profile"
    : `Hello${me && me.name ? ", " + me.name : ""}`;

  return (
    <>
      <header>
        <a href="#" className="brand">
          <span>CONNECT</span>
          <span className="campus-pill">Pulchowk Campus</span>
        </a>
        <nav>
          {me && (
            <>
              <a href="#" title="Interests" aria-label="Interests" className={!route ? "on" : ""}>
                <Icon name="home" size={20} />
              </a>
              <a href="#search" title="Search Profiles" aria-label="Search Profiles" className={route === "search" ? "on" : ""}>
                <Icon name="search" size={20} />
              </a>
              <a href="#people" title="Matches" aria-label="Matches" className={route === "people" ? "on" : ""}>
                <Icon name="users" size={20} />
              </a>
              <a href="#profile" title="My Profile" aria-label="My Profile" className={route === "profile" ? "on" : ""}>
                {me.avatar ? <Avatar user={me} sizeClass="avatar-sm" /> : <Icon name="user" size={20} />}
              </a>
            </>
          )}
          <button
            type="button"
            title="Dark mode"
            aria-label="Toggle dark mode"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={20} />
          </button>
        </nav>
      </header>

      {err && <p className="error banner" role="alert">{err}</p>}

      {me ? (
        <main>
          {route && (
            <a href="#" className="back">
              <Icon name="back" size={17} /> All interests
            </a>
          )}
          <h1>{pageTitle}</h1>

          {!route && showIgPrompt && (
            <div className="card privacy-banner">
              <div>
                <strong>Share your Instagram with Pulchowk members?</strong>
                <div className="muted" style={{ fontSize: "0.88rem" }}>
                  {me.insta ? `Your IG (@${me.insta}) can be shown or kept private.` : "You can add or toggle your Instagram anytime in Profile."}
                </div>
              </div>
              <div className="privacy-actions">
                <button type="button" className="primary" onClick={() => setShareIg(true)}>Yes, Share IG</button>
                <button type="button" className="secondary" onClick={() => setShareIg(false)}>Keep IG Private</button>
              </div>
            </div>
          )}

          {activeSection ? (
            <SectionView key={activeSection.id} section={activeSection} me={me} people={people} onSave={savePicks} onInspect={setInspectedPerson} />
          ) : route === "search" ? (
            <SearchSection onInspect={setInspectedPerson} />
          ) : route === "people" ? (
            <PeopleMatches me={me} people={people} onInspect={setInspectedPerson} />
          ) : route === "profile" ? (
            <MyProfile
              me={me}
              onUpdate={setMe}
              onSignOut={async () => {
                await api("/api/logout", "POST").catch(() => {});
                store.set("pc_token", null);
                setMe(null);
                window.location.hash = "";
              }}
              onDelete={async () => {
                await api("/api/account", "DELETE").catch(() => {});
                store.set("pc_token", null);
                setMe(null);
                window.location.hash = "";
              }}
            />
          ) : (
            <>
              <p className="muted">Choose an interest to add or update your picks.</p>
              <div className="tiles">
                {SECTIONS.map((s) => {
                  const count = s.tabs.reduce((sum, [k]) => sum + picksOf(me, k).length, 0);
                  return (
                    <a key={s.id} href={`#${s.id}`} className="card tile">
                      <Icon name={s.icon} size={30} strokeWidth={1.6} />
                      <b>{s.title}</b>
                      <span className="muted">{count ? `${count} selected` : "Explore"}</span>
                    </a>
                  );
                })}
              </div>
            </>
          )}
        </main>
      ) : (
        <Welcome onDone={(user, isNew) => { setMe(user); setShowIgPrompt(true); }} />
      )}

      <ProfileModal person={inspectedPerson} onClose={() => setInspectedPerson(null)} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
