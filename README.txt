วิธีติดตั้งหน้ากลาง (PWA) บน GitHub Pages
1) สร้าง repo ใหม่ (public) เช่น tyd-app แล้วอัปโหลดไฟล์ในโฟลเดอร์นี้ทั้งหมด (index.html, manifest.webmanifest, sw.js, โฟลเดอร์ icons)
2) เปิดไฟล์ index.html แก้บรรทัด APP_URL ให้เป็นลิงก์ Web app ของ Apps Script (ลงท้ายด้วย /exec)
3) Settings > Pages > Source: Deploy from a branch > main / (root) > Save รอ 1-2 นาที ได้ลิงก์ https://ชื่อผู้ใช้.github.io/tyd-app/
4) ผู้ใช้เปิดลิงก์นั้นบนมือถือ
   - Android (Chrome): เมนู ⋮ > "ติดตั้งแอป" / "เพิ่มลงในหน้าจอหลัก"
   - iPhone (Safari): ปุ่มแชร์ > "เพิ่มไปยังหน้าจอโฮม"
5) การ Deploy Apps Script: Execute as = Me, Who has access = Anyone (จำเป็นเพื่อให้โหลดในหน้ากลางได้)
