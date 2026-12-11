const contactMethods = [
  {
    label: "Email",
    value: "2500016064@webmail.uad.ac.id",
    href: "mailto:2500016064@webmail.uad.ac.id",
  },
  {
    label: "GitHub",
    value: "github.com/2500016064-fadil",
    href: "https://github.com/2500016064-fadil",
  },
  {
    label: "WhatsApp",
    value: "0858-7634-4512",
    href: "https://wa.me/6285876344512",
  },
];

const campus = "Universitas Ahmad Dahlan 4, Yogyakarta";
const mapUrl =
  "https://maps.google.com/maps?q=Universitas%20Ahmad%20Dahlan%20Kampus%204%20Yogyakarta&output=embed";
const mapLink =
  "https://www.google.com/maps/search/?api=1&query=Universitas%20Ahmad%20Dahlan%20Kampus%204%20Yogyakarta";

function Contact() {
  return (
    <section className="section contact-section" id="kontak" aria-labelledby="contact-title">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Mari terhubung</span>
          <h2 id="contact-title">Kontak saya</h2>
        </div>
        <p>
          Kalau mau berdiskusi soal tugas, kerja kelompok, atau sekadar bertukar
          catatan kuliah, hubungi saya lewat salah satu media berikut.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-details">
          {contactMethods.map((method) => (
            <div className="contact-item" key={method.label}>
              <span className="contact-label">{method.label}</span>
              <a className="contact-link" href={method.href} target={method.label === "Email" ? undefined : "_blank"} rel={method.label === "Email" ? undefined : "noreferrer"}>
                {method.value}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          ))}
          <div className="contact-item">
            <span className="contact-label">Kampus</span>
            <span className="contact-location">{campus}</span>
          </div>
        </div>

        <div className="contact-map">
          <iframe
            src={mapUrl}
            title={`Peta ${campus}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="contact-map-link" href={mapLink} target="_blank" rel="noreferrer">
            Buka peta di Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
