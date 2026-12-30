import aboutPortrait from '../assets/Me-Port.jpeg'

const AboutMeSection = ({ timelineStep }) => (
  <section className="about-section" id="about-me" aria-labelledby="about-title">
    <div className="about-timeline">
      <div className="timeline-line" aria-hidden="true">
        <div className="timeline-line-progress" />
      </div>

      <article className={`timeline-item timeline-item--left ${timelineStep === 0 ? 'is-active' : ''}`}>
        <div className="timeline-dot" />
        <div className="timeline-photo" aria-hidden="true">
          <img src={aboutPortrait} alt="" />
        </div>
        <p className="timeline-year">01 — Personal Introduction</p>
        <h2 id="about-title">Perkenalkan, Saya Firman Candra</h2>
        <p className="timeline-description">
          Perkenalan diri, nama, status, dan deskripsi singkat tentang diri saya.
        </p>
      </article>

      <article className={`timeline-item timeline-item--right ${timelineStep === 1 ? 'is-active' : ''}`}>
        <div className="timeline-dot" />
        <div className="timeline-photo" aria-hidden="true">
          <img src={aboutPortrait} alt="" />
        </div>
        <p className="timeline-year">02 — My Story</p>
        <h2>Cerita Perjalanan Saya</h2>
        <p className="timeline-description">
          Cerita perjalanan saya mengenai teknologi, programming, dan alasan memilih bidang IT.
        </p>
      </article>

      <article className={`timeline-item timeline-item--left education-item ${timelineStep === 2 ? 'is-active' : ''}`}>
        <div className="timeline-dot" />
        <p className="timeline-year">03 — SMA</p>
        <h2>SMAN 2 BANGKALAN</h2>
        <p className="timeline-description">
          Riwayat pendidikan SMA saya berada di SMAN 2 BANGKALAN, dengan jurusan yang ditempuh yaitu MIPA
        </p>
      </article>

      <article className={`timeline-item timeline-item--right education-item ${timelineStep === 2 ? 'is-active' : ''}`}>
        <div className="timeline-dot" />
        <p className="timeline-year">03 — Kuliah</p>
        <h2>Pendidikan Tinggi</h2>
        <p className="timeline-description">
          Tambahkan nama perguruan tinggi, jurusan, tahun pendidikan, serta fokus atau pencapaian kuliah di sini.
        </p>
      </article>

      <article className={`timeline-item timeline-item--right ${timelineStep === 3 ? 'is-active' : ''}`}>
        <div className="timeline-dot" />
        <div className="timeline-photo" aria-hidden="true">
          <img src={aboutPortrait} alt="" />
        </div>
        <p className="timeline-year">04 — My Philosophy</p>
        <h2>Prinsip &amp; Nilai</h2>
        <p className="timeline-description">
          Prinsip, cara berpikir, dan nilai yang saya pegang dalam belajar maupun bekerja.
        </p>
      </article>

      <article className={`timeline-item timeline-item--left ${timelineStep === 4 ? 'is-active' : ''}`}>
        <div className="timeline-dot" />
        <div className="timeline-photo" aria-hidden="true">
          <img src={aboutPortrait} alt="" />
        </div>
        <p className="timeline-year">05 — My Vision</p>
        <h2>Arah &amp; Impian</h2>
        <p className="timeline-description">
          Tujuan karier, aspirasi, dan bidang teknologi yang ingin saya kembangkan.
        </p>
      </article>
    </div>
  </section>
)

export default AboutMeSection
