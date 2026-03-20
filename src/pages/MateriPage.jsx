import { Link } from 'react-router-dom'

const materi = [
  {
    id: 1,
    path: '/tugas/1',
    tag: 'Materi 1',
    title: 'Konsep Dasar NLP, Komputasi Linguistik, dan Tantangan dalam Natural Language Processing',
    description: 'Membahas pengertian NLP, sumber data teks, pipeline pemrosesan, aspek-aspek komputasi linguistik, serta berbagai tantangan yang dihadapi dalam pemrosesan bahasa alami seperti ambiguitas, multilingual, dan isu etika.',
    date: 'Maret 2026',
  },
  // Tambahkan materi baru di sini, contoh:
  // {
  //   id: 2,
  //   path: '/tugas/2',
  //   tag: 'Materi 2',
  //   title: 'Judul Materi 2',
  //   description: 'Deskripsi singkat materi 2.',
  //   date: 'April 2026',
  // },
]

function MateriPage() {
  return (
    <div className="materi-page">
      <header className="materi-header">
        <h1>Daftar Materi</h1>
        <p>Materi-materi mata kuliah Natural Language Processing</p>
      </header>

      <section className="materi-section">
        <div className="materi-container">
          {materi.map((item) => (
            <Link to={item.path} className="materi-card" key={item.id}>
              <span className="materi-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="materi-footer">
                <span>{item.date}</span>
                <span>&bull;</span>
                <span>Ichlasul Amal Al Ulil Haq</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default MateriPage
