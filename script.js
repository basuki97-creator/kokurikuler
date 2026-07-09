// --- AUTHENTICATION & SESSION LOGIC ---
const ADMIN_CREDENTIALS = { user: "Asyiella", pass: "Basuki01" };
let currentRole = 'guru'; // Default role in login screen

// Load Guru Accounts from LocalStorage
function getGuruAccounts() {
    const data = localStorage.getItem('guru_accounts');
    return data ? JSON.parse(data) : [];
}

// Save Guru Accounts to LocalStorage
function saveGuruAccount(username, password) {
    const accounts = getGuruAccounts();
    // Check if username is Demo (case-insensitive)
    if (username.toLowerCase() === 'demo') {
        alert('Username "Demo" adalah akun bawaan dan tidak dapat didaftarkan kembali!');
        return false;
    }
    // Check if username already exists
    if (accounts.some(acc => acc.user.toLowerCase() === username.toLowerCase())) {
        alert('Username sudah terdaftar!');
        return false;
    }
    accounts.push({ user: username, pass: password });
    localStorage.setItem('guru_accounts', JSON.stringify(accounts));
    renderGuruList();
    return true;
}

// Delete Guru Account
function deleteGuruAccount(username) {
    if (confirm(`Hapus akun guru: ${username}?`)) {
        const accounts = getGuruAccounts().filter(acc => acc.user !== username);
        localStorage.setItem('guru_accounts', JSON.stringify(accounts));
        renderGuruList();
    }
}

// Render Guru List in Admin Panel
function renderGuruList() {
    const tbody = document.getElementById('guru-table-body');
    if (!tbody) return;
    
    const accounts = getGuruAccounts();
    tbody.innerHTML = accounts.length === 0 
        ? '<tr><td colspan="3" style="text-align:center; color:#a0aec0;">Belum ada akun guru terdaftar.</td></tr>'
        : accounts.map(acc => `
            <tr>
                <td>${acc.user}</td>
                <td>••••••••</td>
                <td>
                    <button onclick="deleteGuruAccount('${acc.user}')" class="btn-delete">Hapus</button>
                </td>
            </tr>
        `).join('');
}

// Handle Role Selection
document.getElementById('btn-role-guru').addEventListener('click', function() {
    currentRole = 'guru';
    this.classList.add('active');
    document.getElementById('btn-role-admin').classList.remove('active');
});

document.getElementById('btn-role-admin').addEventListener('click', function() {
    currentRole = 'admin';
    this.classList.add('active');
    document.getElementById('btn-role-guru').classList.remove('active');
});

// Handle Login Form
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const user = document.getElementById('login-username').value;
    const pass = document.getElementById('login-password').value;

    if (currentRole === 'admin') {
        if (user === ADMIN_CREDENTIALS.user && pass === ADMIN_CREDENTIALS.pass) {
            showPanel('admin-panel');
            renderGuruList();
        } else {
            alert('Kredensial Admin Salah!');
        }
    } else {
        const accounts = getGuruAccounts();
        let found = null;
        let isDemo = false;

        if (user === 'Demo' && pass === 'demo') {
            found = { user: 'Demo', pass: 'demo' };
            isDemo = true;
        } else {
            found = accounts.find(acc => acc.user === user && acc.pass === pass);
        }

        if (found) {
            const pdfBtn = document.getElementById('btn-cetak-pdf');
            const docxBtn = document.getElementById('btn-cetak-docx');
            if (pdfBtn && docxBtn) {
                if (isDemo) {
                    pdfBtn.disabled = true;
                    docxBtn.disabled = true;
                } else {
                    pdfBtn.disabled = false;
                    docxBtn.disabled = false;
                }
            }
            showPanel('guru-panel');
        } else {
            alert('Username atau Password Guru Salah! (Pastikan Admin sudah mendaftarkan akun Anda)');
        }
    }
});

// Handle Register Guru Form
document.getElementById('register-guru-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const user = document.getElementById('reg-username').value;
    const pass = document.getElementById('reg-password').value;

    if (saveGuruAccount(user, pass)) {
        alert('Akun Guru berhasil didaftarkan!');
        this.reset();
    }
});

// Handle Logout
function handleLogout() {
    showPanel('login-section');
    // Reset forms
    document.getElementById('login-form').reset();
    if (document.getElementById('register-guru-form')) document.getElementById('register-guru-form').reset();

    // Reset tombol cetak ke kondisi aktif semula
    const pdfBtn = document.getElementById('btn-cetak-pdf');
    const docxBtn = document.getElementById('btn-cetak-docx');
    if (pdfBtn && docxBtn) {
        pdfBtn.disabled = false;
        docxBtn.disabled = false;
    }
}

// UI Panel Switcher
function showPanel(panelId) {
    document.getElementById('login-section').classList.add('hidden');
    document.getElementById('admin-panel').classList.add('hidden');
    document.getElementById('guru-panel').classList.add('hidden');
    
    document.getElementById(panelId).classList.remove('hidden');
}

// --- EXISTING APP LOGIC ---
const projectTemplates = {
    "Aku cinta Indonesia": {
        title: "Aku Bangga Menjadi Anak Indonesia",
        dimensions: ["Keimanan dan Ketakwaan Terhadap Tuhan Yang Maha Esa", "Kewarganegaraan", "Kolaborasi", "Komunikasi"],
        resources: {
            "A": "Bendera Merah Putih, Gambar Garuda Pancasila, Mewarnai Peta Indonesia, Video Lagu Nasional, Krayon/Pensil Warna, Kertas Gambar, dan Buku Cerita Pahlawan (Bahasa Sederhana).",
            "B": "Atribut Upacara, Peta Administrasi Indonesia, Video Sejarah Perjuangan, Alat lukis/gambar, Kertas karton untuk diorama, LCD Projector, dan Buku Referensi Budaya Nusantara.",
            "C": "Koleksi Mata Uang/Prangko Lama, Artikel Sejarah Digital, Kamera/HP untuk dokumentasi, Bahan pembuatan miniatur rumah adat, Laptop, dan Akses Internet untuk riset mandiri."
        },
        goals: [
            "Peserta didik mampu mengenal identitas bangsa dan menghargai keragaman budaya nusantara.",
            "Peserta didik mampu menumbuhkan rasa cinta tanah air dan kebanggaan sebagai warga negara melalui karya kreatif.",
            "Peserta didik mampu melatih sikap kepedulian dan kerja sama dalam kelompok saat merancang karya tentang kebudayaan Indonesia.",
            "Peserta didik mampu mengomunikasikan informasi mengenai nilai-nilai luhur Pancasila dan budaya lokal secara menarik."
        ],
        pedagogy: "<strong>Project-Based Learning (PjBL):</strong> Model ini berfokus pada pengerjaan proyek nyata secara kolaboratif. Peserta didik akan belajar melalui proses eksplorasi sejarah dan budaya yang diakhiri dengan pembuatan karya autentik (seperti diorama atau miniatur), sehingga pembelajaran menjadi lebih bermakna dan kontekstual.",
        environment: `
            <ul style="padding-left: 20px; font-size: 0.9rem;">
                <li><strong>Ruang Kelas (Laboratorium Budaya):</strong> Berfungsi sebagai pusat literasi and diskusi kelompok. Siswa menggunakan area ini untuk menyimak video sejarah, menganalisis simbol negara, dan merancang sketsa karya kreatif.</li>
                <li><strong>Aula atau Area Pameran Sekolah (Panggung Nusantara):</strong> Berfungsi sebagai tempat perayaan hasil belajar. Di sini siswa akan menyelenggarakan festival budaya kecil, mendemonstrasikan karya diorama, dan melakukan aksi seni di hadapan warga sekolah lainnya.</li>
            </ul>`,
        partnership: `
            <ul style="padding-left: 20px; font-size: 0.9rem;">
                <li><strong>Orang Tua (Narasumber Sejarah Keluarga):</strong> Berperan menyediakan informasi silsilah dan cerita asal-usul budaya keluarga, serta mendampingi siswa dalam mencari data sejarah atau lagu daerah di rumah.</li>
                <li><strong>Tokoh Masyarakat/Budayawan Lokal (Fasilitator Kearifan):</strong> Berperan sebagai narasumber tamu yang membagikan pengetahuan tentang adat istiadat, kerajinan lokal, atau nilai-nilai kepahlawanan di wilayah setempat.</li>
            </ul>`,
        flow: [
            "Eksplorasi Sejarah: Menyimak video perjuangan kemerdekaan.",
            "Simbol Negara: Identifikasi makna Garuda Pancasila dan Bendera Merah Putih.",
            "Keragaman Suku: Berbagi cerita asal-usul keluarga.",
            "Workshop Budaya: Membuat peta budaya atau miniatur rumah adat.",
            "Aksi Seni: Festival budaya kecil antar kelompok.",
            "Refleksi Bangsa: Menuliskan harapan untuk kemajuan Indonesia."
        ]
    },
    "Sekolahku ramah lingkungan": {
        title: "Sekolahku Bersih, Sekolahku Nyaman",
        dimensions: ["Keimanan dan Ketakwaan Terhadap Tuhan Yang Maha Esa", "Penalaran Kritis", "Kreativitas", "Kemandirian"],
        resources: {
            "A": "Tempat sampah warna-warni, Stiker gambar sampah organik/anorganik, Bibit tanaman bunga, Sekop plastik mini, Botol plastik bekas, dan Buku bergambar lingkungan.",
            "B": "Alat komposter sederhana, Timbangan gantung (untuk audit sampah), Bibit sayuran, Alat berkebun logam, Bahan pembuatan eco-enzyme, dan Jurnal Pengamatan Lingkungan.",
            "C": "Alat ukur kualitas air/tanah sederhana, Aplikasi pengolah data (Excel), Bibit pohon keras, Mesin pencacah sampah manual (jika ada), dan Kamera untuk pembuatan konten kampanye digital."
        },
        goals: [
            "Peserta didik mampu membangun kesadaran lingkungan melalui praktik pemilahan dan pengelolaan sampah.",
            "Peserta didik mampu menciptakan solusi kreatif untuk penghijauan dan kelestarian lingkungan sekolah.",
            "Peserta didik mampu menganalisis permasalahan kebersihan di lingkungan sekitar secara kritis dan menyusun solusi sederhana.",
            "Peserta didik mampu membiasakan diri bertindak mandiri dalam menjaga kerapihan, kebersihan, dan kesehatan ekosistem sekolah."
        ],
        pedagogy: "<strong>Inquiry-Based Learning & Service Learning:</strong> Menggabungkan proses penyelidikan mandiri (Inquiry) di mana siswa mencari tahu penyebab masalah sampah, dengan pengabdian nyata (Service Learning). Siswa tidak hanya belajar teori, tetapi langsung melakukan aksi nyata yang bermanfaat bagi ekosistem sekolah (seperti membuat kompos atau upcycling).",
        environment: `
            <ul style="padding-left: 20px; font-size: 0.9rem;">
                <li><strong>Tempat Pembuangan Sampah Terpadu/TPST (Pusat Investigasi):</strong> Berfungsi sebagai laboratorium observasi nyata. Siswa melakukan audit sampah harian dan mempraktikkan langsung teknik pemilahan sampah organik dan anorganik.</li>
                <li><strong>Kebun Sekolah (Zona Hijau Kreatif):</strong> Berfungsi sebagai area aplikasi atau aksi nyata. Siswa melakukan praktik pembuatan kompos, menanam bibit pohon, serta menata taman kelas menggunakan pot dari bahan upcycling.</li>
            </ul>`,
        partnership: `
            <ul style="padding-left: 20px; font-size: 0.9rem;">
                <li><strong>Dinas Lingkungan Hidup atau Komunitas Lingkungan (Mentor Teknis):</strong> Berperan memberikan bimbingan teknis mengenai cara pembuatan kompos yang benar, teknik pemilahan sampah, dan penyediaan bibit tanaman atau sarana pengelolaan sampah.</li>
                <li><strong>Komite Sekolah/Paguyuban Kelas (Pendukung Logistik):</strong> Berperan dalam pengumpulan bahan-bahan upcycling (seperti botol/kardus bekas) dari rumah dan membantu menyediakan sarana tambahan untuk aksi penghijauan di sekolah.</li>
            </ul>`,
        flow: [
            "Audit Sampah: Menghitung volume sampah harian kelas.",
            "Edukasi 3R: Workshop pemilahan sampah organik and anorganik.",
            "Pembuatan Kompos: Praktik mengolah limbah organik.",
            "Upcycling: Mengubah plastik bekas menjadi barang berguna.",
            "Penghijauan: Menanam tanaman di area taman kelas.",
            "Kampanye Hijau: Sosialisasi 'Zero Waste' ke kelas lain."
        ]
    },
    "Teman Sejati anti perundungan": {
        title: "Sahabat Hebat: Katakan Tidak pada Perundungan",
        dimensions: ["Keimanan dan Ketakwaan Terhadap Tuhan Yang Maha Esa", "Kewarganegaraan", "Komunikasi", "Kolaborasi"],
        resources: {
            "A": "Boneka tangan (untuk role play), Kartu ekspresi wajah, Kertas mewarnai persahabatan, Krayon, Video animasi pendek, dan Cermin untuk aktivitas pengenalan diri.",
            "B": "Video dokumenter pendek, Kertas poster besar, Spidol warna, Papan janji persahabatan, Lembar refleksi harian, dan Buku cerita bertema empati.",
            "C": "Kamera video (untuk membuat film pendek), Aplikasi desain grafis (Canva), Kotak curhat/saran, Materi presentasi anti-bullying, dan Panduan mediasi sebaya."
        },
        goals: [
            "Peserta didik mampu memahami dampak negatif perundungan dan menumbuhkan sikap empati terhadap sesama.",
            "Peserta didik mampu berkomitmen menciptakan iklim sekolah yang aman, nyaman, dan saling menghargai.",
            "Peserta didik mampu mendemonstrasikan keterampilan komunikasi asertif dan mediasi sebaya untuk menghindari perselisihan.",
            "Peserta didik mampu mempererat kerja sama dan solidaritas antarsiswa demi mencegah tindakan perundungan di sekolah."
        ],
        pedagogy: "<strong>Social Emotional Learning (SEL) & Role Playing:</strong> Berfokus pada pengembangan kecerdasan emosional dan empati (SEL). Melalui metode Role Playing (bermain peran), peserta didik mensimulasikan situasi sosial nyata untuk melatih keberanian dalam membela kebenaran dan berkomunikasi secara santun tanpa kekerasan.",
        environment: `
            <ul style="padding-left: 20px; font-size: 0.9rem;">
                <li><strong>Ruang Kelas (Zona Nyaman Berbagi):</strong> Berfungsi sebagai ruang diskusi inklusif dan aman. Di sini dilakukan aktivitas berbagi rasa, menonton video edukasi perundungan, dan latihan bermain peran (role play) dalam kelompok kecil.</li>
                <li><strong>Koridor dan Mading Sekolah (Pusat Suara Persahabatan):</strong> Berfungsi sebagai area publikasi kampanye. Siswa menempelkan poster anti perundungan dan menandatangani pakta integritas sebagai simbol komitmen bersama.</li>
            </ul>`,
        partnership: `
            <ul style="padding-left: 20px; font-size: 0.9rem;">
                <li><strong>Psikolog Anak atau Konselor (Pakar Empati):</strong> Berperan memberikan wawasan tentang dampak psikologis perundungan dan membimbing siswa dalam latihan regulasi emosi serta teknik komunikasi asertif.</li>
                <li><strong>Kepolisian atau Satuan Keamanan Sekolah (Edukator Hukum):</strong> Berperan mensosialisasikan aturan dan dampak hukum perundungan secara sederhana untuk menumbuhkan rasa tanggung jawab sebagai warga sekolah yang taat hukum.</li>
            </ul>`,
        flow: [
            "Deteksi Dini: Diskusi tentang apa itu perundungan.",
            "Empati: Menonton kisah dari sudut pandang korban.",
            "Solusi Kreatif: Role play cara menolong teman yang dirundung.",
            "Karya Visual: Membuat poster kampanye 'Stop Bullying'.",
            "Deklarasi: Penandatanganan pakta integritas sekolah ramah.",
            "Jurnal Kebaikan: Mencatat perbuatan baik harian untuk teman."
        ]
    },
    "Gerakan 7 Kebiasaan Anak Indonesia Hebat (7KAIH)": {
        title: "Membentuk Karakter Unggul dengan 7KAIH",
        dimensions: ["Keimanan dan Ketakwaan Terhadap Tuhan Yang Maha Esa", "Penalaran Kritis", "Kreativitas", "Kesehatan"],
        resources: {
            "A": "Papan bintang prestasi, Stiker senyum, Jurnal bergambar harian, Kartu instruksi kebiasaan baik, Alat musik sederhana untuk pembiasaan pagi, dan Media visual 'Pohon Kebaikan'.",
            "B": "Buku jurnal karakter, Kotak kejujuran kelas, Jam dinding untuk latihan disiplin, Alat olah raga ringan, Poster 7 kebiasaan hebat, dan Lembar monitoring kemandirian.",
            "C": "Logbook kepemimpinan, Perangkat presentasi, Alat tulis untuk pembuatan rencana proyek mandiri, Kamera untuk dokumentasi aksi baik, dan Panduan refleksi mendalam."
        },
        goals: [
            "Peserta didik mampu menginternalisasi 7 kebiasaan positif sebagai fondasi karakter unggul.",
            "Peserta didik mampu mempraktikkan pembiasaan harian yang mendukung kesehatan fisik dan mental."
        ],
        pedagogy: "<strong>Habit-Forming & Reflective Practice:</strong> Karakter dibentuk melalui pembiasaan berulang (Habit-Forming) terhadap aktivitas positif setiap hari. Ditunjang dengan praktik refleksi mandiri, peserta didik diajak untuk sadar dan bangga akan perubahan karakter positif yang mereka alami sendiri.",
        environment: `
            <ul style="padding-left: 20px; font-size: 0.9rem;">
                <li><strong>Seluruh Area Sekolah (Laboratorium Karakter Hidup):</strong> Berfungsi sebagai ruang praktik pembiasaan baik secara real-time. Meliputi kantin (praktik kejujuran), koridor (praktik disiplin/budaya antre), and lapangan (praktik kerja keras).</li>
                <li><strong>Pojok Refleksi di Kelas:</strong> Berfungsi sebagai tempat evaluasi diri secara harian. Siswa menggunakan area ini untuk mengisi jurnal karakter, mengisi 'Pohon Kebaikan', dan berdiskusi tentang kemajuan kebiasaan hebat mereka.</li>
            </ul>`,
        partnership: `
            <ul style="padding-left: 20px; font-size: 0.9rem;">
                <li><strong>Orang Tua (Mitra Monitoring Harian):</strong> Berperan sebagai pengamat utama di rumah untuk memantau pembiasaan siswa menggunakan ceklis harian, serta memberikan apresiasi atas perubahan sikap positif anak di lingkungan keluarga.</li>
                <li><strong>Seluruh Warga Sekolah (Role Model Karakter):</strong> Kepala sekolah, guru, dan staf sekolah berperan sebagai teladan nyata yang secara konsisten mempraktikkan 7 kebiasaan hebat di hadapan siswa setiap hari.</li>
            </ul>`,
        flow: [
            "Internalisasi: Bedah nilai jujur, cerdas, dan religius.",
            "Pembiasaan: Latihan disiplin dan kerja keras dalam tugas.",
            "Kreativitas: Membuat proyek mandiri sesuai minat.",
            "Simulasi: Permainan tim untuk melatih kolaborasi.",
            "Audit Diri: Mengisi ceklis pembiasaan harian.",
            "Selebrasi: Apresiasi perubahan karakter positif siswa."
        ]
    }
};

const gradeRecs = {
    "1": { karya: "Kolase, Kartu Nama, Gambar Alam.", publikasi: "Pameran Meja, Show and Tell." },
    "2": { karya: "Maket, Poster Pendek, Pot Hias.", publikasi: "Parade Kelas, Baca Puisi." },
    "3": { karya: "Diorama, Produk Daur Ulang, Buku Saku.", publikasi: "Pameran Koridor, Presentasi Gambar." },
    "4": { karya: "Laporan Riset, Filter Air, Produk Jualan.", publikasi: "Slide Show, Mading Utama." },
    "5": { karya: "Video Pendek, Prototipe Alat, Blog.", publikasi: "Seminar Mini, Media Sosial Sekolah." },
    "6": { karya: "Karya Tulis, Portofolio Proyek, Expo.", publikasi: "Pidato Publik, Pameran Terbuka." }
};

// Function to update Sarana dan Prasarana based on Theme AND Phase
function updateResources() {
    const selectedTheme = document.getElementById('tema').value;
    const selectedPhase = document.getElementById('fase').value;
    const saranaTextarea = document.getElementById('sarana');

    if (selectedTheme && selectedPhase && projectTemplates[selectedTheme]) {
        saranaTextarea.value = projectTemplates[selectedTheme].resources[selectedPhase];
    } else {
        saranaTextarea.value = '';
    }
}

// Event Listeners for Theme and Phase change
document.getElementById('tema').addEventListener('change', updateResources);
document.getElementById('fase').addEventListener('change', updateResources);

document.getElementById('planner-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const data = {
        sekolah: document.getElementById('namaSekolah').value,
        nama: document.getElementById('namaGuru').value,
        nip: document.getElementById('nip').value,
        kelas: document.getElementById('kelas').value,
        fase: document.getElementById('fase').value,
        semester: document.getElementById('semester').value,
        tahun: document.getElementById('tahunPelajaran').value,
        tema: document.getElementById('tema').value,
        jp: parseInt(document.getElementById('jp').value),
        sarana: document.getElementById('sarana').value,
        target: document.getElementById('target').value,
        namaKS: document.getElementById('namaKS').value,
        nipKS: document.getElementById('nipKS').value
    };
    generatePlan(data);
    document.getElementById('result-section').classList.remove('hidden');
    document.getElementById('result-section').scrollIntoView({ behavior: 'smooth' });
});

function generatePlan(data) {
    const template = projectTemplates[data.tema];
    const rec = gradeRecs[data.kelas];
    const output = document.getElementById('plan-output');
    const jumlahPertemuan = Math.ceil(data.jp / 6);

    // Logika ekstrak nama daerah dari nama sekolah
    const schoolParts = data.sekolah.split(' ');
    const numIdx = schoolParts.findIndex(p => /\d/.test(p));
    const location = numIdx !== -1 && numIdx < schoolParts.length - 1 
        ? schoolParts.slice(numIdx + 1).join(' ') 
        : schoolParts[schoolParts.length - 1];

    let pertemuanHtml = '';
    const totalSteps = template.flow.length;

    for (let i = 1; i <= jumlahPertemuan; i++) {
        const stepIndex = Math.min(Math.floor((i - 1) / (jumlahPertemuan / totalSteps)), totalSteps - 1);
        const mainActivity = template.flow[stepIndex];

        pertemuanHtml += `
            <div class="meeting-box" style="margin-bottom: 25px; padding: 15px; border: 1px solid #e2e8f0; border-radius: 10px; background: #fff;">
                <h5 style="color: #2c5282; border-bottom: 2px solid #3182ce; display: inline-block; padding-bottom: 3px; margin-bottom: 15px;">PERTEMUAN ${i}</h5>
                
                <div style="margin-bottom: 12px;">
                    <strong style="color: #2b6cb0; font-size: 0.9rem;">1. Kegiatan Pendahuluan (15 Menit)</strong>
                    <ul style="font-size: 0.85rem; padding-left: 20px; margin-top: 5px; color: #4a5568;">
                        <li><strong>Orientasi:</strong> Salam pembuka, doa, dan pengecekan kehadiran peserta didik.</li>
                        <li><strong>Apersepsi:</strong> Guru mengaitkan pengalaman nyata atau materi sebelumnya dengan proyek hari ini.</li>
                        <li><strong>Motivasi:</strong> Menjelaskan manfaat aktivitas hari ini bagi pengembangan karakter.</li>
                    </ul>
                </div>

                <div style="margin-bottom: 12px;">
                    <strong style="color: #2b6cb0; font-size: 0.9rem;">2. Kegiatan Inti (180 Menit)</strong>
                    <div style="font-size: 0.85rem; padding-left: 20px; margin-top: 5px; color: #4a5568;">
                        <p><strong>Alur Langkah-Langkah:</strong></p>
                        <ol style="padding-left: 20px; margin-top: 5px;">
                            <li><strong>Telaah Materi:</strong> Guru memantik diskusi melalui aktivitas: <em>${mainActivity}</em>.</li>
                            <li><strong>Eksplorasi & Kolaborasi:</strong> Siswa dalam kelompok melakukan riset kecil atau mulai mengerjakan bagian proyek.</li>
                            <li><strong>Bimbingan Teknis:</strong> Guru memandu penggunaan alat/bahan and melakukan pendampingan intensif.</li>
                            <li><strong>Penyajian Hasil:</strong> Tiap kelompok mempresentasikan progres atau temuan sementara di depan kelas.</li>
                        </ol>
                    </div>
                </div>

                <div>
                    <strong style="color: #2b6cb0; font-size: 0.9rem;">3. Kegiatan Penutup (15 Menit)</strong>
                    <ul style="font-size: 0.85rem; padding-left: 20px; margin-top: 5px; color: #4a5568;">
                        <li><strong>Refleksi:</strong> Tanya jawab tentang apa yang dirasakan siswa selama proses pembelajaran.</li>
                        <li><strong>Konklusi:</strong> Guru bersama siswa merangkum poin-poin karakter yang telah dipraktikkan.</li>
                        <li><strong>Tindak Lanjut:</strong> Menyampaikan persiapan atau tugas mandiri untuk pertemuan selanjutnya.</li>
                        <li><strong>Doa & Salam:</strong> Mengakhiri sesi dengan doa bersama.</li>
                    </ul>
                </div>
            </div>
        `;
    }

    let html = `
        <div class="doc-header">
            <h2 style="text-align: center; margin-bottom: 5px; color: #2c5282;">MODUL AJAR PROYEK KOKURIKULER</h2>
            <h3 style="text-align: center; text-transform: uppercase; color: #1a202c;">${template.title}</h3>
        </div>

        <div class="doc-section">
            <h4>A. KOMPONEN UMUM</h4>
            <div class="doc-meta" style="display: block;">
                <table border="0" cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse; border: none !important;">
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">Nama Sekolah</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.sekolah}</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">Kepala Sekolah</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.namaKS}</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">NIP Kepala Sekolah</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.nipKS}</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">Guru Pengampu</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.nama}</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">NIP Guru</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.nip}</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">Fase / Kelas</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">Fase ${data.fase} / Kelas ${data.kelas}</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">Semester</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.semester}</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">Tahun Pelajaran</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.tahun}</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">Tema Kokurikuler</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.tema}</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">Alokasi Waktu</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.jp} JP (${jumlahPertemuan} Pertemuan)</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">Sarana & Prasarana</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.sarana}</td>
                    </tr>
                    <tr style="border: none !important;">
                        <td style="width: 180px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">Target Peserta Didik</td>
                        <td style="width: 15px; font-weight: bold; color: #2c5282; border: none !important; padding: 4px 0; vertical-align: top; font-size: 0.85rem;">:</td>
                        <td style="border: none !important; padding: 4px 0; vertical-align: top; color: #1a202c; font-size: 0.85rem;">${data.target}</td>
                    </tr>
                </table>
            </div>
        </div>

        <div class="doc-section">
            <h4>B. 8 DIMENSI PROFIL LULUSAN</h4>
            <p style="font-size: 0.9rem; margin-bottom: 10px;">Proyek ini difokuskan pada penguatan dimensi:</p>
            <ul class="activity-list" style="columns: 2;">
                ${template.dimensions.map(d => `<li class="activity-item" style="font-size: 0.85rem;">${d}</li>`).join('')}
            </ul>
        </div>

        <div class="doc-section">
            <h4>C. TUJUAN PEMBELAJARAN</h4>
            <ul class="activity-list">
                ${template.goals.map(g => `<li class="activity-item" style="font-size: 0.9rem;">${g}</li>`).join('')}
            </ul>
        </div>

        <div class="doc-section">
            <h4>D. PRAKTIK PEDAGOGIS</h4>
            <p style="font-size: 0.9rem;">${template.pedagogy}</p>
        </div>

        <div class="doc-section">
            <h4>E. LINGKUNGAN PEMBELAJARAN</h4>
            <div style="font-size: 0.9rem;">${template.environment}</div>
        </div>

        <div class="doc-section">
            <h4>F. KEMITRAAN PEMBELAJARAN</h4>
            <div style="font-size: 0.9rem;">${template.partnership}</div>
        </div>

        <div class="doc-section">
            <h4>G. KEGIATAN PEMBELAJARAN</h4>
            <div style="margin-top: 15px;">
                ${pertemuanHtml}
            </div>
        </div>

        <div class="doc-section">
            <h4>H. ASESMEN</h4>
            
            <p style="margin-top: 10px;"><strong>1. Asesmen Formatif (Observasi Karakter)</strong></p>
            <table style="width: 100%; border-collapse: collapse; font-size: 0.8rem; margin-bottom: 15px;" border="1">
                <thead>
                    <tr style="background: #f7fafc;">
                        <th style="padding: 5px;">Aspek</th>
                        <th style="padding: 5px;">MB</th>
                        <th style="padding: 5px;">SB</th>
                        <th style="padding: 5px;">BSH</th>
                        <th style="padding: 5px;">SAB</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding: 5px;">Kerja sama tim</td><td></td><td></td><td></td><td></td></tr>
                    <tr><td style="padding: 5px;">Tanggung jawab tugas</td><td></td><td></td><td></td><td></td></tr>
                    <tr><td style="padding: 5px;">Kreativitas ide</td><td></td><td></td><td></td><td></td></tr>
                </tbody>
            </table>

            <p style="margin-top: 10px;"><strong>2. Asesmen Sumatif (Penilaian Hasil Akhir)</strong></p>
            <table style="width: 100%; border-collapse: collapse; font-size: 0.8rem;" border="1">
                <thead>
                    <tr style="background: #f7fafc;">
                        <th style="padding: 5px;">Kriteria</th>
                        <th style="padding: 5px;">Bobot</th>
                        <th style="padding: 5px;">Skor (1-4)</th>
                        <th style="padding: 5px;">Catatan</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="padding: 5px;">Kesesuaian Produk dengan Tema</td><td style="text-align: center;">40%</td><td></td><td></td></tr>
                    <tr><td style="padding: 5px;">Kualitas Publikasi/Karya</td><td style="text-align: center;">30%</td><td></td><td></td></tr>
                    <tr><td style="padding: 5px;">Presentasi & Refleksi Diri</td><td style="text-align: center;">30%</td><td></td><td></td></tr>
                </tbody>
            </table>
        </div>

        <div class="doc-section" style="background: #ebf8ff; padding: 20px; border-radius: 10px; margin-top: 20px;">
            <h4 style="margin-top: 0; color: #2c5282;">I. REKOMENDASI (STRATEGI KELAS ${data.kelas})</h4>
            <p><strong>Rekomendasi Jenis Karya:</strong> ${rec.karya}</p>
            <p><strong>Rekomendasi Publikasi:</strong> ${rec.publikasi}</p>
            <p style="font-size: 0.8rem; font-style: italic; margin-height: 8px; color: #4a5568;">*Pilihlah opsi yang paling memungkinkan sesuai sumber daya sekolah.</p>
        </div>

        <table style="width: 100%; margin-top: 50px; border: none; font-size: 0.95rem; border-collapse: collapse;">
            <tr>
                <td style="width: 50%; text-align: center; border: none;">Mengetahui,</td>
                <td style="width: 50%; text-align: center; border: none;">${location}, ${new Date().toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'})}</td>
            </tr>
            <tr>
                <td style="text-align: center; border: none; padding-bottom: 60px;">Kepala Sekolah,</td>
                <td style="text-align: center; border: none; padding-bottom: 60px;">Guru Pengampu,</td>
            </tr>
            <tr>
                <td style="text-align: center; border: none;"><strong>${data.namaKS}</strong></td>
                <td style="text-align: center; border: none;"><strong>${data.nama}</strong></td>
            </tr>
            <tr>
                <td style="text-align: center; border: none;">
                    <span style="border-top: 1px solid #000; padding-top: 2px;">NIP. ${data.nipKS}</span>
                </td>
                <td style="text-align: center; border: none;">
                    <span style="border-top: 1px solid #000; padding-top: 2px;">NIP. ${data.nip}</span>
                </td>
            </tr>
        </table>
    `;

    output.innerHTML = html;
}

function downloadDoc() {
    const content = document.getElementById("plan-output").innerHTML;
    const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' " +
            "xmlns:w='urn:schemas-microsoft-com:office:word' " +
            "xmlns='http://www.w3.org/TR/REC-html40'>" +
            "<head><meta charset='utf-8'><title>Export Modul Ajar</title>" +
            "<style>" +
            "body { font-family: 'Arial', sans-serif; font-size: 11pt; } " +
            ".doc-header { text-align: center; margin-bottom: 20px; } " +
            ".doc-section { margin-bottom: 15px; } " +
            "h2, h3 { margin: 5px 0; } " +
            "h4 { background-color: #2c5282; color: white; padding: 5px; margin-top: 20px; text-transform: uppercase; } " +
            ".doc-meta { background-color: #f7fafc; border: 1px solid #e2e8f0; padding: 10px; margin-bottom: 20px; } " +
            "table { border-collapse: collapse; width: 100%; margin: 10px 0; } " +
            "th, td { border: 1px solid black; padding: 5px; text-align: left; } " +
            ".meeting-box { border: 1px solid #ccc; padding: 10px; margin-bottom: 15px; } " +
            "ul, ol { margin-left: 20px; } " +
            ".activity-item { margin-bottom: 5px; } " +
            "</style></head><body>";
    const footer = "</body></html>";
    const sourceHTML = header + content + footer;
    
    const blob = new Blob(['\ufeff', sourceHTML], {
        type: 'application/msword'
    });
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = 'Modul-Ajar-Kokurikuler.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
