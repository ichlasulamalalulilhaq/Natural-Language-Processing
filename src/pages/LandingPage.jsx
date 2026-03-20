import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div className="landing-fullscreen">
      <div className="landing-hero-full">
        <div className="landing-hero-content">
          <p className="landing-label">Mata Kuliah</p>
          <h1 className="landing-title">Natural Language Processing</h1>
          <div className="landing-divider" />
          <p className="landing-author">
            oleh <strong>Ichlasul Amal Al Ulil Haq</strong>
          </p>
          <p className="landing-subtitle">
            Kumpulan materi dan tugas mata kuliah Natural Language Processing.
          </p>
          <Link to="/materi" className="landing-btn">
            Lihat Materi &rarr;
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
