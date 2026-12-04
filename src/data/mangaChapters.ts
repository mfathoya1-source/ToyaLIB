import type { Book } from '../types/library';

export interface MangaPanel {
  narration?: string;
  speaker?: string;
  dialogue?: string;
  sfx?: string;
  mood: 'action' | 'dramatic' | 'calm' | 'climax';
  tone: 'dark' | 'light' | 'accent';
}

export interface MangaPage {
  pageNumber: number;
  layout: 'splash' | 'triple' | 'quad' | 'diagonal';
  panels: MangaPanel[];
}

export interface MangaChapter {
  number: number;
  title: string;
  jpSubtitle: string;
  pages: MangaPage[];
}

interface SeriesScriptPreset {
  match: string;
  chapters: {
    title: string;
    jpSubtitle: string;
    beats: {
      narration?: string;
      speaker: string;
      dialogue: string;
      sfx: string;
    }[];
  }[];
}

const SERIES_SCRIPTS: SeriesScriptPreset[] = [
  {
    match: 'naruto',
    chapters: [
      {
        title: 'Chapter 01: Kepulangan ke Konoha',
        jpSubtitle: '第一話・木ノ葉への帰還',
        beats: [
          {
            narration: 'Gerbang Konohagakure berdiri megah di bawah langit senja setelah dua setengah tahun latihan.',
            speaker: 'Naruto Uzumaki',
            dialogue: 'Akhirnya aku pulang! Kali ini aku tidak akan membiarkan siapa pun menyakiti teman-temanku!',
            sfx: 'ドン!!',
          },
          {
            speaker: 'Sakura Haruno',
            dialogue: 'Naruto? Kau benar-benar terlihat lebih tinggi dan lebih kuat dari sebelumnya.',
            sfx: 'サッ',
          },
          {
            speaker: 'Kakashi Hatake',
            dialogue: 'Jangan terlalu santai dulu. Uji lonceng kita akan membuktikan hasil latihanmu dengan Jiraiya.',
            sfx: 'シュッ',
          },
          {
            narration: 'Chakra angin mulai berpusar di telapak tangan Naruto membentuk pusaran biru pekat.',
            speaker: 'Naruto Uzumaki',
            dialogue: 'Rasengan!! Bersiaplah, Kakashi-sensei!',
            sfx: 'ゴゴゴゴ',
          },
          {
            narration: 'Sementara itu di perbatasan Sunagakure, bayangan jubah berawan merah mulai bergerak.',
            speaker: 'Gaara',
            dialogue: 'Sebagai Kazekage, aku akan melindungi desa ini dengan seluruh pasir yang kumiliki.',
            sfx: 'ザザザッ',
          },
        ],
      },
      {
        title: 'Chapter 02: Ujian Lonceng Baru',
        jpSubtitle: '第二話・新たな鈴取り合戦',
        beats: [
          {
            speaker: 'Kakashi Hatake',
            dialogue: 'Aturannya tetap sama: rebut dua lonceng ini sebelum fajar tiba, tanpa menahan diri.',
            sfx: 'チリン',
          },
          {
            speaker: 'Sakura Haruno',
            dialogue: 'Fokus, Naruto! Kita serang dari dua sisi dengan timing yang sudah kita latih!',
            sfx: 'ドガァン!',
          },
          {
            narration: 'Tanah lapangan latihan retak seketika oleh hantaman chakra terkonsentrasi.',
            speaker: 'Kakashi Hatake',
            dialogue: 'Hebat... kekuatan fisik Sakura dan taktik bayangan Naruto benar-benar berkembang.',
            sfx: 'バキィ!',
          },
          {
            speaker: 'Naruto Uzumaki',
            dialogue: 'Kakashi-sensei, aku tahu cara membuatmu lengah—spoiler buku Icha Icha terbaru!',
            sfx: 'ギクッ!',
          },
          {
            speaker: 'Naruto Uzumaki',
            dialogue: 'Dapat! Sekarang kita sudah siap menghadapi misi peringkat S!',
            sfx: 'パン!',
          },
        ],
      },
      {
        title: 'Chapter 03: Ancaman dari Pasir',
        jpSubtitle: '第三話・砂の脅威',
        beats: [
          {
            narration: 'Burung pembawa pesan tiba di menara Hokage membawa kabar darurat dari Sunagakure.',
            speaker: 'Tsunade',
            dialogue: 'Tim Kakashi segera berangkat! Kazekage telah diculik oleh dua anggota Akatsuki.',
            sfx: 'バサッ',
          },
          {
            speaker: 'Naruto Uzumaki',
            dialogue: 'Gaara... bertahanlah! Kami pasti akan menyusulmu secepat kilat!',
            sfx: 'ダッ!',
          },
          {
            speaker: 'Deidara',
            dialogue: 'Seni adalah ledakan sesaat, hm. Mari kita lihat seberapa cepat ninja Konoha bergerak.',
            sfx: 'ドカーン',
          },
          {
            speaker: 'Chiyo',
            dialogue: 'Anak muda dari Konoha, tekadmu mengingatkanku pada masa lalu desa kita.',
            sfx: 'スッ',
          },
          {
            speaker: 'Naruto Uzumaki',
            dialogue: 'Tidak ada sahabat yang boleh dibiarkan sendirian lagi. Itulah jalan ninjaku!',
            sfx: 'ゴォォ!!',
          },
        ],
      },
    ],
  },
  {
    match: 'jujutsu',
    chapters: [
      {
        title: 'Chapter 01: Ryomen Sukuna',
        jpSubtitle: '第一話・両面宿儺',
        beats: [
          {
            narration: 'Malam di Sekolah Menengah Sugisawa diselimuti kabut energi kutukan yang mencekam.',
            speaker: 'Megumi Fushiguro',
            dialogue: 'Segel pusaka terkutuk telah terbuka! Menjauhlah dari gedung sekolah sekarang juga!',
            sfx: 'ズズズ...',
          },
          {
            speaker: 'Yuji Itadori',
            dialogue: 'Aku tidak bisa membiarkan teman-temanku dimakan monster itu begitu saja!',
            sfx: 'ガッ!',
          },
          {
            narration: 'Dalam detik kritis, Yuji menelan jari pusaka tingkat khusus demi memperoleh kekuatan kutukan.',
            speaker: 'Ryomen Sukuna',
            dialogue: 'Cahaya bulan terasa nyata di tubuh baru ini... sungguh menarik!',
            sfx: 'ドクン!!',
          },
          {
            speaker: 'Satoru Gojo',
            dialogue: 'Wah, wah, kau benar-benar bisa menahan kendali Raja Kutukan di dalam tubuhmu?',
            sfx: 'フワッ',
          },
          {
            speaker: 'Yuji Itadori',
            dialogue: 'Jika hanya aku yang bisa menghentikan kutukan ini, aku akan memakan seluruh jarinya.',
            sfx: 'ギュッ',
          },
        ],
      },
      {
        title: 'Chapter 02: Sekolah Tinggi Jujutsu Tokyo',
        jpSubtitle: '第二話・呪術高専',
        beats: [
          {
            speaker: 'Satoru Gojo',
            dialogue: 'Selamat datang di SMA Jujutsu Tokyo. Di sini kau akan belajar mengendalikan energi kutukan.',
            sfx: 'パチッ',
          },
          {
            speaker: 'Nobara Kugisaki',
            dialogue: 'Jadi kau anak baru yang menelan benda aneh itu? Jangan sampai merepotkan tim!',
            sfx: 'カン!',
          },
          {
            speaker: 'Megumi Fushiguro',
            dialogue: 'Kita punya misi di bangunan terbengkalai Roppongi. Pastikan kalian tetap waspada.',
            sfx: 'ザッ',
          },
          {
            speaker: 'Yuji Itadori',
            dialogue: 'Serahkan pertarungan jarak dekat padaku! Black Flash siap menghantam!',
            sfx: 'バチィィン!!',
          },
          {
            speaker: 'Satoru Gojo',
            dialogue: 'Bagus. Kalian bertiga punya potensi melampaui penyihir tingkat khusus.',
            sfx: 'ニコッ',
          },
        ],
      },
      {
        title: 'Chapter 03: Wilayah Ekspansi',
        jpSubtitle: '第三話・領域展開',
        beats: [
          {
            narration: 'Ruang di sekitar berubah menjadi jurang kegelapan tanpa batas saat teknik kutukan aktif.',
            speaker: 'Satoru Gojo',
            dialogue: 'Perhatikan baik-baik, Yuji. Ini adalah puncak dari teknik jujutsu: Domain Expansion.',
            sfx: 'キィィン...',
          },
          {
            speaker: 'Yuji Itadori',
            dialogue: 'Energinya luar biasa... udara pun terasa berhenti bergerak!',
            sfx: 'ハッ',
          },
          {
            speaker: 'Satoru Gojo',
            dialogue: 'Muryokusho — Ruang Tanpa Batas. Segala informasi mengalir sekaligus hingga lawan membeku.',
            sfx: 'ゴォォォ!',
          },
          {
            speaker: 'Yuji Itadori',
            dialogue: 'Aku harus menguasai kontrol energi ini secepat mungkin sebelum malam Shibuya tiba!',
            sfx: 'ドッ',
          },
          {
            speaker: 'Megumi Fushiguro',
            dialogue: 'Ayo kembali berlatih. Kita tidak boleh kalah dari ancaman yang mendekat.',
            sfx: 'スタッ',
          },
        ],
      },
    ],
  },
  {
    match: 'spy',
    chapters: [
      {
        title: 'Chapter 01: Operasi Strix Dimulai',
        jpSubtitle: '第一話・オペレーション〈梟〉',
        beats: [
          {
            narration: 'Di kota Berlint yang tenang, agen intelijen terbaik Westalis menerima sandi rahasia baru.',
            speaker: 'Loid Forger',
            dialogue: 'Misi kali ini: membentuk keluarga dalam tujuh hari dan mendaftarkan anak ke Akademi Eden.',
            sfx: 'カチャ',
          },
          {
            speaker: 'Anya Forger',
            dialogue: 'Waku waku!! Paman ini mata-mata betulan! Anya suka petualangan rahasia!',
            sfx: 'キラキラ',
          },
          {
            speaker: 'Yor Briar',
            dialogue: 'Apakah saya... boleh berperan menjadi ibu untuk keluarga kecil Anda?',
            sfx: 'ドキッ',
          },
          {
            narration: 'Tanpa saling mengetahui rahasia masing-masing: seorang mata-mata, pembunuh bayaran, dan telepatis.',
            speaker: 'Anya Forger',
            dialogue: 'Papa mata-mata, Mama pembunuh bayaran... rahasia keluarga ini seru sekali!',
            sfx: 'ニヤリ',
          },
          {
            speaker: 'Loid Forger',
            dialogue: 'Demi perdamaian antara Westalis dan Ostania, keluarga Forger resmi berdiri!',
            sfx: 'パチパチ',
          },
        ],
      },
      {
        title: 'Chapter 02: Wawancara Akademi Eden',
        jpSubtitle: '第二話・イーデン校面接試験',
        beats: [
          {
            speaker: 'Loid Forger',
            dialogue: 'Ingat semua skenario elegan yang sudah kita latih. Setiap langkah kita diawasi.',
            sfx: 'スタスタ',
          },
          {
            speaker: 'Henry Henderson',
            dialogue: 'Sungguh... ELEGANT! Bagaimana keluarga ini bisa mengatasi insiden kandang ternak seketika?',
            sfx: 'バッ!!',
          },
          {
            speaker: 'Yor Forger',
            dialogue: 'Demi menyelamatkan Anya dan Loid-san, saya hanya sedikit menghentikan hewan itu!',
            sfx: 'ドスン!',
          },
          {
            speaker: 'Anya Forger',
            dialogue: 'Anya memberi nilai seratus untuk Papa dan Mama!',
            sfx: 'パン!',
          },
          {
            speaker: 'Loid Forger',
            dialogue: 'Tahap pertama berhasil. Sekarang mari pastikan Anya meraih Stella Star pertama.',
            sfx: 'ホッ',
          },
        ],
      },
      {
        title: 'Chapter 03: Anggota Keempat — Bond',
        jpSubtitle: '第三話・未来予知犬ボンド',
        beats: [
          {
            speaker: 'Bond',
            dialogue: 'Borf! (Dalam penglihatan masa depanku, keluarga ini menyelamatkanku!)',
            sfx: 'ワン!',
          },
          {
            speaker: 'Anya Forger',
            dialogue: 'Anjing putih besar ini bisa melihat masa depan! Anya membaca pikirannya!',
            sfx: 'ハッ!',
          },
          {
            speaker: 'Loid Forger',
            dialogue: 'Terlalu berbahaya membiarkan Anya sendirian, aku harus mengejar pengebom itu!',
            sfx: 'ダッ',
          },
          {
            speaker: 'Yor Forger',
            dialogue: 'Jangan sentuh putriku! Tendangan ini untuk siapa pun yang mengganggu keluargaku!',
            sfx: 'バキィ!!',
          },
          {
            speaker: 'Anya Forger',
            dialogue: 'Selamat datang di rumah, Bond! Sekarang kita berempat siap menghadapi misi apa pun.',
            sfx: 'フワフワ',
          },
        ],
      },
    ],
  },
  {
    match: 'chainsaw',
    chapters: [
      {
        title: 'Chapter 01: Anjing & Gergaji',
        jpSubtitle: '第一話・犬とチェンソー',
        beats: [
          {
            narration: 'Di sudut kota Tokyo yang suram, Denji dan Pochita berjuang bertahan hidup setiap hari.',
            speaker: 'Denji',
            dialogue: 'Suatu hari nanti, Pochita, kita bakal makan roti dengan selai setiap pagi.',
            sfx: 'ブロロロ',
          },
          {
            speaker: 'Pochita',
            dialogue: 'Guk! (Kau sudah berjanji, Denji—tunjukkan mimpimu padaku.)',
            sfx: 'キュウ',
          },
          {
            narration: 'Saat pengkhianatan terjadi di gudang tua, tali gergaji di dada Denji ditarik.',
            speaker: 'Denji',
            dialogue: 'Ayo kita potong semua iblis yang menghalangi jalan hidup kita!',
            sfx: 'ギィィィン!!',
          },
          {
            speaker: 'Makima',
            dialogue: 'Baumu unik sekali... bukan manusia sepenuhnya, bukan pula iblis biasa.',
            sfx: 'スッ',
          },
          {
            speaker: 'Denji',
            dialogue: 'Kalau aku bergabung di Divisi Khusus, aku dapat sarapan hangat setiap hari? Deal!',
            sfx: 'ニカッ',
          },
        ],
      },
      {
        title: 'Chapter 02: Divisi Khusus Keamanan Publik',
        jpSubtitle: '第二話・公安対魔特異4課',
        beats: [
          {
            speaker: 'Aki Hayakawa',
            dialogue: 'Jangan pernah bertindak ceroboh. Pemburu iblis yang tidak disiplin tidak bertahan lama.',
            sfx: 'カチッ',
          },
          {
            speaker: 'Power',
            dialogue: 'Tunduklah di hadapan Power si Fiend terkuat! Berikan pujian atas tandukku!',
            sfx: 'ドヤァ!',
          },
          {
            speaker: 'Denji',
            dialogue: 'Kenapa rekan satu timku malah lebih merepotkan daripada iblisnya?!',
            sfx: 'ガーン',
          },
          {
            speaker: 'Aki Hayakawa',
            dialogue: 'Kon. Lenyapkan iblis di lantai tiga sekarang.',
            sfx: 'ガブッ!!',
          },
          {
            speaker: 'Denji',
            dialogue: 'Sisanya biar gergajiku yang membereskan! Tidak ada waktu bersantai!',
            sfx: 'ブォォン!!',
          },
        ],
      },
      {
        title: 'Chapter 03: Gema di Tengah Hujan',
        jpSubtitle: '第三話・雨の中の咆哮',
        beats: [
          {
            narration: 'Hujan deras mengguyur atap gedung pencakar langit saat iblis kelelawar muncul.',
            speaker: 'Denji',
            dialogue: 'Impian sederhana sekali pun layak diperjuangkan mati-matian!',
            sfx: 'ザァァァ',
          },
          {
            speaker: 'Power',
            dialogue: 'Cepat selesaikan, Denji! Kucingku Meowy masih menunggu di sana!',
            sfx: 'ギャー!',
          },
          {
            speaker: 'Denji',
            dialogue: 'Mesin menyala penuh! Lihat tebasan ganda Chainsaw Man!',
            sfx: 'バリバリバリ!!',
          },
          {
            speaker: 'Aki Hayakawa',
            dialogue: 'Pertarungan selesai. Kalian berdua kembali ke markas untuk laporan.',
            sfx: 'フゥ',
          },
          {
            narration: 'Di antara puing beton dan langit biru di atas awan, kontrak baru pun dimulai.',
            speaker: 'Denji',
            dialogue: 'Besok aku mau coba menu sarapan paling mahal di kantin markas!',
            sfx: 'ニコッ',
          },
        ],
      },
    ],
  },
  {
    match: 'frieren',
    chapters: [
      {
        title: 'Chapter 01: Akhir Sebuah Perjalanan',
        jpSubtitle: '第一話・冒険の終わり',
        beats: [
          {
            narration: 'Sepuluh tahun petualangan bersama Himmel, Heiter, dan Eisen berakhir dengan kemenangan.',
            speaker: 'Himmel',
            dialogue: 'Hujan meteor Era akan muncul lagi lima puluh tahun mendatang. Mari menontonnya bersama lagi.',
            sfx: 'キラッ',
          },
          {
            speaker: 'Frieren',
            dialogue: 'Lima puluh tahun itu hanya sekejap bagi seorang elf. Aku pasti akan kembali.',
            sfx: 'サァ...',
          },
          {
            narration: 'Lima puluh tahun berlalu bagai embusan angin pagi di Kerajaan Tengah.',
            speaker: 'Frieren',
            dialogue: 'Kenapa aku tidak berusaha mengenal manusia lebih dalam saat masih ada waktu?',
            sfx: 'ポタッ',
          },
          {
            speaker: 'Fern',
            dialogue: 'Frieren-sama, apakah kita akan memulai perjalanan ke Ende untuk menemui jiwa para pahlawan?',
            sfx: 'スッ',
          },
          {
            speaker: 'Frieren',
            dialogue: 'Ya, Fern. Kali ini aku akan meluangkan waktu untuk mengingat setiap langkah perjalanan.',
            sfx: 'フワッ',
          },
        ],
      },
      {
        title: 'Chapter 02: Sihir Bunga Biru',
        jpSubtitle: '第二話・蒼月草の魔法',
        beats: [
          {
            speaker: 'Fern',
            dialogue: 'Kita sudah mencari bunga Bulan Biru selama enam bulan di lembah ini, Frieren-sama.',
            sfx: 'フゥ',
          },
          {
            speaker: 'Frieren',
            dialogue: 'Sabar. Sihir paling berharga sering kali bukan sihir bertarung, melainkan kenangan.',
            sfx: 'パラッ',
          },
          {
            speaker: 'Stark',
            dialogue: 'Hei! Apakah kalian butuh petarung garis depan? Tanganku masih gemetar, tapi aku ikut!',
            sfx: 'ガタガタ',
          },
          {
            speaker: 'Frieren',
            dialogue: 'Lihat ke bukit itu... padang bunga Bulan Biru bermekaran penuh di bawah sinar pagi.',
            sfx: 'シャララン',
          },
          {
            speaker: 'Himmel (Kenangan)',
            dialogue: 'Suatu hari nanti, aku ingin kau melihat indahnya bunga dari kampung halamanku.',
            sfx: 'キラキラ',
          },
        ],
      },
      {
        title: 'Chapter 03: Ujian Penyihir Kelas Satu',
        jpSubtitle: '第三話・一級魔法使い試験',
        beats: [
          {
            speaker: 'Fern',
            dialogue: 'Zoltraak! Kecepatan pelepasan mantra harus lebih cepat daripada kedipan mata lawan.',
            sfx: 'シュバッ!!',
          },
          {
            speaker: 'Frieren',
            dialogue: 'Sihir biasa yang dilatih terus-menerus cukup untuk mengalahkan penyihir zaman modern.',
            sfx: 'ドォン!',
          },
          {
            speaker: 'Stark',
            dialogue: 'Kalian berdua menakutkan sekali kalau sudah serius mengayunkan tongkat sihir!',
            sfx: 'ヒィッ',
          },
          {
            speaker: 'Serie',
            dialogue: 'Kau masih saja mengoleksi mantra-mantra sederhana, Frieren.',
            sfx: 'フン',
          },
          {
            speaker: 'Frieren',
            dialogue: 'Karena sihir sederhana itulah yang membawa tawa bagi rombongan pahlawan.',
            sfx: 'ホッ',
          },
        ],
      },
    ],
  },
  {
    match: 'kimetsu',
    chapters: [
      {
        title: 'Chapter 01: Pernapasan Air Pertama',
        jpSubtitle: '第一話・水の呼吸 壱ノ型',
        beats: [
          {
            narration: 'Salju musim dingin menyelimuti lereng Gunung Sagiri tempat Tanjiro berlatih pedang.',
            speaker: 'Sakonji Urokodaki',
            dialogue: 'Jika kau bisa membelah batu besar ini dengan katana, barulah kau layak ikut Seleksi Akhir.',
            sfx: 'ザクッ',
          },
          {
            speaker: 'Tanjiro Kamado',
            dialogue: 'Demi mengembalikan Nezuko menjadi manusia lagi, aku tidak boleh menyerah!',
            sfx: 'ゴォォ!',
          },
          {
            speaker: 'Sabito',
            dialogue: 'Jangan ragu! Tarik napas konsentrasi penuh dan rasakan aliran benang celah!',
            sfx: 'カキン!!',
          },
          {
            narration: 'Aliran air biru memancar mengikuti ayunan Nichirin hingga batu granit terbelah dua.',
            speaker: 'Tanjiro Kamado',
            dialogue: 'Pernapasan Air Bentuk Pertama — Minamo Giri!',
            sfx: 'ドシャァ!!',
          },
          {
            speaker: 'Nezuko Kamado',
            dialogue: 'Hmmph! (Kakak, ayo terus berjuang bersama.)',
            sfx: 'ギュッ',
          },
        ],
      },
      {
        title: 'Chapter 02: Seleksi Akhir Gunung Fujikasane',
        jpSubtitle: '第二話・最終選別',
        beats: [
          {
            speaker: 'Tanjiro Kamado',
            dialogue: 'Pohon wisteria mekar mengelilingi gunung ini. Di dalamnya, pertempuran tujuh malam dimulai.',
            sfx: 'サワサワ',
          },
          {
            speaker: 'Zenitsu Agatsuma',
            dialogue: 'Tunggu dulu! Aku pasti bakal mati malam ini! Tolong lindungi aku!!',
            sfx: 'ガタガタ!',
          },
          {
            speaker: 'Inosuke Hashibira',
            dialogue: 'Hahaha! Majulah semua! Raja gunung babi hutan sudah tiba!',
            sfx: 'ドカァン!',
          },
          {
            speaker: 'Tanjiro Kamado',
            dialogue: 'Tenangkan napasmu... fokus pada bau benang celah untuk mengakhiri derita iblis itu!',
            sfx: 'ザシュッ!!',
          },
          {
            speaker: 'Tanjiro Kamado',
            dialogue: 'Tujuh malam berlalu. Sekarang kami resmi menjadi bagian dari Korps Pembasmi Iblis.',
            sfx: 'キラッ',
          },
        ],
      },
      {
        title: 'Chapter 03: Tarian Dewa Api',
        jpSubtitle: '第三話・ヒノカミ神楽',
        beats: [
          {
            narration: 'Di tengah hutan Gunung Natagumo, bilah pedang patah hampir mengakhiri harapan.',
            speaker: 'Tanjiro Kamado',
            dialogue: 'Ingatan tarian ayah di malam salju... ubah pola napasku sekarang!',
            sfx: 'ボォォ!!',
          },
          {
            speaker: 'Tanjiro Kamado',
            dialogue: 'Hinokami Kagura — Enbu!!',
            sfx: 'ゴォォォ!!',
          },
          {
            speaker: 'Nezuko Kamado',
            dialogue: 'Seni Darah Iblis — Api Peledak Merah!!',
            sfx: 'バチバチ!',
          },
          {
            speaker: 'Giyu Tomioka',
            dialogue: 'Bentuk Kesebelas: Nagi. Semua serangan berhenti di permukaan air tenang.',
            sfx: 'シィィン...',
          },
          {
            speaker: 'Tanjiro Kamado',
            dialogue: 'Ikatan kami berdua tidak akan pernah bisa diputuskan oleh siapa pun!',
            sfx: 'ギュッ',
          },
        ],
      },
    ],
  },
  {
    match: 'one piece',
    chapters: [
      {
        title: 'Chapter 01: Romance Dawn',
        jpSubtitle: '第一話・ROMANCE DAWN',
        beats: [
          {
            narration: 'Di desa pelabuhan Foosha, sebuah topi jerami diwariskan bersama janji besar di lautan.',
            speaker: 'Shanks',
            dialogue: 'Kutitipkan topi ini padamu, Luffy. Suatu hari nanti, kembalikanlah padaku sebagai bajak laut hebat!',
            sfx: 'フワッ',
          },
          {
            speaker: 'Monkey D. Luffy',
            dialogue: 'Aku akan mengumpulkan kru yang lebih hebat darimu dan menjadi Raja Bajak Laut!',
            sfx: 'ドン!!',
          },
          {
            speaker: 'Roronoa Zoro',
            dialogue: 'Kalau kau menghalangi ambisiku menjadi pendekar pedang terhebat di dunia, kau harus tanggung jawab!',
            sfx: 'ジャキッ',
          },
          {
            speaker: 'Nami',
            dialogue: 'Navigasi lautan East Blue bukan main-main. Jadi, kerja sama kita mulai sekarang!',
            sfx: 'ニコッ',
          },
          {
            speaker: 'Monkey D. Luffy',
            dialogue: 'Gomu Gomu no Pistol!! Ayo berlayar menuju Grand Line!',
            sfx: 'バキィィン!!',
          },
        ],
      },
      {
        title: 'Chapter 02: Menuju Grand Line',
        jpSubtitle: '第二話・偉大なる航路へ',
        beats: [
          {
            speaker: 'Sanji',
            dialogue: 'Makanan hangat untuk seluruh kru siap! Selama aku di kapal, tak ada yang boleh kelaparan.',
            sfx: 'ジュワァ',
          },
          {
            speaker: 'Usopp',
            dialogue: 'Kapten Usopp dengan delapan ribu pengikut siap melindungi Going Merry!',
            sfx: 'ビシッ!',
          },
          {
            speaker: 'Monkey D. Luffy',
            dialogue: 'Taruh kaki kalian di atas tong kayu ini dan teriakkan impian masing-masing!',
            sfx: 'ドンドン!!',
          },
          {
            speaker: 'Nami',
            dialogue: 'Badai Reverse Mountain sudah di depan mata! Pegang kemudi erat-erat!',
            sfx: 'ザバァァン!',
          },
          {
            speaker: 'Roronoa Zoro',
            dialogue: 'Petualangan sesungguhnya baru dimulai dari puncak arus ini!',
            sfx: 'ニヤッ',
          },
        ],
      },
      {
        title: 'Chapter 03: Bendera Topi Jerami Berkibar',
        jpSubtitle: '第三話・麦わらの旗',
        beats: [
          {
            speaker: 'Tony Tony Chopper',
            dialogue: 'Meski aku dokter kecil, aku akan meracik obat untuk menyembuhkan segala penyakit di dunia!',
            sfx: 'キラキラ',
          },
          {
            speaker: 'Nico Robin',
            dialogue: 'Sejarah sejati Poneglyph hanya bisa ditemukan dengan berlayar bersama kalian.',
            sfx: 'フッ',
          },
          {
            speaker: 'Franky',
            dialogue: 'Kapal Thousand Sunny siap meluncur dengan Coup de Burst! SUUUPER!!',
            sfx: 'ドゴォォン!',
          },
          {
            speaker: 'Brook',
            dialogue: 'Yohohoho! Binks’ Sake akan mengiringi pelayaran kita hingga ujung dunia!',
            sfx: 'ジャカジャン♪',
          },
          {
            speaker: 'Monkey D. Luffy',
            dialogue: 'Ayo maju terus menuju pulau berikutnya! Petualangan tidak pernah berhenti!',
            sfx: 'ドン!!',
          },
        ],
      },
    ],
  },
  {
    match: 'ao haru',
    chapters: [
      {
        title: 'Chapter 01: Hujan di Halaman Sekolah',
        jpSubtitle: '第一話・雨の校庭',
        beats: [
          {
            narration: 'Tetesan hujan musim semi membasahi halaman SMP sebelum masa liburan panjang dimulai.',
            speaker: 'Futaba Yoshioka',
            dialogue: 'Kenapa waktu terasa berhenti setiap kali aku menoleh ke arah tangga gedung lama?',
            sfx: 'シトシト...',
          },
          {
            speaker: 'Ko Mabuchi',
            dialogue: 'Kau masih saja sering menunduk kalau sedang terburu-buru, Yoshioka.',
            sfx: 'ハッ',
          },
          {
            speaker: 'Futaba Yoshioka',
            dialogue: 'Ko?! Kau kembali ke kota ini? Suaramu... sedikit berubah, tapi matamu masih sama.',
            sfx: 'ドキドキ',
          },
          {
            speaker: 'Ko Mabuchi',
            dialogue: 'Masa SMP sudah lewat. Tidak ada hal yang perlu kita ulangi sama persis.',
            sfx: 'サッ',
          },
          {
            speaker: 'Futaba Yoshioka',
            dialogue: 'Mulai semester baru SMA ini, aku ingin jujur pada diriku sendiri tanpa pura-pura!',
            sfx: 'キリッ',
          },
        ],
      },
      {
        title: 'Chapter 02: Perjalanan Kamp Pelatihan',
        jpSubtitle: '第二話・リーダー研修会',
        beats: [
          {
            speaker: 'Yuri Makita',
            dialogue: 'Futaba-chan, senang sekali kita bisa satu kelompok di kamp pelatihan ini!',
            sfx: 'ニコッ',
          },
          {
            speaker: 'Aya Kominato',
            dialogue: 'Ayo cari sarapan bersama sebelum sesi diskusi pagi dimulai!',
            sfx: 'ダッ',
          },
          {
            speaker: 'Ko Mabuchi',
            dialogue: 'Kalau kau terus memaksakan diri menyenangkan orang lain, kau sendiri yang lelah.',
            sfx: 'ポン',
          },
          {
            speaker: 'Futaba Yoshioka',
            dialogue: 'Terima kasih sudah membantuku melihat apa yang benar-benar penting, Ko.',
            sfx: 'ポカッ',
          },
          {
            speaker: 'Shuko Murao',
            dialogue: 'Langit fajar di bukit ini indah sekali, ya. Sepertinya kalian berlima mulai akrab.',
            sfx: 'キラキラ',
          },
        ],
      },
      {
        title: 'Chapter 03: Langit Biru Musim Semi',
        jpSubtitle: '第三話・青い春の空',
        beats: [
          {
            speaker: 'Futaba Yoshioka',
            dialogue: 'Langit hari ini sangat cerah—persis seperti warna biru yang pernah kulihat dulu.',
            sfx: 'フワッ',
          },
          {
            speaker: 'Ko Mabuchi',
            dialogue: 'Hei, kalau masih sempat sebelum bel berbunyi, ayo mampir ke kuil sebentar.',
            sfx: 'スタッ',
          },
          {
            speaker: 'Futaba Yoshioka',
            dialogue: 'Tunggu aku! Jangan jalan terlalu cepat dong!',
            sfx: 'タタタッ',
          },
          {
            narration: 'Angin musim semi menerbangkan kelopak sakura melintasi jalan menanjak menuju gerbang sekolah.',
            speaker: 'Ko Mabuchi',
            dialogue: 'Kali ini aku tidak akan menghilang lagi tanpa pamit.',
            sfx: 'ニコッ',
          },
          {
            speaker: 'Futaba Yoshioka',
            dialogue: 'Ayo kita jalani masa muda kita yang baru, mulai hari ini!',
            sfx: 'キラキラ',
          },
        ],
      },
    ],
  },
];

const PANEL_LAYOUTS: MangaPage['layout'][] = ['splash', 'triple', 'quad', 'diagonal', 'triple'];

export function getMangaChaptersForBook(book: Book): MangaChapter[] {
  const titleLower = book.title.toLowerCase();
  const matched = SERIES_SCRIPTS.find((s) => titleLower.includes(s.match));

  if (matched) {
    return matched.chapters.map((ch, chIdx) => ({
      number: chIdx + 1,
      title: ch.title,
      jpSubtitle: ch.jpSubtitle,
      pages: ch.beats.map((beat, pageIdx) => ({
        pageNumber: pageIdx + 1,
        layout: PANEL_LAYOUTS[pageIdx % PANEL_LAYOUTS.length],
        panels: [
          {
            narration: beat.narration || `${book.title.split('—')[0].trim()} · Adegan ${pageIdx + 1}`,
            mood: pageIdx === 3 ? 'climax' : pageIdx % 2 === 0 ? 'dramatic' : 'calm',
            tone: 'dark',
          },
          {
            speaker: beat.speaker,
            dialogue: beat.dialogue,
            sfx: beat.sfx,
            mood: pageIdx === 3 ? 'action' : 'dramatic',
            tone: pageIdx === 4 ? 'accent' : 'light',
          },
          {
            narration:
              pageIdx < ch.beats.length - 1
                ? 'Bersambung ke halaman berikutnya →'
                : `Akhir ${ch.title} · Karya ${book.author}`,
            sfx: pageIdx === 4 ? 'つづく' : undefined,
            mood: 'calm',
            tone: 'light',
          },
        ],
      })),
    }));
  }

  // Fallback chapters for any newly added digital manga by Admin
  const cleanTitle = book.title.split('—')[0].trim();
  return [1, 2, 3].map((chNum) => ({
    number: chNum,
    title: `Chapter 0${chNum}: ${cleanTitle}`,
    jpSubtitle: `第${chNum}話・${book.category}`,
    pages: [1, 2, 3, 4].map((pgNum) => ({
      pageNumber: pgNum,
      layout: PANEL_LAYOUTS[(pgNum - 1) % PANEL_LAYOUTS.length],
      panels: [
        {
          narration: `${cleanTitle} — Chapter 0${chNum}, Halaman 0${pgNum}`,
          mood: 'dramatic',
          tone: 'dark',
        },
        {
          speaker: book.author,
          dialogue:
            pgNum === 1
              ? book.synopsis
              : `Bagian lanjutan kisah ${cleanTitle} dalam genre ${book.category}. Terus ikuti perjalanan tokoh utama menuju bab klimaks.`,
          sfx: pgNum === 3 ? 'ドン!!' : 'ゴゴゴ',
          mood: 'action',
          tone: 'light',
        },
        {
          narration:
            pgNum === 4
              ? `Akhir Chapter 0${chNum} · ToyaLibrary Digital Reader`
              : 'Geser atau klik Berikutnya untuk lanjut membaca',
          mood: 'calm',
          tone: 'accent',
        },
      ],
    })),
  }));
}
