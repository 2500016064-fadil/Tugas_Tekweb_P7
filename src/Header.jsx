import { useEffect, useState } from "react";

// ============================================================
// Header.jsx — Bagian paling atas: foto, nama, dan tagline
// ============================================================
// Cara ubah: cukup edit data di bagian "DATA" di bawah ini.

function Header({ theme, onToggleTheme }) {
  // ---------- DATA (edit di sini) ----------
  const name = "Fadhilah Muhammad Firdaus"; // nama lengkap
  const studentId = "2500016064";
  const major = "Sistem Informasi";
  const tagline =
    "Mahasiswa Sistem Informasi yang suka mengubah data dan ide menjadi aplikasi yang berguna.";
  const photo = `${import.meta.env.BASE_URL}profile.jpg`; // foto dari folder public/
  const openToCollab = true; // true = badge "Terbuka untuk kolaborasi" muncul
  const [isProfileFlipped, setIsProfileFlipped] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");

  useEffect(() => {
    const visibleSections = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }

          const mostVisible = [...visibleSections.entries()].sort(
            (first, second) => second[1] - first[1],
          )[0];
          if (mostVisible) setActiveSection(mostVisible[0]);
        });
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0, 0.2, 0.5, 1] },
    );

    ["beranda", "tentang", "belajar", "proyek", "kontak"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Membuat inisial otomatis dari nama: "Fadhilah Muhammad" -> "FM"
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  return (
    <header className="header">
      <div className="wrap">
        <nav className="topbar" aria-label="Navigasi utama">
          <a
            className="wordmark"
            href="#beranda"
            onClick={() => setActiveSection("beranda")}
            aria-label="Fadhilah, kembali ke beranda"
          >
            <span className="wordmark-mark">{initials}</span>
            <span>Portfolio<span className="footer-mark">.</span></span>
          </a>
          <div className="nav-links">
            <a
              className={activeSection === "tentang" ? "is-active" : undefined}
              href="#tentang"
              onClick={() => setActiveSection("tentang")}
              aria-current={activeSection === "tentang" ? "location" : undefined}
            >
              Tentang saya
            </a>
            <a
              className={activeSection === "belajar" ? "is-active" : undefined}
              href="#belajar"
              onClick={() => setActiveSection("belajar")}
              aria-current={activeSection === "belajar" ? "location" : undefined}
            >
              Yang saya pelajari
            </a>
            <a
              className={activeSection === "proyek" ? "is-active" : undefined}
              href="#proyek"
              onClick={() => setActiveSection("proyek")}
              aria-current={activeSection === "proyek" ? "location" : undefined}
            >
              Tugas dan karya
            </a>
            <a
              className={activeSection === "kontak" ? "is-active" : undefined}
              href="#kontak"
              onClick={() => setActiveSection("kontak")}
              aria-current={activeSection === "kontak" ? "location" : undefined}
            >
              Kontak saya
            </a>
            <a
              className={`nav-cta${activeSection === "proyek" ? " is-active" : ""}`}
              data-magnetic
              href="#proyek"
              onClick={() => setActiveSection("proyek")}
            >
              Jelajahi karya <span aria-hidden="true">↗</span>
            </a>
            <button
              className="theme-toggle"
              data-magnetic
              type="button"
              onClick={onToggleTheme}
              aria-label={`Aktifkan mode ${theme === "dark" ? "terang" : "gelap"}`}
              title={`Aktifkan mode ${theme === "dark" ? "terang" : "gelap"}`}
            >
              <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
              <span>{theme === "dark" ? "Terang" : "Gelap"}</span>
            </button>
          </div>
        </nav>

        <div className="hero" id="beranda">
          <div className="hero-copy">
            <span className="eyebrow"><span className="availability-dot" /> Mahasiswa Sistem Informasi</span>
            <h1>Halo, saya <span>Fadhilah.</span></h1>
            <p className="tagline">{tagline} Saya senang terus bereksperimen dan mengembangkan solusi digital yang bermanfaat.</p>
            <div className="hero-actions">
              <a className="button button-primary" data-magnetic href="#proyek">Lihat proyek <span aria-hidden="true">↘</span></a>
              <a className="button button-secondary" href="#tentang">Kenali saya</a>
            </div>
          </div>

          <div className="portrait-wrap">
            <span className="hero-orbit" aria-hidden="true" />
            <button
              className={`profile-flip${isProfileFlipped ? " is-flipped" : ""}`}
              type="button"
              onClick={() => setIsProfileFlipped((flipped) => !flipped)}
              aria-pressed={isProfileFlipped}
              aria-label={isProfileFlipped ? "Tampilkan foto profil" : "Tampilkan profil singkat"}
            >
              <span className="profile-flip-inner">
                <span className="profile-face profile-front" aria-hidden={isProfileFlipped}>
                  <span className="avatar">
                    {photo ? (
                      <img
                        src={photo}
                        alt={`Foto profil ${name}`}
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                          event.currentTarget.parentElement?.classList.add("avatar-fallback");
                        }}
                      />
                    ) : (
                      <span>{initials}</span>
                    )}
                  </span>
                  <span className="flip-hint">Klik untuk lihat profil <span aria-hidden="true">↻</span></span>
                </span>
                <span className="profile-face profile-back" aria-hidden={!isProfileFlipped}>
                  <span className="profile-monogram">{initials}</span>
                  <span className="profile-label">Profil mahasiswa</span>
                  <span className="profile-name">{name}</span>
                  <span className="profile-divider" />
                  <span className="profile-detail">
                    <span>NIM</span>
                    <strong>{studentId}</strong>
                  </span>
                  <span className="profile-detail">
                    <span>Program studi</span>
                    <strong>{major}</strong>
                  </span>
                  <span className="flip-hint">Klik untuk lihat foto <span aria-hidden="true">↻</span></span>
                </span>
              </span>
            </button>
            {openToCollab && (
              <div className="portrait-note" aria-hidden="true">
                <strong>Terbuka untuk kolaborasi</strong>
                Senang belajar bersama
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;