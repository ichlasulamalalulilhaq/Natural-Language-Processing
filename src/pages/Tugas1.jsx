import { Link } from 'react-router-dom'
import { useEffect } from 'react'

function Tugas1() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="article-page">

      <header className="article-header">
        <span className="article-card-tag">Tugas 1</span>
        <h1>Konsep Dasar NLP, Komputasi Linguistik, dan Tantangan dalam Natural Language Processing</h1>
        <p className="article-meta">
          Ditulis oleh <strong>Ichlasul Amal Al Ulil Haq</strong> &bull; Maret 2026
        </p>
      </header>

      <nav className="toc">
        <h2>Daftar Isi</h2>
        <ol>
          <li>
            <a href="#konsep-dasar">Konsep Dasar NLP</a>
            <ol>
              <li><a href="#pengertian-nlp">Pengertian NLP</a></li>
              <li><a href="#sumber-data">Sumber Data Teks</a></li>
              <li><a href="#jenis-task">Jenis Task NLP</a></li>
              <li><a href="#pipeline">Pipeline NLP</a></li>
            </ol>
          </li>
          <li>
            <a href="#komputasi-linguistik">Komputasi Linguistik</a>
            <ol>
              <li><a href="#pengertian-komling">Pengertian</a></li>
              <li><a href="#aspek-komling">Aspek-Aspek Komputasi Linguistik</a></li>
              <li><a href="#penerapan-komling">Contoh Penerapan</a></li>
            </ol>
          </li>
          <li>
            <a href="#tantangan">Tantangan dalam NLP</a>
            <ol>
              <li><a href="#ambiguitas">Ambiguitas Bahasa</a></li>
              <li><a href="#kontekstual">Makna Kontekstual</a></li>
              <li><a href="#formal-informal">Bahasa Formal vs Informal</a></li>
              <li><a href="#multilingual">Multilingual dan Low Resource</a></li>
              <li><a href="#bias-etika">Bias dan Etika</a></li>
            </ol>
          </li>
          <li><a href="#daftar-pustaka">Daftar Pustaka</a></li>
        </ol>
      </nav>

      <article className="article-content">

        {/* ============================================================
            BAB 1: KONSEP DASAR NLP
        ============================================================ */}
        <section>
          <h2 id="konsep-dasar">1. Konsep Dasar NLP</h2>

          <h3 id="pengertian-nlp">1.1 Pengertian NLP</h3>
          <p>
            Natural Language Processing, atau yang biasa disingkat NLP, adalah bidang
            ilmu yang mempelajari bagaimana komputer bisa memahami bahasa manusia.
            Bidang ini berada di persimpangan antara ilmu komputer, kecerdasan buatan,
            dan linguistik. Tujuan utamanya sederhana: membuat komputer bisa membaca,
            mendengar, dan merespons bahasa kita sehari-hari <a href="#ref-1">[1]</a>.
          </p>
          <p>
            Eisenstein <a href="#ref-2">[2]</a> mendefinisikan NLP sebagai kumpulan
            metode komputasional untuk menganalisis teks. Metode-metode ini bekerja
            di berbagai level—mulai dari memecah kalimat jadi kata-kata, sampai
            memahami maksud di balik sebuah paragraf. Intinya, NLP berusaha membuat
            komputer punya kemampuan berbahasa yang mendekati manusia.
          </p>
          <p>
            Perkembangan NLP sendiri sudah cukup panjang. Dulu, pendekatan yang dipakai
            masih <em>rule-based</em>—peneliti menyusun aturan gramatikal satu per satu
            secara manual. Pendekatan ini memakan waktu dan susah di-scale. Seiring
            waktu, metodenya bergeser ke <em>machine learning</em>, lalu ke{' '}
            <em>deep learning</em> <a href="#ref-3">[3]</a>. Pergeseran ini terjadi
            karena dua hal: data teks makin banyak tersedia di internet, dan arsitektur
            neural network makin canggih.
          </p>

          <h3 id="sumber-data">1.2 Sumber Data Teks</h3>
          <p>
            Data teks untuk NLP bisa diambil dari mana saja, tapi setiap sumber punya
            karakteristik yang beda. Bird, Klein, dan Loper <a href="#ref-4">[4]</a>{' '}
            membagi sumber data teks ke beberapa kategori:
          </p>
          <ul>
            <li>
              <strong>Media Sosial</strong> — Twitter (sekarang X), Facebook, Instagram,
              dan platform sejenis. Teksnya cenderung pendek, informal, penuh singkatan,
              dan campur-campur bahasa. Contoh: "Gw lagi di mall nih, lu mau join ga?"
            </li>
            <li>
              <strong>Berita Online</strong> — Artikel dari Kompas.com, Detik.com, dan
              portal berita lainnya. Bahasanya formal, strukturnya jelas, dan mengikuti
              kaidah jurnalistik.
            </li>
            <li>
              <strong>Dokumen Resmi</strong> — Peraturan pemerintah, undang-undang,
              jurnal ilmiah. Bahasanya sangat formal dan teknis.
            </li>
            <li>
              <strong>Percakapan</strong> — Transkrip chat WhatsApp, percakapan customer
              service, dialog film. Sifatnya interaktif dan sangat tergantung konteks.
            </li>
            <li>
              <strong>Web Crawling</strong> — Data yang dikumpulkan otomatis dari
              berbagai website. Common Crawl, misalnya, mengumpulkan miliaran halaman
              web dari seluruh dunia.
            </li>
          </ul>
          <p>
            Karena karakteristiknya beda-beda, teknik preprocessing yang dipakai juga
            harus disesuaikan. Teks dari Twitter butuh penanganan berbeda dibanding
            teks dari jurnal ilmiah <a href="#ref-5">[5]</a>.
          </p>

          <h3 id="jenis-task">1.3 Jenis Task NLP</h3>
          <p>
            Ada banyak task yang bisa dikerjakan dengan NLP. Jurafsky dan Martin{' '}
            <a href="#ref-1">[1]</a> menjelaskan beberapa yang paling umum:
          </p>
          <ol>
            <li>
              <strong>Klasifikasi Teks</strong> — Mengelompokkan dokumen ke kategori
              tertentu. Contoh paling sederhana: filter spam email. Sistem membaca
              email masuk dan memutuskan apakah itu spam atau bukan.
            </li>
            <li>
              <strong>Named Entity Recognition (NER)</strong> — Mengidentifikasi nama
              orang, tempat, organisasi, dan tanggal dalam teks. Misalnya, dari kalimat
              "Jokowi meresmikan MRT Jakarta tanggal 12 Maret 2019", sistem bisa
              mengekstrak: Jokowi (orang), MRT Jakarta (tempat), 12 Maret 2019 (tanggal).
            </li>
            <li>
              <strong>Analisis Sentimen</strong> — Menentukan apakah sebuah teks bernada
              positif, negatif, atau netral. Banyak dipakai untuk memantau respons
              konsumen terhadap produk di media sosial.
            </li>
            <li>
              <strong>Machine Translation</strong> — Menerjemahkan teks dari satu bahasa
              ke bahasa lain. Google Translate adalah contoh paling populer.
            </li>
            <li>
              <strong>Text Summarization</strong> — Membuat ringkasan dari dokumen
              panjang. Ada dua pendekatan: ekstraktif (mengambil kalimat penting dari
              teks asli) dan abstraktif (menulis ulang inti dokumen dengan kalimat baru).
            </li>
            <li>
              <strong>Question Answering</strong> — Sistem yang bisa menjawab pertanyaan
              berdasarkan dokumen yang diberikan. Bukan sekadar mengembalikan link,
              tapi langsung memberikan jawaban.
            </li>
            <li>
              <strong>Part-of-Speech Tagging</strong> — Memberi label gramatikal pada
              setiap kata: mana kata benda, mana kata kerja, mana kata sifat, dan
              seterusnya.
            </li>
          </ol>

          <h3 id="pipeline">1.4 Pipeline NLP</h3>
          <p>
            Pipeline NLP adalah urutan langkah yang dilalui data teks dari mentah
            sampai jadi output yang berguna. Bird et al. <a href="#ref-4">[4]</a> dan
            Eisenstein <a href="#ref-2">[2]</a> menggambarkan tahapannya seperti ini:
          </p>
          <ol>
            <li>
              <strong>Pengumpulan Data</strong> — Langkah pertama adalah mengumpulkan
              data mentah. Bisa dari scraping web, API media sosial, atau dataset
              yang sudah tersedia seperti Wikipedia dump.
            </li>
            <li>
              <strong>Preprocessing</strong> — Membersihkan dan menyiapkan data.
              Prosesnya meliputi:
              <ul>
                <li>Tokenisasi — memecah kalimat jadi kata-kata</li>
                <li>Case folding — mengubah semua huruf jadi lowercase</li>
                <li>Stopword removal — menghapus kata-kata umum seperti "yang", "dan", "di"</li>
                <li>Stemming — mereduksi kata ke bentuk dasarnya ("berlari" jadi "lari")</li>
              </ul>
            </li>
            <li>
              <strong>Ekstraksi Fitur</strong> — Mengubah teks jadi angka-angka yang
              bisa diproses komputer. Teknik yang umum dipakai: Bag of Words, TF-IDF,
              atau word embeddings.
            </li>
            <li>
              <strong>Training Model</strong> — Melatih model dengan data yang sudah
              diproses. Bisa pakai algoritma klasik seperti Naive Bayes, atau model
              deep learning seperti LSTM dan Transformer.
            </li>
            <li>
              <strong>Evaluasi</strong> — Mengukur seberapa bagus model bekerja.
              Metrik yang biasa dipakai: accuracy, precision, recall, dan F1-score.
            </li>
            <li>
              <strong>Deployment</strong> — Menerapkan model ke production agar bisa
              dipakai untuk memproses data baru secara real-time.
            </li>
          </ol>
        </section>

        {/* ============================================================
            BAB 2: KOMPUTASI LINGUISTIK
        ============================================================ */}
        <section>
          <h2 id="komputasi-linguistik">2. Komputasi Linguistik</h2>

          <h3 id="pengertian-komling">2.1 Pengertian Komputasi Linguistik</h3>
          <p>
            Komputasi linguistik adalah bidang yang mempelajari bahasa manusia dari
            sudut pandang komputasi. Bidang ini menggabungkan prinsip linguistik
            dengan teknik computer science untuk memahami dan memproses bahasa{' '}
            <a href="#ref-1">[1]</a>.
          </p>
          <p>
            Banyak orang menganggap komputasi linguistik sama dengan NLP; sebenarnya
            ada perbedaan penekanan. NLP lebih fokus ke aplikasi praktis—bagaimana
            membuat sistem yang bisa langsung dipakai. Sementara komputasi linguistik
            lebih ke aspek ilmiahnya—bagaimana memodelkan bahasa secara komputasional{' '}
            <a href="#ref-2">[2]</a>. Singkatnya, komputasi linguistik lebih teoretis,
            sedangkan NLP lebih aplikatif.
          </p>

          <h3 id="aspek-komling">2.2 Aspek-Aspek Komputasi Linguistik</h3>
          <p>
            Menurut Jurafsky dan Martin <a href="#ref-1">[1]</a>, komputasi linguistik
            mencakup beberapa level analisis bahasa:
          </p>

          <h4>a. Fonologi</h4>
          <p>
            Fonologi mempelajari sistem bunyi bahasa. Dalam konteks komputasi,
            fonologi penting untuk speech recognition (mengubah suara jadi teks)
            dan text-to-speech (mengubah teks jadi suara).
          </p>
          <p>
            Contoh sederhananya begini: sistem harus bisa membedakan bunyi /b/ dan /p/
            karena "baku" dan "paku" artinya beda banget meski cuma beda satu bunyi.
          </p>

          <h4>b. Morfologi</h4>
          <p>
            Morfologi mengkaji struktur internal kata—bagaimana kata dibentuk dari
            unit-unit terkecil yang bermakna (morfem). Ambil contoh kata "berlarian"
            dalam bahasa Indonesia: kata ini terdiri dari prefiks "ber-", kata dasar
            "lari", dan sufiks "-an" <a href="#ref-2">[2]</a>.
          </p>
          <p>
            Analisis morfologi penting terutama untuk bahasa yang aglutinatif—bahasa
            di mana satu kata bisa terdiri dari banyak morfem. Bahasa Indonesia dan
            bahasa Turki termasuk dalam kategori ini.
          </p>

          <h4>c. Sintaksis</h4>
          <p>
            Sintaksis membahas aturan penyusunan kata menjadi kalimat yang gramatikal.
            Dalam komputasi, parsing sintaksis bertujuan membangun struktur pohon
            (parse tree) yang menunjukkan hubungan gramatikal antar kata{' '}
            <a href="#ref-5">[5]</a>.
          </p>
          <p>
            Dengan memahami struktur sintaksis, mesin bisa tahu mana subjek, mana
            predikat, mana objek dalam sebuah kalimat.
          </p>

          <h4>d. Semantik</h4>
          <p>
            Semantik berkaitan dengan makna—makna kata, frasa, dan kalimat. Di sisi
            komputasi, semantik berupaya merepresentasikan makna dalam bentuk yang
            bisa diproses komputer. Salah satu pendekatannya adalah word embeddings,
            di mana kata-kata direpresentasikan sebagai vektor angka. Kata-kata yang
            maknanya mirip akan punya vektor yang berdekatan <a href="#ref-3">[3]</a>.
          </p>

          <h4>e. Pragmatik</h4>
          <p>
            Pragmatik mempelajari bagaimana konteks mempengaruhi makna. Aspek ini
            mencakup implikatur, presuposisi, dan tindak tutur.
          </p>
          <p>
            Contohnya begini: kalau seseorang bilang "Apakah kamu bisa buka jendela?",
            secara harfiah itu pertanyaan tentang kemampuan. Tapi secara pragmatis,
            itu adalah permintaan sopan untuk membuka jendela. Chatbot perlu paham
            perbedaan ini agar bisa merespons dengan tepat.
          </p>

          <h3 id="penerapan-komling">2.3 Contoh Penerapan Komputasi Linguistik</h3>
          <p>
            Berikut beberapa contoh penerapan nyata dari komputasi linguistik:
          </p>
          <ul>
            <li>
              <strong>Algoritma Stemming Nazief-Adriani</strong> — Algoritma ini
              dirancang khusus untuk bahasa Indonesia. Cara kerjanya dengan memotong
              awalan, akhiran, dan sisipan secara bertahap sampai dapat kata dasar.
              Misalnya, "mempertanyakan" jadi "tanya". Library Sastrawi mengimplementasikan
              algoritma ini. Ini contoh langsung penerapan morfologi komputasional.
            </li>
            <li>
              <strong>Parsing di Mesin Pencari</strong> — Google pakai dependency
              parsing untuk memahami struktur query pengguna. Dengan ini, sistem bisa
              bedakan antara "buku tentang Python" (cari buku) dengan "Python untuk
              web" (cari tutorial).
            </li>
            <li>
              <strong>Asisten Virtual</strong> — Google Assistant dan Siri pakai
              analisis semantik untuk memahami perintah pengguna. Ketika kita bilang
              "carikan restoran terdekat yang buka sekarang", sistem harus paham
              ada tiga informasi yang diminta: lokasi (terdekat), kategori (restoran),
              dan waktu (buka sekarang).
            </li>
            <li>
              <strong>Mesin Penerjemah</strong> — Google Translate sekarang pakai
              neural machine translation yang jauh lebih bagus dari metode rule-based
              zaman dulu. Sistem bisa menangani idiom dan struktur gramatikal yang
              kompleks dengan lebih baik.
            </li>
            <li>
              <strong>Speech Recognition</strong> — Sistem seperti Google Speech
              API menerapkan fonologi komputasional untuk mengubah ucapan jadi teks.
              Untuk bahasa Indonesia, tantangannya termasuk variasi aksen daerah—
              orang Jawa, Sunda, dan Batak punya logat yang berbeda.
            </li>
          </ul>
        </section>

        {/* ============================================================
            BAB 3: TANTANGAN DALAM NLP
        ============================================================ */}
        <section>
          <h2 id="tantangan">3. Tantangan dalam NLP</h2>

          <h3 id="ambiguitas">3.1 Ambiguitas Bahasa</h3>
          <p>
            Ambiguitas adalah salah satu tantangan paling mendasar di NLP. Menurut
            Jurafsky dan Martin <a href="#ref-1">[1]</a>, ambiguitas terjadi ketika
            suatu ekspresi bahasa bisa ditafsirkan lebih dari satu cara.
          </p>
          <p>
            Ada beberapa jenis ambiguitas:
          </p>
          <ul>
            <li>
              <strong>Ambiguitas Leksikal</strong> — Muncul ketika satu kata punya
              lebih dari satu makna. Contoh klasik dalam bahasa Indonesia: kata "bisa"
              bisa berarti "racun ular" atau "mampu". Kata "bulan" bisa merujuk pada
              benda langit atau satuan waktu.
            </li>
            <li>
              <strong>Ambiguitas Sintaktis</strong> — Terjadi ketika struktur kalimat
              bisa diinterpretasikan berbeda. Contoh: "Saya melihat orang dengan
              teropong". Ini bisa berarti saya pakai teropong untuk melihat orang,
              atau saya melihat orang yang sedang bawa teropong.
            </li>
            <li>
              <strong>Ambiguitas Semantik</strong> — Berkaitan dengan makna yang tidak
              jelas pada level kalimat atau wacana, di mana relasi antar konsep bisa
              dimaknai berbeda.
            </li>
          </ul>
          <p>
            Manusia bisa menyelesaikan ambiguitas dengan mudah karena punya konteks
            dan pengalaman. Komputer butuh model yang sangat canggih untuk melakukan
            hal yang sama.
          </p>

          <h3 id="kontekstual">3.2 Makna Kontekstual</h3>
          <p>
            Satu kata bisa punya makna berbeda tergantung konteksnya <a href="#ref-2">[2]</a>.
            Lihat dua kalimat ini:
          </p>
          <blockquote>
            "Dokter itu sedang <strong>mengoperasi</strong> pasien di ruang ICU."
            <br /><em>(konteks kedokteran — melakukan pembedahan)</em>
          </blockquote>
          <blockquote>
            "Pilot itu sedang <strong>mengoperasi</strong> drone dari jarak jauh."
            <br /><em>(konteks teknologi — mengendalikan perangkat)</em>
          </blockquote>
          <p>
            Kata "mengoperasi" di kedua kalimat itu maknanya beda. Model NLP harus
            bisa memahami konteks untuk menentukan makna yang tepat.
          </p>
          <p>
            Model-model modern seperti BERT dan GPT sudah dirancang untuk memahami
            konteks. Model-model ini menghasilkan representasi kata yang berbeda
            tergantung kalimatnya. Jadi, "mengoperasi" di kalimat pertama dan kedua
            akan punya representasi vektor yang berbeda.
          </p>

          <h3 id="formal-informal">3.3 Bahasa Formal vs Informal</h3>
          <p>
            Di dunia nyata, orang tidak selalu berbahasa baku. Perbedaan antara bahasa
            formal dan informal jadi tantangan tersendiri bagi sistem NLP{' '}
            <a href="#ref-2">[2]</a>.
          </p>
          <p>
            Bahasa formal—seperti di dokumen hukum, jurnal ilmiah, dan berita resmi—
            punya ciri: tata bahasa baku, struktur kalimat teratur, dan kosakata standar.
          </p>
          <p>
            Sebaliknya, bahasa informal seperti di media sosial punya karakteristik
            berbeda:
          </p>
          <ul>
            <li><strong>Singkatan</strong> — "yg" (yang), "gk" (nggak), "bgt" (banget)</li>
            <li><strong>Bahasa gaul</strong> — "mantul" (mantap betul), "gercep" (gerak cepat)</li>
            <li><strong>Emoji</strong> — yang sering bawa makna tambahan</li>
            <li><strong>Typo yang disengaja</strong> — untuk penekanan atau ekspresi</li>
          </ul>
          <p>
            Model yang dilatih pakai korpus bahasa formal biasanya performanya turun
            kalau dihadapkan ke bahasa informal. Makanya diperlukan teknik adaptasi
            seperti normalisasi teks dan domain adaptation.
          </p>

          <h3 id="multilingual">3.4 Multilingual dan Low Resource</h3>
          <p>
            Sebagian besar riset NLP masih fokus ke bahasa-bahasa besar seperti
            Inggris, Mandarin, dan Spanyol. Joshi, Santy, Budhiraja, Bali, dan
            Choudhury <a href="#ref-6">[6]</a> melakukan studi yang mengklasifikasikan
            bahasa-bahasa di dunia ke enam kelas berdasarkan ketersediaan sumber daya
            digital.
          </p>
          <p>
            Hasilnya cukup mengejutkan: sebagian besar bahasa di dunia termasuk
            kategori <em>low resource</em>—punya sangat sedikit data digital, tools
            pemrosesan, dan model terlatih.
          </p>
          <p>
            Bahasa Indonesia, meski dituturkan lebih dari 270 juta orang, masih
            ketinggalan dibanding bahasa Inggris dalam hal ketersediaan dataset
            berlabel dan model pretrained. Lebih parah lagi, bahasa daerah seperti
            Jawa, Sunda, dan Batak punya sumber daya yang jauh lebih terbatas.
          </p>
          <p>
            Kondisi ini menciptakan ketimpangan—teknologi NLP tidak bisa melayani
            semua penutur bahasa secara merata. Ini berpotensi memperlebar kesenjangan
            digital.
          </p>

          <h3 id="bias-etika">3.5 Bias dan Etika NLP</h3>
          <p>
            Sistem NLP bisa mewarisi dan memperkuat bias yang ada di data pelatihannya.
            Bolukbasi, Chang, Zou, Saligrama, dan Kalai <a href="#ref-7">[7]</a>{' '}
            menunjukkan bahwa word embeddings yang dilatih dari teks internet
            merepresentasikan stereotip gender.
          </p>
          <p>
            Contohnya, model yang mereka teliti mengasosiasikan kata "programmer"
            lebih dekat dengan "laki-laki" dan kata "perawat" lebih dekat dengan
            "perempuan". Padahal kedua profesi itu tidak terikat pada satu gender.
          </p>
          <p>
            Blodgett, Barocas, Daumé III, dan Wallach <a href="#ref-8">[8]</a>{' '}
            melakukan survei lebih dalam tentang bias di NLP. Mereka menemukan bias
            bisa muncul di berbagai tahap:
          </p>
          <ul>
            <li>
              <strong>Bias pada data</strong> — Data pelatihan tidak merepresentasikan
              seluruh populasi secara seimbang. Kelompok tertentu kurang terwakili.
            </li>
            <li>
              <strong>Bias pada anotasi</strong> — Anotator yang melabeli data punya
              perspektif dan prasangka tertentu yang bisa mempengaruhi hasil anotasinya.
            </li>
            <li>
              <strong>Bias pada model</strong> — Arsitektur dan proses training model
              bisa memperkuat pola-pola diskriminatif yang sudah ada di data.
            </li>
          </ul>
          <p>
            Contoh kasus yang sering dikutip: sistem terjemahan yang otomatis
            menerjemahkan "the doctor" jadi "dia laki-laki" dan "the nurse" jadi
            "dia perempuan" saat diterjemahkan ke bahasa dengan gender-specific pronouns.
          </p>
          <p>
            Untuk menghadapi masalah ini, Bender dan Friedman <a href="#ref-9">[9]</a>{' '}
            mengajukan konsep Data Statements—dokumentasi komprehensif yang merekam
            karakteristik data pelatihan, termasuk demografi penutur, konteks
            pengumpulan, dan potensi bias. Langkah-langkah mitigasi bias dan
            transparansi model perlu jadi bagian penting dalam pengembangan sistem NLP.
          </p>
        </section>

        {/* ============================================================
            DAFTAR PUSTAKA
        ============================================================ */}
        <section className="references" id="daftar-pustaka">
          <h2>Daftar Pustaka</h2>
          <ol>
            <li id="ref-1">
              Jurafsky, D., &amp; Martin, J. H. (2023). <em>Speech and Language
              Processing</em> (3rd ed. draft). Stanford University.{' '}
              <a href="https://web.stanford.edu/~jurafsky/slp3/" target="_blank" rel="noopener noreferrer">
                https://web.stanford.edu/~jurafsky/slp3/
              </a>
            </li>
            <li id="ref-2">
              Eisenstein, J. (2019). <em>Introduction to Natural Language Processing</em>.
              MIT Press.{' '}
              <a href="https://github.com/jacobeisenstein/gt-nlp-class/blob/master/notes/eisenstein-nlp-notes.pdf" target="_blank" rel="noopener noreferrer">
                https://github.com/jacobeisenstein/gt-nlp-class
              </a>
            </li>
            <li id="ref-3">
              Goldberg, Y. (2017). <em>Neural Network Methods for Natural Language
              Processing</em>. Morgan &amp; Claypool Publishers.{' '}
              <a href="https://doi.org/10.2200/S00762ED1V01Y201703HLT037" target="_blank" rel="noopener noreferrer">
                https://doi.org/10.2200/S00762ED1V01Y201703HLT037
              </a>
            </li>
            <li id="ref-4">
              Bird, S., Klein, E., &amp; Loper, E. (2009). <em>Natural Language
              Processing with Python</em>. O'Reilly Media.{' '}
              <a href="https://www.nltk.org/book/" target="_blank" rel="noopener noreferrer">
                https://www.nltk.org/book/
              </a>
            </li>
            <li id="ref-5">
              Manning, C. D., &amp; Schütze, H. (1999). <em>Foundations of Statistical
              Natural Language Processing</em>. MIT Press.{' '}
              <a href="https://nlp.stanford.edu/fsnlp/" target="_blank" rel="noopener noreferrer">
                https://nlp.stanford.edu/fsnlp/
              </a>
            </li>
            <li id="ref-6">
              Joshi, P., Santy, S., Budhiraja, A., Bali, K., &amp; Choudhury, M. (2020).
              The State and Fate of Linguistic Diversity and Inclusion in the NLP World.
              <em> Proceedings of the 58th Annual Meeting of the Association for
              Computational Linguistics</em>, 6282–6293.{' '}
              <a href="https://aclanthology.org/2020.acl-main.560/" target="_blank" rel="noopener noreferrer">
                https://aclanthology.org/2020.acl-main.560/
              </a>
            </li>
            <li id="ref-7">
              Bolukbasi, T., Chang, K.-W., Zou, J. Y., Saligrama, V., &amp; Kalai, A. T.
              (2016). Man is to Computer Programmer as Woman is to Homemaker? Debiasing
              Word Embeddings. <em>Advances in Neural Information Processing Systems</em>, 29.{' '}
              <a href="https://arxiv.org/abs/1607.06520" target="_blank" rel="noopener noreferrer">
                https://arxiv.org/abs/1607.06520
              </a>
            </li>
            <li id="ref-8">
              Blodgett, S. L., Barocas, S., Daumé III, H., &amp; Wallach, H. (2020).
              Language (Technology) is Power: A Critical Survey of "Bias" in NLP.
              <em> Proceedings of the 58th Annual Meeting of the Association for
              Computational Linguistics</em>, 5454–5476.{' '}
              <a href="https://aclanthology.org/2020.acl-main.485/" target="_blank" rel="noopener noreferrer">
                https://aclanthology.org/2020.acl-main.485/
              </a>
            </li>
            <li id="ref-9">
              Bender, E. M., &amp; Friedman, B. (2018). Data Statements for Natural
              Language Processing: Toward Mitigating System Bias and Enabling Better
              Science. <em>Transactions of the Association for Computational
              Linguistics</em>, 6, 587–604.{' '}
              <a href="https://aclanthology.org/Q18-1041/" target="_blank" rel="noopener noreferrer">
                https://aclanthology.org/Q18-1041/
              </a>
            </li>
          </ol>
        </section>

      </article>
    </div>
  )
}

export default Tugas1
