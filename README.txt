RESEP CEPAT - aplikasi offline

A. MEMASANG KE GITHUB PAGES (sekali)
1. github.com > New repository > nama: Resep-Cepat > Public > Create repository.
2. Add file > Upload files > pilih SEMUA berkas di folder ini (jangan folder atau zip-nya) > Commit changes.
3. Settings > Pages > Deploy from a branch > main > / (root) > Save. Tunggu 1-2 menit.
4. Buka https://bruceedbert10.github.io/Resep-Cepat/

B. MEMASANG DI PERANGKAT
- Windows, Edge  : menu ... > Aplikasi > Instal situs ini sebagai aplikasi
- Windows, Chrome: ikon instal di bilah alamat
- Android, Chrome: menu titik tiga > Instal aplikasi / Tambahkan ke layar utama
Buka sekali saat online. Setelah itu bisa dipakai tanpa internet.

C. SINKRONISASI (sekali di tiap perangkat)
1. github.com > New repository > nama: resep-data > PRIVATE > Create repository.
2. Settings (akun) > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token.
   Repository access: Only select repositories > resep-data
   Permissions > Repository > Contents: Read and write
3. Di aplikasi: tekan "Atur sinkron", isi bruceedbert10/resep-data dan token, tekan Hubungkan.
4. Ulangi langkah 3 di perangkat lain dengan repo yang sama.
Token tersimpan di perangkat. Jangan bagikan. Jangan menulis data pasien di entri.

D. MENGUNGGAH REFERENSI
Tambah > Pilih berkas (.docx, .pdf berteks, .xlsx, .csv, .html, .txt, .md) atau Tempel teks. Periksa hasil bacaannya, lalu Simpan.
Tombol Periksa ke guideline mencocokkan semua dosis dan protokol di satu kartu dengan pedoman resmi. Di versi ini perlu kunci API Claude, diisi satu kali (dibuat di platform.claude.com, ditagih terpisah dari langganan Claude). Kunci tersimpan di perangkat ini saja. Tanpa kunci, pakai Resep Cepat di Claude.
Untuk Gemini dan Gemini Notebook (NotebookLM), pakai tombol Salin perintah supaya setiap dosis disertai kutipan sumbernya.
Berkas dibaca di perangkat dan tidak dikirim ke mana pun. Periksa ke guideline mengirim isi kartunya ke Claude.

E. MEMPERBARUI
Unggah ulang index.html, sw.js, pdf.min.js, dan pdf.worker.min.js. Buka aplikasi 1-2 kali saat online.
Entri Anda tidak ikut terhapus.
