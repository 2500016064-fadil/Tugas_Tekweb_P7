const topics = [
  {
    name: "Basis data",
    description:
      "Mempelajari pengelolaan database menggunakan MySQL, mulai dari pembuatan view, pengaturan hak akses pengguna (GRANT dan PRIVILEGES), remote database, hingga replikasi database dengan metode master-slave.",
  },
  {
    name: "Proses bisnis",
    description:
      "Mempelajari cara memetakan dan menganalisis alur kerja menggunakan notasi BPMN melalui Bizagi, termasuk memahami tahapan proses dan peluang penyederhanaannya.",
  },
  {
    name: "Analisis data",
    description:
      "Menggunakan Python untuk mengolah dan menyajikan data, meliputi visualisasi, transformasi data, serta perhitungan ukuran pemusatan data dalam praktikum Statistika dan Probabilitas.",
  },
  {
    name: "Dokumen kebutuhan",
    description:
      "Mempelajari penyusunan dan peninjauan Business Requirements Document (BRD) untuk mendefinisikan kebutuhan bisnis, ruang lingkup, dan kebutuhan sebuah sistem.",
  },
  {
    name: "Web dasar",
    description:
      "Mengenal dasar pengembangan website menggunakan HTML, CSS, dan Tailwind CSS. Saya juga menerapkan materi tersebut dalam pembuatan halaman portofolio ini.",
  },
];

function Learning() {
  return (
    <section className="section learning-section" id="belajar" aria-labelledby="learning-title">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Proses belajar</span>
          <h2 id="learning-title">Yang saya pelajari</h2>
        </div>
        <p>Beberapa bidang yang sedang saya dalami selama menempuh studi Sistem Informasi.</p>
      </div>

      <dl className="learning-list">
        {topics.map((topic) => (
          <div className="learning-row" key={topic.name}>
            <dt>{topic.name}</dt>
            <dd>{topic.description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Learning;
