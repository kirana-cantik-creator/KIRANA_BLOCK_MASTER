# Kirana Block Master (developer: KIRANA CANTIK)
## GitHub Pages
Unggah isi folder ini ke repository, lalu Settings > Pages > Deploy from branch > main / root.
## Uji offline
Buka sekali lewat alamat Pages, aktifkan mode pesawat, muat ulang. Saat mengubah file, naikkan V di service-worker.js.
## Gist
Buat token di GitHub (Settings > Developer settings) dengan izin gist saja, lalu tempel di menu Simpan ke Gist. Gist berstatus secret, tetapi siapa pun yang punya tautannya bisa membacanya.
## APK (Capacitor, perlu Node.js dan Android Studio)
1. npm init -y && npm i @capacitor/core @capacitor/cli @capacitor/android
2. Salin file game ke folder www/
3. npx cap init "Kirana Block Master" com.kiranacantik.block --web-dir www
4. npx cap add android && npx cap open android
5. Set android:screenOrientation="portrait" di AndroidManifest.xml, lalu Build > Build APK.
Uji tombol Kembali di HP; bila langsung keluar, tambahkan plugin @capacitor/app.
## Belum ada
Supabase/online, leaderboard, multiplayer, IndexedDB, achievement, misi, koleksi/avatar/skin, Challenge, Endless, Extra Space, pilihan bahasa, opsi animasi/hemat baterai, partikel.
