# ตั้งค่าเครื่องใหม่สำหรับ sxtech.me

ทุกอย่างของเว็บอยู่บน GitHub (`Sixsheet-Tech/sxtech-me`) และ deploy อัตโนมัติจาก branch `main` ผ่าน DigitalOcean
เครื่องใหม่จึงต้องติดตั้งแค่เครื่องมือแล้ว clone repo ไม่มีไฟล์ secret หรือ `.env` ที่ต้องย้าย

## 1. ติดตั้งโปรแกรม (Windows)

เปิด PowerShell แล้วรันทีละบรรทัด:

```powershell
winget install --id Git.Git -e
winget install --id OpenJS.NodeJS.LTS -e      # Node 22+ (โปรเจกต์ต้องการ >= 22)
winget install --id GitHub.cli -e
```

เครื่องมือเสริม ใช้ตอนทำรูปหรือวิดีโอ (แปลง PDF pitch, ย่อวิดีโอ) ไม่จำเป็นสำหรับแก้เว็บทั่วไป:

```powershell
winget install --id oschwartz10612.Poppler -e
winget install --id Gyan.FFmpeg -e
```

แล้วติดตั้ง **Claude desktop app** และ login ด้วยบัญชีเดิม

## 2. Login GitHub และตั้งชื่อผู้ commit

```powershell
gh auth login
git config --global user.name "terry-sixsheet"
git config --global user.email "57310016+terry-sixsheet@users.noreply.github.com"
```

## 3. Clone และติดตั้ง

```powershell
git clone https://github.com/Sixsheet-Tech/sxtech-me.git "D:\My Claude Code Projects\sxtech-me"
cd "D:\My Claude Code Projects\sxtech-me"
npm install
npm run dev
```

เปิด http://localhost:3000 ถ้าขึ้นหน้าเว็บแปลว่าพร้อมใช้งาน

## 4. เปิดใน Claude

ใน Claude desktop (แท็บ Code) เปิดโฟลเดอร์ `D:\My Claude Code Projects\sxtech-me`
Claude จะอ่าน `CLAUDE.md` อัตโนมัติ ไฟล์นั้นสรุปโครงสร้างเว็บ ภาษา บริการ blog pitch และกติกาการทำงานไว้หมดแล้ว

## 5. เช็กว่าครบ

```powershell
node -v                     # ต้องเป็น v22 ขึ้นไป
gh auth status              # ต้อง login แล้ว
git -C "D:\My Claude Code Projects\sxtech-me" status   # ต้อง up to date กับ origin/main
```

## ฟอร์มติดต่อ (ตั้งค่าใน DigitalOcean ครั้งเดียว)

ฟอร์มส่งอีเมลผ่าน [Resend](https://resend.com) ถ้ายังไม่ตั้งค่า ฟอร์มจะแจ้งลูกค้าว่ายังส่งไม่สำเร็จและให้ส่งทางอีเมลแทน

1. สมัคร Resend แล้วเพิ่มและยืนยันโดเมน `sxtech.me` (เพิ่ม DNS record ตามที่ Resend แสดง)
2. สร้าง API key แบบส่งอีเมลอย่างเดียว
3. DigitalOcean → App → Settings → Environment Variables เพิ่ม `RESEND_API_KEY` และเลือก Encrypt
4. ไม่บังคับ: `CONTACT_TO` (ผู้รับ ค่าเดิม contact@sxtech.me) และ `CONTACT_FROM` (ผู้ส่ง ค่าเดิม website@sxtech.me)

ห้ามใส่ API key ในโค้ดหรือแชท

## ของที่อยู่นอก repo (ย้ายแยก)

- **ไฟล์ต้นฉบับ** เช่น PDF pitch ต้นฉบับ (88MB) และรูปเวิร์กช็อปที่ยังไม่ได้แต่ง อยู่ที่ `OneDrive\Desktop` ถ้า login OneDrive บัญชีเดิมจะ sync มาเอง
- **DigitalOcean / GitHub / Google Search Console** เป็นบริการออนไลน์ ไม่ต้องย้าย แค่ login
- **ประวัติแชทกับ Claude** ของเครื่องเก่าไม่ย้ายตามมา ความรู้ที่จำเป็นสรุปไว้ใน `CLAUDE.md` แล้ว
