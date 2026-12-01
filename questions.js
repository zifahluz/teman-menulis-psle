// Each topical exercise has a theme, a focus question and three independent plots.
const topics = [
['Mengaku Kesilapan','kejujuran','Mengapakah watak sukar mengaku? Apakah kesan pengakuannya?','Aku tertumpahkan air pada buku pinjaman. Apabila pustakawan menyangka buku itu rosak sejak awal, aku mengaku dan membantu mengeringkannya.|Danish terlupa membawa wang kelas dan menyalahkan adiknya. Apabila guru mahu menelefon rumah, dia membetulkan ceritanya dan menyerahkan wang itu keesokan hari.|Aina terpijak anak pokok kelas ketika bermain. Dia mengaku sebelum rakannya dipersalahkan, lalu mereka menanam semula anak pokok itu.'],
['Barang yang Ditemui','kejujuran','Di manakah barang itu ditemui? Bagaimanakah pemiliknya dikenal pasti?','Aku menemui dompet semasa beratur di kantin. Oleh sebab ramai murid mengaku dompet itu milik mereka, aku menyerahkannya kepada guru untuk mengenal pasti pemiliknya.|Mira ternampak gelang kecil di bawah bangku taman. Dia meminta bantuan ibunya dan menunggu di pos pengawal sehingga seorang wanita datang mencari gelangnya.|Di perpustakaan, Ravi menemui buku nota tanpa nama. Dia menyerahkannya kepada pustakawan dengan maklumat tempat dia menjumpainya, lalu seorang murid berjaya menemuinya semula.'],
['Amanah yang Saya Pikulkan','tanggungjawab','Apakah tugas watak? Bagaimanakah dia menyelesaikannya apabila timbul masalah?','Aku ditugaskan membawa kunci bilik sukan tetapi hampir tertinggal di bas. Aku meminta bantuan pemandu dan tiba sebelum latihan bermula.|Zara diberi tugas menyusun buku untuk jualan amal. Apabila label tertukar, dia menyemak senarai bersama rakannya dan membetulkan harga sebelum jualan dibuka.|Adam menjaga anak pokok jiran semasa jiran bercuti. Setelah tanaman layu kerana panas, dia bertanya kepada datuk cara menyiramnya dan memindahkannya ke tempat teduh.'],
['Salah Faham antara Sahabat','persahabatan','Apakah yang menyebabkan salah faham? Bagaimanakah mereka berbaik semula?','Aku menyangka Rafi sengaja memadam hasil kerja kumpulan. Setelah melihat fail yang dikongsi, aku mendapati dia menyimpan salinan baharu lalu memohon maaf.|Lina menyangka Nisa enggan duduk dengannya di kantin. Setelah bertanya, dia tahu Nisa perlu menemani murid baharu, lalu mereka makan bersama-sama.|Jun marah kerana Fahmi tidak hadir untuk latihan. Apabila mengetahui bas Fahmi rosak, Jun membantunya mengulang bahagian yang tertinggal.'],
['Hari Bersama Keluarga','kekeluargaan','Apakah yang mengganggu rancangan keluarga? Apakah yang menjadikan hari itu istimewa?','Hujan menggagalkan perkelahan kami. Pada mulanya aku merajuk, tetapi kami membentang tikar di ruang tamu dan nenek mengajar kami permainan lamanya.|Kami lambat menyediakan makan malam kerana dapur tidak boleh digunakan. Ayah membahagikan tugas dan kami menyediakan hidangan ringkas bersama-sama.|Apabila datuk terlalu letih untuk berjalan jauh di muzium, kami memilih satu galeri kegemarannya. Cerita datuk tentang barang lama menjadikan lawatan itu menyeronokkan.'],
['Bantuan yang Tidak Disangka','tolong-menolong','Mengapakah watak memerlukan bantuan? Siapakah yang membantunya?','Beg kertas aku koyak di pusat penjaja. Seorang penjaja meminjamkan bakul supaya aku dapat membawa makanan dengan selamat.|Model saya patah sebelum pameran. Murid dari kumpulan lain menunjukkan cara menyambung bahagian yang patah dengan penyepit kayu.|Aku panik kerana tertinggal cermin mata sebelum persembahan. Rakan sekelas berlatih dengan aku sambil membacakan bahagian yang sukar kulihat.'],
['Murid Baharu','keprihatinan','Apakah yang dialami oleh murid baharu? Bagaimanakah watak menunjukkan keprihatinan?','Murid baharu tersalah masuk kelas selepas rehat. Aku menemaninya mencari kelasnya dan melukis peta ringkas untuknya.|Rina nampak murid baharu makan seorang diri. Dia mengajak murid itu duduk bersama dan bertanya tentang permainan kegemarannya.|Murid baharu belum memahami arahan permainan. Farah memperlahankan permainan dan menunjukkan satu pusingan supaya dia dapat turut serta.'],
['Berani Bersuara','keberanian','Apakah yang membuat watak berasa takut? Mengapakah dia tetap bersuara?','Aku takut kawan-kawan marah apabila aku meminta mereka berhenti mengejek seorang murid. Aku bersuara dan meminta bantuan guru apabila ejekan berterusan.|Nadia nampak air tumpah berhampiran tangga. Walaupun malu memanggil orang ramai, dia memberi amaran dan mendapatkan pengawas untuk membantu.|Aku sedar giliran kumpulan kami tersalah catat. Aku bertanya dengan sopan kepada guru sebelum kumpulan lain terlepas giliran.'],
['Satu Tindakan yang Selamat','keselamatan','Apakah bahayanya? Apakah pilihan yang selamat?','Bola melantun ke jalan. Aku menahan rakanku daripada mengejarnya dan meminta penjaga sekolah membantu apabila keadaan selamat.|Rina melihat buaian rosak ketika adiknya mahu naik. Dia melarang adiknya menggunakannya dan memaklumkan orang dewasa berdekatan.|Hujan mulai lebat semasa kami bermain di padang. Apabila terdengar guruh, kami beredar ke tempat berlindung dan menunggu guru.'],
['Usaha Kali Kedua','kegigihan','Mengapakah percubaan pertama gagal? Apakah yang watak ubah?','Kapal kertas aku tenggelam. Aku memeriksa lipatannya, memilih kertas yang lebih tebal dan mencuba di dalam besen cetek.|Aku tersangkut pada bahagian sukar semasa berlatih bermain seruling. Aku membahagikan lagu kepada bahagian kecil dan berlatih setiap hari.|Lukisan poster aku sukar dibaca dari jauh. Selepas mendengar komen rakan, aku membesarkan tulisan dan memudahkan reka letaknya.'],
['Menepati Masa','disiplin','Apakah kesan kelewatan? Apakah tabiat baharu yang membantu watak?','Aku hampir terlepas rombongan kerana mencari topi pada pagi itu. Sebelum rombongan seterusnya, aku menyediakan beg dan topi pada malam sebelumnya.|Jadual latihan kumpulan terganggu kerana aku sering lewat. Aku mencatat waktu dan memasang penggera supaya rakan-rakan tidak perlu menunggu lagi.|Aku bermain terlalu lama hingga terlupa waktu menjemput adik di kelas muzik. Selepas ditegur ayah, aku berhenti bermain lebih awal dan menyediakan masa perjalanan.'],
['Menunggu Giliran','kesabaran','Mengapakah watak tidak sabar? Apakah yang dilakukannya?','Barisan di kantin bergerak perlahan. Aku hampir memotong barisan tetapi sedar penjaja sedang menolong seorang murid, lalu aku menunggu sambil menyediakan wang.|Aku mahu segera mencuba basikal baharu sepupu. Selepas melihat dia masih belajar mengimbanginya, aku menunggu sambil memberi semangat.|Aku gelisah menunggu keputusan pertandingan. Rakanku mengajak aku mengemas meja pameran dan kami menyelesaikan tugas sebelum keputusan diumumkan.'],
['Saya Menyesal','keinsafan','Apakah akibat tindakan watak? Apakah yang menunjukkan watak berubah?','Aku mengejek tulisan rakanku sehingga dia enggan menyertai kumpulan. Aku memohon maaf dan menjemputnya menyemak poster bersama.|Aku membiarkan paip terbuka ketika mengejar kawan. Setelah melihat lantai basah, aku membantu membersihkannya dan selalu memeriksa paip selepas itu.|Aku sengaja menyimpan semua bahan seni yang baik untuk diri sendiri. Setelah melihat kumpulan lain kekurangan kertas, aku memulangkannya dan membantu membahagikan bahan.'],
['Pertandingan yang Mencabar','kegigihan','Apakah halangan sebelum atau semasa pertandingan? Bagaimanakah watak menanganinya?','Mikrofon tidak berfungsi semasa bercerita. Aku menarik nafas, meminta bantuan guru dan mengulang bahagian pembukaan apabila mikrofon diganti.|Kasut aku longgar sebelum larian. Aku mengikatnya semula, kemudian menumpukan perhatian pada rentak larian walaupun ketinggalan.|Binaan kumpulan kami tumbang sebelum dinilai. Kami menggunakan masa terakhir untuk menguatkan tapaknya dan berjaya menerangkan perubahan itu kepada hakim.'],
['Janji kepada Adik','tanggungjawab','Apakah janji itu? Apakah yang menyukarkan watak menepatinya?','Aku berjanji membantu adik belajar berbasikal tetapi rakan mengajak aku bermain. Aku menyusun masa supaya dapat mengajar adik dahulu.|Aku berjanji menonton persembahan adik. Apabila hujan melambatkan perjalanan, aku meminta ayah memilih laluan berbumbung dan sampai sebelum giliran adik.|Aku berjanji menyediakan kad bersama adik. Setelah gunting kami hilang, aku mencadangkan hiasan lipatan dan kami menyiapkan kad itu bersama.'],
['Rakan yang Tersisih','persahabatan','Mengapakah rakan itu menyendiri? Bagaimanakah watak mengajaknya turut serta?','Aku melihat Haris hanya menjadi penonton ketika kami bermain bola. Aku bertanya apa yang dia selesa lakukan dan mengajaknya memulakan permainan dengan hantaran mudah.|Nisa tidak menyertai perbincangan kumpulan kerana suaranya sukar didengar. Aku memberi setiap orang giliran bercakap dan kami menggunakan cadangannya.|Maya duduk jauh semasa kami membuat poster kerana tangannya sakit. Kami memintanya memilih warna dan membacakan slogan sementara kami melukis.'],
['Hadiah untuk Nenek','kekeluargaan','Mengapakah hadiah itu bermakna? Apakah masalah semasa menyiapkannya?','Bingkai gambar untuk nenek retak. Aku menukar rancangan dan menghias kad dengan gambar lama yang nenek gemari.|Kek untuk nenek tidak menjadi. Abang mencadangkan kami menyediakan buah potong dan makan bersama nenek sambil mendengar ceritanya.|Aku tidak cukup wang untuk membeli hadiah. Aku mengumpulkan ucapan keluarga dalam sebuah buku kecil dan membacanya untuk nenek.'],
['Menolong Jiran','tolong-menolong','Apakah masalah jiran? Apakah bantuan yang sesuai?','Beg barangan jiran koyak di lobi. Aku meminta izin untuk mengutip buah-buahnya dan membawa beg ganti dari rumah.|Jiran sukar membaca butang lif selepas lampunya padam. Aku menunjukkan butang yang dimintanya dan memberitahu pengurusan bangunan.|Pasangan warga emas tidak dapat memindahkan pasu sebelum kerja pembersihan. Aku meminta ayah membantu mengalihkan pasu besar sementara aku memindahkan pasu kecil.'],
['Seorang Murid yang Cedera','keprihatinan','Bagaimanakah kecederaan itu berlaku? Apakah bantuan yang selamat?','Amir tergelincir di koridor. Aku meminta rakannya memberi ruang dan memanggil guru bertugas.|Lutut Mei terluka semasa latihan. Aku menemaninya di tepi gelanggang sementara kapten meminta bantuan jurulatih.|Haris sakit pergelangan tangan selepas jatuh. Aku mengambil begnya dan memberitahu guru supaya dia dapat diperiksa.'],
['Pengalaman Pertama di Pentas','keberanian','Apakah yang merisaukan watak? Bagaimanakah dia meneruskan persembahan?','Aku lupa baris pertama ketika melihat ramai penonton. Aku melihat kad panduan dan mula semula dengan perlahan.|Rakan sepasukan sakit pada hari persembahan. Aku mengambil bahagian pembukaannya selepas kami berlatih ringkas di belakang pentas.|Suara aku terlalu perlahan ketika berucap. Guru memberi isyarat supaya aku mendekati mikrofon dan aku berjaya menyampaikan bahagian seterusnya.'],
['Kecuaian di Tempat Awam','keselamatan','Apakah kecuaian itu? Apakah yang dilakukan untuk mengelakkan kemalangan?','Aku meletakkan skuter di tengah laluan taman. Selepas seorang pelari hampir tersadung, aku mengalihkannya dan memastikan laluan lapang.|Rakan membawa minuman terbuka sehingga air tertumpah di pusat beli-belah. Aku menunggu di sisi kawasan licin sambil dia memberitahu pekerja.|Aku leka melihat telefon lalu hampir melanggar seorang kanak-kanak di eskalator. Selepas turun, aku menyimpan telefon dan memegang susur tangan pada perjalanan seterusnya.'],
['Tugas Kumpulan yang Sukar','tanggungjawab','Apakah masalah kumpulan? Bagaimanakah setiap orang menyumbang?','Rakaman kumpulan tidak jelas kerana kelas bising. Kami membahagikan bahagian dan merakam semula di bilik yang lebih sunyi dengan izin guru.|Kami hampir kehabisan bahan untuk membina model. Seorang rakan mencadangkan kotak terpakai dan kami mengubah reka bentuk bersama.|Dua orang ahli tidak bersetuju tentang susunan poster. Kami mencuba kedua-dua susunan dan memilih yang lebih mudah dibaca dari jauh.'],
['Memberi Peluang Kedua','keinsafan','Apakah yang berlaku pada kali pertama? Apakah yang membuat watak memberikan peluang lagi?','Rakanku pernah terlupa memulangkan pensel. Apabila dia mengaku dan memulangkannya, aku meminjamkan pensel lain dengan mengingatkannya tentang waktu pulang.|Aku tidak mahu bermain dengan adik selepas dia merosakkan susunan kad. Dia meminta maaf dan kami memilih tempat yang lebih luas untuk bermain.|Rakan sepasukan terlalu gementar lalu menjatuhkan baton. Aku mengajaknya mencuba semula dengan latihan hantaran yang lebih perlahan.'],
['Menjaga Kebersihan Bersama','disiplin','Apakah yang mengotorkan tempat itu? Bagaimanakah watak membina tabiat yang lebih baik?','Kami meninggalkan meja seni bersepah. Apabila kelas seterusnya tidak dapat menggunakannya, kami membersihkan meja dan menyediakan bekas untuk sisa kertas.|Aku lupa mengangkat dulang selepas makan. Selepas tersedar pekerja menghadapi banyak kerja, aku membersihkan tempat duduk dan mengingatkan diri untuk memulangkan dulang.|Angin meniup pembungkus makanan kami di taman. Kami mengutipnya dan menggunakan bekas bertutup pada perkelahan seterusnya.'],
['Belajar Mengawal Perasaan','kesabaran','Apakah yang mencetuskan perasaan itu? Bagaimanakah watak menenangkan diri?','Aku geram apabila kalah permainan papan. Selepas berehat sebentar, aku meminta rakanku menerangkan strategi dan kami bermain semula.|Adik menumpahkan air pada lukisanku. Aku hampir menjerit, tetapi menarik nafas dan memintanya mengambil kain supaya kami dapat menyelamatkan lukisan itu.|Aku kecewa kerana giliranku untuk membaca terlepas. Aku menunggu guru selesai bercakap dan meminta giliran dengan sopan.'],
];
export const topik = topics.map(([title, keyword, guide, plots], index) => ({
  id: 'T' + String(index + 1).padStart(2,'0'), type: 'topik', title, keyword, guide, plots: plots.split('|')
}));

const topicArt = {
  "T18": {
    "thumb": "assets/T18/thumb.webp",
    "plotArt": [
      "assets/T18/2.webp",
      "assets/T18/3.webp",
      "assets/T18/4.webp"
    ]
  },
  "T03": {
    "thumb": "assets/T03/thumb.webp",
    "plotArt": [
      "assets/T03/2.webp",
      "assets/T03/3.webp",
      "assets/T03/4.webp"
    ]
  },
  "T07": {
    "thumb": "assets/T07/thumb.webp",
    "plotArt": [
      "assets/T07/2.webp",
      "assets/T07/3.webp",
      "assets/T07/4.webp"
    ]
  },
  "T25": {
    "thumb": "assets/T25/thumb.webp",
    "plotArt": [
      "assets/T25/2.webp",
      "assets/T25/3.webp",
      "assets/T25/4.webp"
    ]
  },
  "T11": {
    "thumb": "assets/T11/thumb.webp",
    "plotArt": [
      "assets/T11/2.webp",
      "assets/T11/3.webp",
      "assets/T11/4.webp"
    ]
  },
  "T21": {
    "thumb": "assets/T21/thumb.webp",
    "plotArt": [
      "assets/T21/2.webp",
      "assets/T21/3.webp",
      "assets/T21/4.webp"
    ]
  },
  "T19": {
    "thumb": "assets/T19/thumb.webp",
    "plotArt": [
      "assets/T19/2.webp",
      "assets/T19/3.webp",
      "assets/T19/4.webp"
    ]
  },
  "T13": {
    "thumb": "assets/T13/thumb.webp",
    "plotArt": [
      "assets/T13/2.webp",
      "assets/T13/3.webp",
      "assets/T13/4.webp"
    ]
  },
  "T08": {
    "thumb": "assets/T08/thumb.webp",
    "plotArt": [
      "assets/T08/2.webp",
      "assets/T08/3.webp",
      "assets/T08/4.webp"
    ]
  },
  "T23": {
    "thumb": "assets/T23/thumb.webp",
    "plotArt": [
      "assets/T23/2.webp",
      "assets/T23/3.webp",
      "assets/T23/4.webp"
    ]
  },
  "T06": {
    "thumb": "assets/T06/thumb.webp",
    "plotArt": [
      "assets/T06/2.webp",
      "assets/T06/3.webp",
      "assets/T06/4.webp"
    ]
  },
  "T22": {
    "thumb": "assets/T22/thumb.webp",
    "plotArt": [
      "assets/T22/2.webp",
      "assets/T22/3.webp",
      "assets/T22/4.webp"
    ]
  },
  "T05": {
    "thumb": "assets/T05/thumb.webp",
    "plotArt": [
      "assets/T05/2.webp",
      "assets/T05/3.webp",
      "assets/T05/4.webp"
    ]
  },
  "T24": {
    "thumb": "assets/T24/thumb.webp",
    "plotArt": [
      "assets/T24/2.webp",
      "assets/T24/3.webp",
      "assets/T24/4.webp"
    ]
  },
  "T17": {
    "thumb": "assets/T17/thumb.webp",
    "plotArt": [
      "assets/T17/2.webp",
      "assets/T17/3.webp",
      "assets/T17/4.webp"
    ]
  },
  "T15": {
    "thumb": "assets/T15/thumb.webp",
    "plotArt": [
      "assets/T15/2.webp",
      "assets/T15/3.webp",
      "assets/T15/4.webp"
    ]
  },
  "T10": {
    "thumb": "assets/T10/thumb.webp",
    "plotArt": [
      "assets/T10/2.webp",
      "assets/T10/3.webp",
      "assets/T10/4.webp"
    ]
  },
  "T04": {
    "thumb": "assets/T04/thumb.webp",
    "plotArt": [
      "assets/T04/2.webp",
      "assets/T04/3.webp",
      "assets/T04/4.webp"
    ]
  },
  "T14": {
    "thumb": "assets/T14/thumb.webp",
    "plotArt": [
      "assets/T14/2.webp",
      "assets/T14/3.webp",
      "assets/T14/4.webp"
    ]
  },
  "T20": {
    "thumb": "assets/T20/thumb.webp",
    "plotArt": [
      "assets/T20/2.webp",
      "assets/T20/3.webp",
      "assets/T20/4.webp"
    ]
  },
  "T09": {
    "thumb": "assets/T09/thumb.webp",
    "plotArt": [
      "assets/T09/2.webp",
      "assets/T09/3.webp",
      "assets/T09/4.webp"
    ]
  },
  "T02": {
    "thumb": "assets/T02/thumb.webp",
    "plotArt": [
      "assets/T02/2.webp",
      "assets/T02/3.webp",
      "assets/T02/4.webp"
    ]
  },
  "T01": {
    "thumb": "assets/T01/thumb.webp",
    "plotArt": [
      "assets/T01/2.webp",
      "assets/T01/3.webp",
      "assets/T01/4.webp"
    ]
  },
  "T16": {
    "thumb": "assets/T16/thumb.webp",
    "plotArt": [
      "assets/T16/2.webp",
      "assets/T16/3.webp",
      "assets/T16/4.webp"
    ]
  },
  "T12": {
    "thumb": "assets/T12/thumb.webp",
    "plotArt": [
      "assets/T12/2.webp",
      "assets/T12/3.webp",
      "assets/T12/4.webp"
    ]
  }
};
for (const item of topik) Object.assign(item,topicArt[item.id]);

// Five illustrated panels and one open frame.
export const gambar = [
  {
    "id": "G01",
    "type": "gambar",
    "title": "Buku yang Terkena Hujan",
    "cues": [
      "membaca",
      "jendela",
      "tempias",
      "rak buku",
      "basah",
      "pustakawan",
      "kain kering",
      "lega"
    ],
    "endings": [
      "Mereka mengeringkan buku bersama-sama.",
      "Pustakawan mengalihkan buku dari rak berdekatan jendela.",
      "Murid itu memeriksa buku lain yang terkena tempias."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2,
        3
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G01/1.webp",
      "assets/G01/2.webp",
      "assets/G01/3.webp",
      "assets/G01/4.webp",
      "assets/G01/5.webp"
    ],
    "thumb": "assets/G01/thumb.webp",
    "alt": [
      "Seorang murid membaca di tepi jendela.",
      "Tempias hujan mengenai rak buku.",
      "Murid itu melihat buku yang basah.",
      "Dia mengangkat buku dari rak.",
      "Dia menunjukkan buku itu kepada pustakawan."
    ]
  },
  {
    "id": "G02",
    "type": "gambar",
    "title": "Oren Berteraburan",
    "cues": [
      "jiran",
      "laluan",
      "koyak",
      "bergolek",
      "cemas",
      "mengutip",
      "menolong",
      "menyerahkan"
    ],
    "endings": [
      "Dia menawarkan beg gantinya.",
      "Mereka membawa buah oren ke rumah jiran bersama-sama.",
      "Jiran memegang beg dari bawah sementara murid memasukkan buah oren."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G02/1.webp",
      "assets/G02/2.webp",
      "assets/G02/3.webp",
      "assets/G02/4.webp",
      "assets/G02/5.webp"
    ],
    "thumb": "assets/G02/thumb.webp",
    "alt": [
      "Seorang murid berjalan di belakang jirannya.",
      "Beg jirannya terkoyak.",
      "Buah oren bergolek di laluan.",
      "Murid itu mengutip buah oren.",
      "Dia membawa buah oren kepada jirannya."
    ]
  },
  {
    "id": "G03",
    "type": "gambar",
    "title": "Jambatan Mini yang Patah",
    "cues": [
      "model",
      "pameran",
      "pintu",
      "terlanggar",
      "patah",
      "terkejut",
      "batang kayu",
      "membaiki"
    ],
    "endings": [
      "Mereka membaiki model sebelum pameran bermula.",
      "Mereka meminta izin untuk membentangkan model pada giliran terakhir.",
      "Mereka mempamerkan model dan menerangkan bahagian yang dibaiki."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G03/1.webp",
      "assets/G03/2.webp",
      "assets/G03/3.webp",
      "assets/G03/4.webp",
      "assets/G03/5.webp"
    ],
    "thumb": "assets/G03/thumb.webp",
    "alt": [
      "Dua murid membawa model jambatan.",
      "Model terlanggar pintu.",
      "Murid-murid memeriksa bahagian yang patah.",
      "Mereka mengambil bahan untuk membaikinya.",
      "Mereka cuba membaiki jambatan dengan batang kayu."
    ]
  },
  {
    "id": "G04",
    "type": "gambar",
    "title": "Air Tumpah di Kantin",
    "cues": [
      "kantin",
      "gelas",
      "tertumpah",
      "lopak",
      "licin",
      "menghalang",
      "guru",
      "kon"
    ],
    "endings": [
      "Mereka mengeringkan lantai bersama-sama.",
      "Guru menunjukkan laluan lain kepada murid-murid.",
      "Murid yang menumpahkan air membantu mengelap lantai."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G04/1.webp",
      "assets/G04/2.webp",
      "assets/G04/3.webp",
      "assets/G04/4.webp",
      "assets/G04/5.webp"
    ],
    "thumb": "assets/G04/thumb.webp",
    "alt": [
      "Dua murid berjalan dari gerai minuman.",
      "Air dari gelas tertumpah.",
      "Murid lain menghampiri kawasan yang licin.",
      "Seorang murid memberi isyarat supaya mereka berhenti.",
      "Seorang dewasa datang dengan kon."
    ]
  },
  {
    "id": "G05",
    "type": "gambar",
    "title": "Adik Terpisah",
    "cues": [
      "pasar raya",
      "buah-buahan",
      "troli",
      "terpisah",
      "risau",
      "juruwang",
      "menunjukkan",
      "berjumpa"
    ],
    "endings": [
      "Mereka menemui adik lalu meneruskan pembelian bersama-sama.",
      "Adik meminta maaf kerana berhenti tanpa memberitahu ayah.",
      "Ayah mengajak adik membantu menolak troli."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G05/1.webp",
      "assets/G05/2.webp",
      "assets/G05/3.webp",
      "assets/G05/4.webp",
      "assets/G05/5.webp"
    ],
    "thumb": "assets/G05/thumb.webp",
    "alt": [
      "Ayah dan dua orang anaknya membeli-belah.",
      "Adik berhenti di bahagian buah-buahan.",
      "Kakak tersedar adiknya tiada di sisi troli.",
      "Kakak dan ayah meminta bantuan juruwang.",
      "Juruwang menunjukkan arah adik."
    ]
  },
  {
    "id": "G06",
    "type": "gambar",
    "title": "Kasut Tertukar",
    "cues": [
      "dewan",
      "rak kasut",
      "menyusun",
      "serupa",
      "longgar",
      "tapak kasut",
      "tanda",
      "menukar"
    ],
    "endings": [
      "Mereka memulangkan kasut dan kembali ke kelas.",
      "Mereka menanda kasut masing-masing.",
      "Mereka meletakkan kasut di rak berasingan pada lawatan seterusnya."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2,
        3
      ],
      [
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G06/1.webp",
      "assets/G06/2.webp",
      "assets/G06/3.webp",
      "assets/G06/4.webp",
      "assets/G06/5.webp"
    ],
    "thumb": "assets/G06/thumb.webp",
    "alt": [
      "Dua murid meletakkan kasut di tepi dewan.",
      "Mereka memakai kasut selepas keluar dari dewan.",
      "Seorang murid mendapati kasutnya longgar.",
      "Mereka membandingkan tanda pada tapak kasut.",
      "Mereka mencapai kasut masing-masing."
    ]
  },
  {
    "id": "G07",
    "type": "gambar",
    "title": "Payung yang Dikongsi",
    "cues": [
      "beredar",
      "hujan lebat",
      "perhentian bas",
      "berteduh",
      "membuka payung",
      "berkongsi",
      "berjalan",
      "menaiki"
    ],
    "endings": [
      "Mereka sempat menaiki bas bersama-sama.",
      "Sambil menaiki bas, seorang murid menutup payung dan seorang lagi membantu membawa beg.",
      "Mereka terlepas bas lalu menunggu bas seterusnya di bawah tempat berteduh."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G07/1.webp",
      "assets/G07/2.webp",
      "assets/G07/3.webp",
      "assets/G07/4.webp",
      "assets/G07/5.webp"
    ],
    "thumb": "assets/G07/thumb.webp",
    "alt": [
      "Dua murid beredar dari sekolah.",
      "Hujan turun. Seorang murid tiada payung.",
      "Murid itu berdiri di tepi tempat berteduh.",
      "Rakannya menawarkan ruang di bawah payung.",
      "Mereka menuju ke arah bas."
    ]
  },
  {
    "id": "G08",
    "type": "gambar",
    "title": "Bola di Luar Pagar",
    "cues": [
      "padang",
      "menendang",
      "melantun",
      "pagar",
      "jalan raya",
      "berhenti",
      "pengawal",
      "selamat"
    ],
    "endings": [
      "Pengawal mendapatkan bola apabila keadaan selamat.",
      "Mereka menunggu di dalam pagar sambil pengawal mengurus keadaan.",
      "Mereka memilih bermain lebih jauh dari pagar selepas mendapat semula bola."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2,
        3
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G08/1.webp",
      "assets/G08/2.webp",
      "assets/G08/3.webp",
      "assets/G08/4.webp",
      "assets/G08/5.webp"
    ],
    "thumb": "assets/G08/thumb.webp",
    "alt": [
      "Dua murid bermain bola di padang.",
      "Bola melantun keluar dari pagar.",
      "Seorang murid menuju ke arah jalan.",
      "Rakannya menahannya di pintu pagar.",
      "Mereka melambai kepada pengawal."
    ]
  },
  {
    "id": "G09",
    "type": "gambar",
    "title": "Kad untuk Nenek",
    "cues": [
      "kad",
      "melukis",
      "tertumpah",
      "lembap",
      "lipatan",
      "menghias",
      "hadiah",
      "tersenyum"
    ],
    "endings": [
      "Mereka menyiapkan kad bersama nenek.",
      "Mereka menghadiahkan kad itu apabila gam sudah kering.",
      "Nenek melihat kad itu dan mencadangkan tempat untuk mempamerkannya."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G09/1.webp",
      "assets/G09/2.webp",
      "assets/G09/3.webp",
      "assets/G09/4.webp",
      "assets/G09/5.webp"
    ],
    "thumb": "assets/G09/thumb.webp",
    "alt": [
      "Dua beradik membuat kad di meja.",
      "Air tertumpah di atas kad.",
      "Kakak mengangkat kad yang basah.",
      "Mereka melipat kertas baharu dan menyelamatkan hiasan.",
      "Nenek masuk ketika kad hampir siap."
    ]
  },
  {
    "id": "G10",
    "type": "gambar",
    "title": "Dulang yang Hampir Jatuh",
    "cues": [
      "dulang",
      "makanan",
      "bangku",
      "senget",
      "menahan",
      "meletakkan",
      "mengelap",
      "berterima kasih"
    ],
    "endings": [
      "Dia berterima kasih dan mereka makan bersama-sama.",
      "Mereka memberitahu guru bahawa bangku menghalang laluan.",
      "Dia mengangkat dulang dengan kedua-dua belah tangan semasa memulangkannya."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G10/1.webp",
      "assets/G10/2.webp",
      "assets/G10/3.webp",
      "assets/G10/4.webp",
      "assets/G10/5.webp"
    ],
    "thumb": "assets/G10/thumb.webp",
    "alt": [
      "Seorang murid membawa dulang di kantin.",
      "Dulang senget semasa dia mengelak bangku.",
      "Rakannya menahan bahagian tepi dulang.",
      "Mereka meletakkan dulang di atas meja.",
      "Mereka membersihkan tumpahan kecil."
    ]
  },
  {
    "id": "G11",
    "type": "gambar",
    "title": "Beg di Bangku",
    "cues": [
      "taman permainan",
      "gelongsor",
      "bangku",
      "beg galas",
      "tertinggal",
      "penjaga",
      "memulangkan",
      "lega"
    ],
    "endings": [
      "Penjaga menyemak isi beg dengan pemiliknya.",
      "Pemilik mengucapkan terima kasih lalu menyimpan beg di tempat yang selamat.",
      "Mereka membantu pemilik mencari keluarganya selepas beg dipulangkan."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G11/1.webp",
      "assets/G11/2.webp",
      "assets/G11/3.webp",
      "assets/G11/4.webp",
      "assets/G11/5.webp"
    ],
    "thumb": "assets/G11/thumb.webp",
    "alt": [
      "Dua orang kanak-kanak bermain di taman permainan.",
      "Seorang kanak-kanak meninggalkan beg di atas bangku.",
      "Seorang murid ternampak beg lalu meninjau sekeliling.",
      "Mereka menyerahkan beg kepada penjaga.",
      "Pemilik beg datang kembali dengan wajah risau."
    ]
  },
  {
    "id": "G12",
    "type": "gambar",
    "title": "Latihan Menjelang Persembahan",
    "cues": [
      "pentas",
      "tirai",
      "berlatih",
      "terlupa",
      "gugup",
      "kad panduan",
      "membantu",
      "yakin"
    ],
    "endings": [
      "Murid itu memulakan persembahan dengan melihat kad panduan.",
      "Rakannya memulakan persembahan sementara murid itu menenangkan diri.",
      "Mereka menggunakan isyarat yang dipersetujui semasa latihan."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3
      ],
      [
        4,
        5
      ]
    ],
    "panels": [
      "assets/G12/1.webp",
      "assets/G12/2.webp",
      "assets/G12/3.webp",
      "assets/G12/4.webp",
      "assets/G12/5.webp"
    ],
    "thumb": "assets/G12/thumb.webp",
    "alt": [
      "Dua murid berlatih di pentas.",
      "Seorang murid terlupa kata-katanya.",
      "Rakannya menunjukkan kad panduan.",
      "Mereka berlatih menyebut satu baris bersama-sama.",
      "Tirai mula terbuka."
    ]
  },
  {
    "id": "G13",
    "type": "gambar",
    "title": "Bungkusan yang Terbuka",
    "cues": [
      "pasar raya",
      "bungkusan",
      "beras",
      "koyak",
      "bertaburan",
      "memberitahu",
      "pekerja",
      "penyapu"
    ],
    "endings": [
      "Pekerja membersihkan lantai dan ibu mengalihkan troli.",
      "Mereka memilih bungkusan baharu selepas kawasan itu bersih.",
      "Murid itu menunjukkan bahagian lain yang terkena tumpahan."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G13/1.webp",
      "assets/G13/2.webp",
      "assets/G13/3.webp",
      "assets/G13/4.webp",
      "assets/G13/5.webp"
    ],
    "thumb": "assets/G13/thumb.webp",
    "alt": [
      "Ibu dan anaknya membeli-belah.",
      "Bungkusan beras terkoyak.",
      "Beras bertaburan ketika pelanggan lain menghampiri.",
      "Anak itu memberitahu pekerja.",
      "Pekerja datang membawa penyapu."
    ]
  },
  {
    "id": "G14",
    "type": "gambar",
    "title": "Pasu di Koridor",
    "cues": [
      "bola",
      "koridor",
      "melantun",
      "pasu",
      "pecah",
      "tanah",
      "guru",
      "menyapu"
    ],
    "endings": [
      "Mereka memindahkan tanaman ke dalam pasu lain.",
      "Mereka menjaga laluan sementara guru membersihkan serpihan.",
      "Mereka menyimpan bola dan memilih tempat bermain yang sesuai."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G14/1.webp",
      "assets/G14/2.webp",
      "assets/G14/3.webp",
      "assets/G14/4.webp",
      "assets/G14/5.webp"
    ],
    "thumb": "assets/G14/thumb.webp",
    "alt": [
      "Dua murid membawa bola di koridor.",
      "Bola melantun lalu terkena pasu.",
      "Mereka melihat pasu yang pecah.",
      "Seorang murid memanggil guru.",
      "Guru membawa penyapu dan menunjukkan pasu lain."
    ]
  },
  {
    "id": "G15",
    "type": "gambar",
    "title": "Binaan Pasir Runtuh",
    "cues": [
      "pantai",
      "pasir",
      "baldi",
      "ombak",
      "runtuh",
      "mengalihkan",
      "kering",
      "membina"
    ],
    "endings": [
      "Mereka membina istana yang lebih kecil dan kukuh.",
      "Mereka membahagikan tugas untuk menyiapkan binaan baharu.",
      "Mereka memilih bentuk lain yang sesuai dengan pasir kering."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G15/1.webp",
      "assets/G15/2.webp",
      "assets/G15/3.webp",
      "assets/G15/4.webp",
      "assets/G15/5.webp"
    ],
    "thumb": "assets/G15/thumb.webp",
    "alt": [
      "Dua kanak-kanak membina istana pasir.",
      "Ombak menghampiri binaan mereka.",
      "Binaan runtuh apabila terkena air.",
      "Mereka mengangkat baldi ke tempat yang lebih jauh.",
      "Mereka mula membina semula."
    ]
  },
  {
    "id": "G16",
    "type": "gambar",
    "title": "Anak Pokok Layu",
    "cues": [
      "balkoni",
      "pasu",
      "menyiram",
      "layu",
      "tanah",
      "teduh",
      "mengalihkan",
      "menjaga"
    ],
    "endings": [
      "Mereka memeriksa keadaan pokok setiap petang.",
      "Datuk menunjukkan cara memeriksa tanah sebelum menyiram.",
      "Murid itu mencatat perubahan pada daun selepas memindahkan pasu."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G16/1.webp",
      "assets/G16/2.webp",
      "assets/G16/3.webp",
      "assets/G16/4.webp",
      "assets/G16/5.webp"
    ],
    "thumb": "assets/G16/thumb.webp",
    "alt": [
      "Seorang murid menyiram anak pokok di balkoni.",
      "Dia melihat daun pokok yang layu.",
      "Dia memeriksa tanah di dalam pasu.",
      "Datuk menunjukkan bahagian balkoni yang teduh.",
      "Mereka memindahkan pasu."
    ]
  },
  {
    "id": "G17",
    "type": "gambar",
    "title": "Ketika Lampu Terpadam",
    "cues": [
      "kerja sekolah",
      "ruang tamu",
      "gelap",
      "terkejut",
      "laci",
      "lampu suluh",
      "menyuluh",
      "tenang"
    ],
    "endings": [
      "Mereka duduk bersama ibu sementara menunggu lampu menyala.",
      "Ibu membantu mereka memilih tempat yang selamat untuk menunggu.",
      "Apabila lampu menyala, mereka menyimpan lampu suluh di tempat yang mudah dicapai."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G17/1.webp",
      "assets/G17/2.webp",
      "assets/G17/3.webp",
      "assets/G17/4.webp",
      "assets/G17/5.webp"
    ],
    "thumb": "assets/G17/thumb.webp",
    "alt": [
      "Dua beradik membuat kerja sekolah di ruang tamu.",
      "Lampu tiba-tiba terpadam.",
      "Adik memegang lengan kakaknya.",
      "Kakak mengambil lampu suluh dari laci.",
      "Ibu datang ketika kakak menyalakan lampu suluh."
    ]
  },
  {
    "id": "G18",
    "type": "gambar",
    "title": "Kepulangan dari Perpustakaan",
    "cues": [
      "perpustakaan",
      "hujan",
      "payung",
      "helaian",
      "diterbangkan",
      "laluan berbumbung",
      "mengambil",
      "memulangkan"
    ],
    "endings": [
      "Mereka berjalan bersama ke perhentian bas.",
      "Kanak-kanak itu menyimpan helaian dan menunggu hujan reda.",
      "Murid itu membantu kanak-kanak itu menemui penjaganya."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G18/1.webp",
      "assets/G18/2.webp",
      "assets/G18/3.webp",
      "assets/G18/4.webp",
      "assets/G18/5.webp"
    ],
    "thumb": "assets/G18/thumb.webp",
    "alt": [
      "Seorang murid keluar dari perpustakaan.",
      "Seorang kanak-kanak melihat hujan dari tempat berteduh.",
      "Angin menerbangkan helaian dari bukunya.",
      "Murid itu mendapatkan helaian di laluan berbumbung.",
      "Dia menghulurkan helaian lalu membuka payung."
    ]
  },
  {
    "id": "G19",
    "type": "gambar",
    "title": "Bas yang Hampir Terlepas",
    "cues": [
      "perhentian bas",
      "datuk",
      "buku nota",
      "bangku",
      "tertinggal",
      "memberi isyarat",
      "mengambil",
      "sempat"
    ],
    "endings": [
      "Mereka sempat menaiki bas bersama-sama.",
      "Mereka menunggu bas berikutnya jika pintu sudah ditutup.",
      "Di dalam bas, murid itu menyimpan buku ke dalam beg agar tidak tertinggal lagi."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G19/1.webp",
      "assets/G19/2.webp",
      "assets/G19/3.webp",
      "assets/G19/4.webp",
      "assets/G19/5.webp"
    ],
    "thumb": "assets/G19/thumb.webp",
    "alt": [
      "Seorang murid dan datuknya tiba di perhentian bas.",
      "Murid itu ternampak buku notanya di bangku.",
      "Bas tiba ketika dia hendak mengambil buku itu.",
      "Datuk memberi isyarat kepada pemandu.",
      "Murid itu tiba di pintu bas sambil memegang buku."
    ]
  },
  {
    "id": "G20",
    "type": "gambar",
    "title": "Pertolongan di Taman",
    "cues": [
      "taman",
      "basikal",
      "topi keledar",
      "membrek",
      "terjatuh",
      "lutut",
      "memanggil",
      "membantu"
    ],
    "endings": [
      "Mereka berehat di bangku selepas memastikan keadaan selamat.",
      "Orang dewasa menghubungi penjaga murid itu.",
      "Rakannya menunggu sehingga bantuan tiba dan mengalihkan basikal dari laluan."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G20/1.webp",
      "assets/G20/2.webp",
      "assets/G20/3.webp",
      "assets/G20/4.webp",
      "assets/G20/5.webp"
    ],
    "thumb": "assets/G20/thumb.webp",
    "alt": [
      "Dua orang berbasikal di taman.",
      "Seorang kanak-kanak membrek lalu terjatuh di rumput.",
      "Rakannya turun dan melihat dia memegang lutut.",
      "Rakannya memanggil seorang dewasa.",
      "Orang dewasa itu datang untuk membantu."
    ]
  },
  {
    "id": "G21",
    "type": "gambar",
    "title": "Poster Kumpulan",
    "cues": [
      "poster",
      "melukis",
      "air",
      "tertumpah",
      "comot",
      "menggunting",
      "menampal",
      "menghias"
    ],
    "endings": [
      "Mereka menampal kertas dan melukis semula bahagian itu.",
      "Mereka menampal tajuk kecil pada ruang yang sudah dibaiki.",
      "Mereka menerangkan cara membaiki poster kepada guru."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G21/1.webp",
      "assets/G21/2.webp",
      "assets/G21/3.webp",
      "assets/G21/4.webp",
      "assets/G21/5.webp"
    ],
    "thumb": "assets/G21/thumb.webp",
    "alt": [
      "Dua murid menyiapkan poster.",
      "Air tertumpah pada bucu poster.",
      "Mereka memeriksa bahagian yang comot.",
      "Seorang murid menggunting kertas bersih.",
      "Mereka meletakkan kertas di atas bahagian yang comot."
    ]
  },
  {
    "id": "G22",
    "type": "gambar",
    "title": "Giliran yang Terlepas",
    "cues": [
      "membaca",
      "bulatan",
      "giliran",
      "mengangkat tangan",
      "kecewa",
      "membisikkan",
      "menunggu",
      "meneruskan"
    ],
    "endings": [
      "Guru memberikan giliran seterusnya kepada murid itu.",
      "Murid itu bertanya dengan sopan bila dia boleh membaca.",
      "Murid itu menunggu giliran sambil berlatih membaca perlahan-lahan."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G22/1.webp",
      "assets/G22/2.webp",
      "assets/G22/3.webp",
      "assets/G22/4.webp",
      "assets/G22/5.webp"
    ],
    "thumb": "assets/G22/thumb.webp",
    "alt": [
      "Murid-murid duduk dalam bulatan dengan buku mereka.",
      "Guru memilih pembaca berikutnya.",
      "Seorang murid menurunkan tangannya dengan kecewa.",
      "Rakan di sebelahnya membisikkan sesuatu.",
      "Murid itu mengangkat tangan selepas pembaca selesai."
    ]
  },
  {
    "id": "G23",
    "type": "gambar",
    "title": "Hari Sukan",
    "cues": [
      "balapan",
      "baton",
      "lumba lari",
      "menjatuhkan",
      "kecewa",
      "jurulatih",
      "menghulurkan",
      "berlatih"
    ],
    "endings": [
      "Mereka berjaya menyerahkan baton dengan lebih perlahan.",
      "Mereka berlatih beberapa kali sebelum meningkatkan kelajuan.",
      "Dalam perlumbaan sebenar, mereka menggunakan isyarat yang dilatih."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G23/1.webp",
      "assets/G23/2.webp",
      "assets/G23/3.webp",
      "assets/G23/4.webp",
      "assets/G23/5.webp"
    ],
    "thumb": "assets/G23/thumb.webp",
    "alt": [
      "Dua murid berlatih menyerahkan baton.",
      "Baton terjatuh ke atas balapan.",
      "Seorang murid kecewa sementara rakannya mengutip baton.",
      "Jurulatih menunjukkan cara menghulurkan tangan.",
      "Murid-murid bersedia untuk mencuba lagi."
    ]
  },
  {
    "id": "G24",
    "type": "gambar",
    "title": "Cermin Mata yang Hilang",
    "cues": [
      "cermin mata",
      "membaca",
      "menanggalkan",
      "bertindan",
      "mencari",
      "menyedari",
      "mengangkat",
      "menemui"
    ],
    "endings": [
      "Murid itu menyimpan cermin matanya di dalam bekas.",
      "Dia berterima kasih kepada rakannya dan menyambung bacaan.",
      "Mereka mengemas meja supaya barang mudah dicari."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G24/1.webp",
      "assets/G24/2.webp",
      "assets/G24/3.webp",
      "assets/G24/4.webp",
      "assets/G24/5.webp"
    ],
    "thumb": "assets/G24/thumb.webp",
    "alt": [
      "Seorang murid membaca dengan memakai cermin mata.",
      "Dia meletakkan cermin mata di tepi buku.",
      "Dia mencari cermin mata di dalam beg.",
      "Rakannya ternampak sesuatu di bawah buku.",
      "Rakannya mengangkat buku dan menemui cermin mata."
    ]
  },
  {
    "id": "G25",
    "type": "gambar",
    "title": "Meja yang Bersepah",
    "cues": [
      "projek seni",
      "gunting",
      "sisa kertas",
      "berselerak",
      "ruang",
      "mengasingkan",
      "kitar semula",
      "mengemas"
    ],
    "endings": [
      "Mereka menyediakan bekas sisa kertas untuk kumpulan seterusnya.",
      "Mereka meminta maaf dan membantu murid lain menyediakan bahan.",
      "Mereka mempamerkan projek setelah semua kumpulan selesai menggunakan meja."
    ],
    "groups": [
      [
        0
      ],
      [
        1
      ],
      [
        2
      ],
      [
        3,
        4
      ],
      [
        5
      ]
    ],
    "panels": [
      "assets/G25/1.webp",
      "assets/G25/2.webp",
      "assets/G25/3.webp",
      "assets/G25/4.webp",
      "assets/G25/5.webp"
    ],
    "thumb": "assets/G25/thumb.webp",
    "alt": [
      "Dua murid menyiapkan projek seni.",
      "Mereka meninggalkan meja yang berselerak.",
      "Murid lain tiba dan mendapati tiada ruang untuk bekerja.",
      "Dua murid tadi kembali lalu melihat masalah itu.",
      "Mereka mengasingkan sisa kertas sambil mengemas meja."
    ]
  }
];
export const questions = [...topik, ...gambar];
