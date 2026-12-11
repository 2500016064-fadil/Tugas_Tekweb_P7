// ============================================================
// About.jsx — Bio singkat + daftar skills
// ============================================================
// Cara ubah: edit teks bio, info kampus, atau tambah/hapus skill di array.

function About() {
  // ---------- DATA (edit di sini) ----------
  const bio =
    "Saya mahasiswa Sistem Informasi di Universitas Ahmad Dahlan. Saya tertarik pada pengembangan web, basis data, dan analisis proses bisnis. Saat ini sedang belajar membangun antarmuka dengan React.";
  const story = [
    "Halo! Saya Fadhilah Muhammad Firdaus, biasa dipanggil Fadli. Saat ini saya mahasiswa semester 3 Program Studi Sistem Informasi di Universitas Ahmad Dahlan, Yogyakarta.",
    "Saya juga tertarik pada desain, khususnya UI/UX. Bagi saya, aplikasi yang baik bukan hanya berjalan dengan benar, tetapi juga mudah dipahami dan nyaman digunakan.",
    "Di luar perkuliahan, saya senang mencoba hal baru dan mengembangkan ide, termasuk usaha kuliner kecil bersama teman. Pengalaman itu mengajarkan saya tentang kreativitas, kerja sama, dan mengubah gagasan menjadi sesuatu yang nyata.",
  ];

  const campus = "Universitas Ahmad Dahlan"; // kampus
  const major = "Sistem Informasi"; // program studi

  // Array skills: "level" adalah angka 0–100 untuk panjang bar
  // Mau tambah skill? Tambahkan satu baris { id, name, level } baru.
  const skills = [
    { id: 1, name: "HTML & CSS", level: 80 },
    { id: 2, name: "JavaScript", level: 65 },
    { id: 3, name: "React", level: 50 },
    { id: 4, name: "MySQL", level: 70 },
    { id: 5, name: "Python", level: 60 },
    { id: 6, name: "Prompting AI", level: 90 },
  ];

  return (
    <section className="section" id="tentang" aria-labelledby="about-title">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Tentang saya</span>
          <h2 id="about-title">Belajar, mencoba,<br />lalu bertumbuh.</h2>
        </div>
        <p>Ruang untuk berbagi minat, perjalanan belajar, dan keterampilan yang terus saya kembangkan.</p>
      </div>

      <div className="about-grid">
        <div>
          <div className="bio-copy">
            <p className="bio">{bio}</p>
            {story.map((paragraph) => (
              <p className="bio" key={paragraph}>{paragraph}</p>
            ))}
            <p className="bio">
              Saya menikmati proses memecahkan masalah secara bertahap—mulai
              dari memahami kebutuhan, merancang solusi, hingga mewujudkannya
              menjadi sesuatu yang bisa digunakan. Website ini menjadi tempat
              saya mengumpulkan proses belajar, proyek, dan karya selama
              perjalanan di dunia Sistem Informasi.
            </p>
          </div>
          <p className="meta"><span className="meta-mark" aria-hidden="true">✦</span>{major}<span aria-hidden="true">·</span>{campus}</p>
        </div>
        <div>
          <div className="skills-heading">
            <h3>Keahlian yang saya pelajari</h3>
            <span>Area fokus</span>
          </div>
          <ul className="skills">
            {skills.map((skill) => (
              <li key={skill.id} className="skill">
                <div className="skill-top">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="bar" role="progressbar" aria-label={skill.name} aria-valuenow={skill.level} aria-valuemin="0" aria-valuemax="100">
                  <div className="bar-fill" style={{ width: `${skill.level}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;