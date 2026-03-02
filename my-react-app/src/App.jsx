import { useState } from "react";

const MOVIES = [
  { id: 1,  title: "Inception",        genre: "Sci-Fi",    rating: 8.8, price: 320, duration: "2h 28m", color: ["#1a1a2e", "#16213e", "#0f3460"] },
  { id: 2,  title: "The Dark Knight",  genre: "Action",    rating: 9.0, price: 350, duration: "2h 32m", color: ["#0d0d0d", "#1a0a00", "#3d1a00"] },
  { id: 3,  title: "Interstellar",     genre: "Sci-Fi",    rating: 8.6, price: 340, duration: "2h 49m", color: ["#000000", "#0a0a2e", "#1a1a4e"] },
  { id: 4,  title: "Avengers",         genre: "Action",    rating: 8.4, price: 300, duration: "2h 41m", color: ["#1a0000", "#3d0000", "#700000"] },
  { id: 5,  title: "The Godfather",    genre: "Drama",     rating: 9.2, price: 280, duration: "2h 55m", color: ["#1a1200", "#3d2b00", "#6b4c00"] },
  { id: 6,  title: "Pulp Fiction",     genre: "Thriller",  rating: 8.9, price: 290, duration: "2h 34m", color: ["#1a001a", "#3d003d", "#700070"] },
  { id: 7,  title: "Forrest Gump",     genre: "Drama",     rating: 8.8, price: 260, duration: "2h 22m", color: ["#001a0d", "#003d1a", "#006b2e"] },
  { id: 8,  title: "The Matrix",       genre: "Sci-Fi",    rating: 8.7, price: 310, duration: "2h 16m", color: ["#000d00", "#001a00", "#003300"] },
  { id: 9,  title: "Goodfellas",       genre: "Crime",     rating: 8.7, price: 270, duration: "2h 26m", color: ["#1a0a0a", "#3d1515", "#6b2020"] },
  { id: 10, title: "Fight Club",       genre: "Thriller",  rating: 8.8, price: 295, duration: "2h 19m", color: ["#1a1000", "#3d2600", "#6b4200"] },
  { id: 11, title: "Gladiator",        genre: "Action",    rating: 8.5, price: 305, duration: "2h 35m", color: ["#1a0d00", "#3d1f00", "#6b3600"] },
  { id: 12, title: "The Lion King",    genre: "Animation", rating: 8.5, price: 250, duration: "1h 28m", color: ["#1a1500", "#3d3000", "#6b5400"] },
  { id: 13, title: "Schindler's List", genre: "Drama",     rating: 9.0, price: 275, duration: "3h 15m", color: ["#0d0d0d", "#1a1a1a", "#2e2e2e"] },
  { id: 14, title: "Titanic",          genre: "Romance",   rating: 7.9, price: 285, duration: "3h 14m", color: ["#001a2e", "#00334d", "#004d70"] },
  { id: 15, title: "Joker",            genre: "Thriller",  rating: 8.4, price: 315, duration: "2h 2m",  color: ["#1a0800", "#3d1500", "#702800"] },
  { id: 16, title: "Parasite",         genre: "Drama",     rating: 8.6, price: 295, duration: "2h 12m", color: ["#0a001a", "#1a0033", "#2e0059"] },
];

// Movie poster placeholder using gradient + text
function MoviePoster({ movie, height = 220, fontSize = 16 }) {
  const [c1, c2, c3] = movie.color;
  return (
    <div style={{
      width: "100%", height,
      background: `linear-gradient(160deg, ${c1}, ${c2}, ${c3})`,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden"
    }}>
      {/* Decorative circles */}
      <div style={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.03)", top: -30, right: -30 }} />
      <div style={{ position: "absolute", width: 80,  height: 80,  borderRadius: "50%", background: "rgba(255,255,255,0.04)", bottom: 20, left: -20 }} />
      <div style={{ fontSize: 36, marginBottom: 8 }}>{genreEmoji(movie.genre)}</div>
      <div style={{ color: "#fff", fontWeight: "800", fontSize, textAlign: "center", padding: "0 12px", textShadow: "0 2px 8px rgba(0,0,0,0.8)", lineHeight: 1.3 }}>{movie.title}</div>
      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginTop: 6 }}>{movie.genre}</div>
    </div>
  );
}

function genreEmoji(genre) {
  const map = { "Sci-Fi": "🚀", "Action": "💥", "Drama": "🎭", "Thriller": "🔪", "Crime": "🕵️", "Animation": "✨", "Romance": "❤️" };
  return map[genre] || "🎬";
}

const S = {
  app: { minHeight: "100vh", background: "#0c0c0f", color: "#f0f0f0", fontFamily: "'Segoe UI', sans-serif" },
  header: { background: "#111116", borderBottom: "1px solid #222", padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" },
  logo: { fontSize: "22px", fontWeight: "800", color: "#e50914", letterSpacing: "1px" },
  backBtn: { background: "none", border: "1px solid #444", color: "#ccc", padding: "6px 16px", borderRadius: "6px", cursor: "pointer", fontSize: "14px", marginLeft: "8px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", padding: "32px" },
  card: { background: "#18181f", borderRadius: "12px", overflow: "hidden", cursor: "pointer", border: "1px solid #222", transition: "transform 0.2s" },
  cardBody: { padding: "12px" },
  cardTitle: { fontWeight: "700", fontSize: "14px", marginBottom: "4px" },
  cardMeta: { fontSize: "12px", color: "#888", display: "flex", justifyContent: "space-between" },
  rating: { color: "#f5c518", fontWeight: "600" },
  detailWrap: { maxWidth: "700px", margin: "40px auto", padding: "0 24px" },
  detailCard: { background: "#18181f", borderRadius: "16px", overflow: "hidden", border: "1px solid #2a2a2a" },
  detailBody: { padding: "28px" },
  detailTitle: { fontSize: "28px", fontWeight: "800", marginBottom: "8px" },
  detailMeta: { display: "flex", gap: "16px", color: "#888", fontSize: "14px", marginBottom: "20px", flexWrap: "wrap" },
  bookBtn: { background: "#e50914", color: "white", border: "none", padding: "14px 36px", borderRadius: "8px", fontSize: "16px", fontWeight: "700", cursor: "pointer", width: "100%" },
  formWrap: { maxWidth: "480px", margin: "40px auto", padding: "0 24px" },
  formCard: { background: "#18181f", borderRadius: "16px", padding: "32px", border: "1px solid #2a2a2a" },
  formTitle: { fontSize: "22px", fontWeight: "700", marginBottom: "24px" },
  label: { display: "block", fontSize: "13px", color: "#888", marginBottom: "6px" },
  input: { width: "100%", padding: "12px", background: "#111116", border: "1px solid #333", borderRadius: "8px", color: "#fff", fontSize: "15px", marginBottom: "16px", boxSizing: "border-box" },
  submitBtn: { background: "#e50914", color: "white", border: "none", padding: "14px", borderRadius: "8px", fontSize: "16px", fontWeight: "700", cursor: "pointer", width: "100%" },
  error: { color: "#e50914", fontSize: "12px", marginTop: "-12px", marginBottom: "12px" },
  successWrap: { maxWidth: "480px", margin: "60px auto", padding: "0 24px", textAlign: "center" },
  successCard: { background: "#18181f", borderRadius: "16px", padding: "40px", border: "1px solid #2a2a2a" },
  bookingId: { background: "#111116", border: "1px dashed #444", borderRadius: "8px", padding: "12px", margin: "20px 0", fontSize: "18px", fontWeight: "700", letterSpacing: "2px", color: "#f5c518" },
  infoRow: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #222", fontSize: "14px" },
  infoLabel: { color: "#888" },
};

export default function MovieBooking() {
  const [page, setPage]       = useState(1);
  const [movie, setMovie]     = useState(null);
  const [form, setForm]       = useState({ name: "", email: "", mobile: "" });
  const [errors, setErrors]   = useState({});
  const [booking, setBooking] = useState(null);

  function goToMovie(m) { setMovie(m); setPage(2); }
  function goHome() { setPage(1); setMovie(null); setForm({ name: "", email: "", mobile: "" }); setErrors({}); }

  function validate() {
    const e = {};
    if (!form.name.trim())                    e.name   = "Name is required";
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email  = "Valid email required";
    if (!form.mobile.match(/^\d{10}$/))       e.mobile = "Enter valid 10-digit mobile";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    const id = "BK" + Math.random().toString(36).substring(2, 8).toUpperCase();
    setBooking({ ...form, id, movie: movie.title, price: movie.price });
    setPage(4);
  }

  return (
    <div style={S.app}>
      {/* Header */}
      <div style={S.header}>
        <div style={S.logo}>🎬 CineBook</div>
        <div>
          {page > 1 && <button style={S.backBtn} onClick={() => setPage(page - 1)}>← Back</button>}
          {page > 1 && <button style={S.backBtn} onClick={goHome}>🏠 Home</button>}
        </div>
      </div>

      {/* PAGE 1 */}
      {page === 1 && (
        <>
          <div style={{ padding: "24px 32px 0", fontSize: "22px", fontWeight: "700" }}>Now Showing</div>
          <div style={S.grid}>
            {MOVIES.map(m => (
              <div key={m.id} style={S.card} onClick={() => goToMovie(m)}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                <MoviePoster movie={m} />
                <div style={S.cardBody}>
                  <div style={S.cardTitle}>{m.title}</div>
                  <div style={S.cardMeta}>
                    <span>{m.genre}</span>
                    <span style={S.rating}>⭐ {m.rating}</span>
                  </div>
                  <div style={{ fontSize: "12px", color: "#e50914", marginTop: "4px", fontWeight: "600" }}>₹{m.price}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* PAGE 2 */}
      {page === 2 && movie && (
        <div style={S.detailWrap}>
          <div style={S.detailCard}>
            <MoviePoster movie={movie} height={280} fontSize={28} />
            <div style={S.detailBody}>
              <div style={S.detailTitle}>{movie.title}</div>
              <div style={S.detailMeta}>
                <span>🎭 {movie.genre}</span>
                <span>⭐ {movie.rating}/10</span>
                <span>⏱ {movie.duration}</span>
                <span style={{ color: "#e50914", fontWeight: "700" }}>₹{movie.price}</span>
              </div>
              <p style={{ color: "#aaa", lineHeight: "1.7", marginBottom: "24px" }}>
                Experience the magic of <strong style={{ color: "#fff" }}>{movie.title}</strong> — a {movie.genre.toLowerCase()} masterpiece rated {movie.rating} on IMDb. Running time: {movie.duration}. Book your seats now and enjoy the show on the big screen!
              </p>
              <button style={S.bookBtn} onClick={() => setPage(3)}>🎟 Book Seats — ₹{movie.price}</button>
            </div>
          </div>
        </div>
      )}

      {/* PAGE 3 */}
      {page === 3 && (
        <div style={S.formWrap}>
          <div style={S.formCard}>
            <div style={S.formTitle}>🎟 Book Ticket — {movie?.title}</div>

            <label style={S.label}>Full Name</label>
            <input style={S.input} placeholder="John Doe" value={form.name}
              onChange={e => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: "" }); }} />
            {errors.name && <div style={S.error}>{errors.name}</div>}

            <label style={S.label}>Email Address</label>
            <input style={S.input} placeholder="john@example.com" value={form.email}
              onChange={e => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: "" }); }} />
            {errors.email && <div style={S.error}>{errors.email}</div>}

            <label style={S.label}>Mobile Number</label>
            <input style={S.input} placeholder="10-digit mobile" value={form.mobile} maxLength={10}
              onChange={e => { setForm({ ...form, mobile: e.target.value }); setErrors({ ...errors, mobile: "" }); }} />
            {errors.mobile && <div style={S.error}>{errors.mobile}</div>}

            <button style={S.submitBtn} onClick={handleSubmit}>Confirm Booking</button>
          </div>
        </div>
      )}

      {/* PAGE 4 */}
      {page === 4 && booking && (
        <div style={S.successWrap}>
          <div style={S.successCard}>
            <div style={{ fontSize: "64px", marginBottom: "16px" }}>🎉</div>
            <div style={{ fontSize: "26px", fontWeight: "800", color: "#4caf50", marginBottom: "8px" }}>Booking Confirmed!</div>
            <p style={{ color: "#888", marginBottom: "8px" }}>Your Booking ID</p>
            <div style={S.bookingId}>{booking.id}</div>
            <div style={{ textAlign: "left", marginTop: "24px" }}>
              <div style={S.infoRow}><span style={S.infoLabel}>Movie</span><span>{booking.movie}</span></div>
              <div style={S.infoRow}><span style={S.infoLabel}>Name</span><span>{booking.name}</span></div>
              <div style={S.infoRow}><span style={S.infoLabel}>Email</span><span>{booking.email}</span></div>
              <div style={S.infoRow}><span style={S.infoLabel}>Mobile</span><span>{booking.mobile}</span></div>
              <div style={{ ...S.infoRow, borderBottom: "none" }}><span style={S.infoLabel}>Amount Paid</span><span style={{ color: "#4caf50", fontWeight: "700" }}>₹{booking.price}</span></div>
            </div>
            <button style={{ ...S.submitBtn, marginTop: "28px", background: "#222", border: "1px solid #444" }} onClick={goHome}>
              Browse More Movies
            </button>
          </div>
        </div>
      )}
    </div>
  );
}