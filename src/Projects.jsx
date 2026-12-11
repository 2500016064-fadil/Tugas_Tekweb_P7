// ============================================================
// Projects.jsx — Daftar proyek / karya
// ============================================================
// Cara ubah: edit isi array "projects". Minimal 3 proyek.
// - status: "selesai" atau "proses"
// - link: isi URL (GitHub/demo). Kosongkan "" kalau belum ada.

function Projects() {
  // ---------- DATA (edit di sini) ----------
  const baseUrl = import.meta.env.BASE_URL;
  const projects = [
    {
      id: 1,
      title: "Sistem Pemesanan Tiket Bioskop",
      description:
        "Aplikasi Python berbasis OOP untuk memesan tiket, memilih kursi, dan mencetak struk.",
      tech: ["Python", "OOP"],
      status: "selesai",
      link: "https://github.com/2500016064-fadil",
    },
    {
      id: 2,
      title: "Pelacak Tabungan Mahasiswa",
      description:
        "Spreadsheet untuk mencatat pemasukan dan pengeluaran bulanan dengan rumus otomatis.",
      tech: ["Excel", "Formula"],
      status: "selesai",
      link: "https://docs.google.com/document/d/1ufQYs8ocqDxKxNICHD_1TMe8CO6QobEqgTVcp0oKJF4/edit?tab=t.0",
    },
    {
      id: 3,
      title: "Website Profil dengan React",
      description:
        "Halaman profil pribadi dari komponen-komponen kecil yang bisa dipakai ulang.",
      tech: ["React", "CSS"],
      status: "proses",
      link: "https://docs.google.com/document/d/1nrbIZTW0z2L7BSEp5IIMPWkejs03Clbx45gMs9PCdmI/edit?tab=t.0",
    },
    {
      id: 4,
      title: "Praktikum Sistem Basis Data",
      description:
        "Rangkaian modul MySQL dari view, GRANT dan PRIVILEGES, sampai remote database. Pada modul terakhir, saya menyiapkan replikasi master-slave dengan Laragon bersama rekan satu tim.",
      tech: ["MySQL", "Laragon"],
      status: "akademik",
      link: `${baseUrl}assets/B_2500016064_Fadhilah%20Muhammad%20Firdaus_P6.pdf`,
      linkLabel: "Lihat karya",
    },
    {
      id: 5,
      title: "BRD Sistem Manajemen Aset dan Clearance Karyawan",
      description:
        "Tugas Engineering Studio bersama tim BoundTech untuk merumuskan kebutuhan bisnis sistem pencatatan aset perusahaan dan proses clearance karyawan.",
      tech: ["Kerja tim", "Analisis kebutuhan"],
      status: "akademik",
      link: "https://docs.google.com/document/d/1ufQYs8ocqDxKxNICHD_1TMe8CO6QobEqgTVcp0oKJF4/edit?tab=t.0",
      linkLabel: "Lihat karya",
    },
    {
      id: 6,
      title: "Pemodelan Proses Bisnis",
      description:
        "Memetakan alur kerja ke dalam diagram BPMN menggunakan Bizagi, lalu menganalisis tahapan yang dapat disederhanakan.",
      tech: ["BPMN", "Bizagi"],
      status: "akademik",
      link: "https://www.bizagi.com/en/platform/modeler",
      linkLabel: "Lihat karya",
    },
    {
      id: 7,
      title: "Praktikum Statistika dan Probabilitas",
      description:
        "Mengolah dan menyajikan data dengan Python, mulai dari visualisasi dan transformasi hingga menghitung ukuran pemusatan data.",
      tech: ["Python", "Visualisasi data"],
      status: "akademik",
      link: "https://drive.google.com/drive/folders/1GsgkrSZ6w-zRIFItt9V3P5GJi4r_R2lG?usp=sharing",
      linkLabel: "Lihat karya",
    },
    {
      id: 8,
      title: "Cilok Bigbang",
      description:
        "Rencana usaha kuliner mahasiswa yang mencakup riset pasar, mencari tahu perizinan, menghitung biaya, dan menyusun rencana pemasaran.",
      tech: ["Riset pasar", "Rencana usaha"],
      status: "akademik",
      link: `${baseUrl}assets/CILOK%20-%20KWU.pdf`,
      linkLabel: "Lihat karya",
    },
  ];

  return (
    <section className="section projects-section" id="proyek" aria-labelledby="projects-title">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Eksplorasi dan praktik</span>
          <h2 id="projects-title">Tugas dan karya</h2>
        </div>
        <p>Beberapa proyek dan pekerjaan kuliah yang menjadi bagian dari perjalanan belajar saya.</p>
      </div>

      <div className="projects">
        {projects.map((project) => (
          <article
            key={project.id}
            className="card"
            onPointerMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty("--card-x", `${event.clientX - bounds.left}px`);
              event.currentTarget.style.setProperty("--card-y", `${event.clientY - bounds.top}px`);
            }}
          >
            <div className="card-top">
              <span className="project-index">
                {String(project.id).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
              <span
                className={`status ${project.status === "selesai" ? "done" : project.status === "proses" ? "wip" : "academic"}`}
              >
                {project.status === "selesai"
                  ? "Selesai"
                  : project.status === "proses"
                    ? "Dalam proses"
                    : "Tugas kuliah"}
              </span>
            </div>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <ul className="tags">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            {project.link && (
              <a className="card-link" href={project.link} target="_blank" rel="noreferrer">
                {project.linkLabel || "Lihat proyek"} <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;