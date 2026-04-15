README — L3k Chat (Ably realtime) 

สรุป

โปรเจคนี้คือหน้าเดสก์ท็อปจำลองที่เพิ่มแอพ "Chat" แบบรวม (Global Chat) โดยใช้ Ably Realtime (ผ่าน token endpoint ที่รันเป็น Serverless function บน Vercel) เพื่อแสดงผู้ใช้ออนไลน์และส่งข้อความข้ามผู้ใช้

ไฟล์สำคัญ
- index.html — หน้าเว็บหลัก (UI + client JS)
- api/ably-token.js — Vercel Serverless function สร้าง Ably tokenRequest (ใช้ ABLY_API_KEY ใน environment)
- vercel.json — ตั้งค่า build/routes สำหรับ Vercel
- package.json — ระบุ dependency สำหรับ api (ably)

Prerequisites
- บัญชี Ably (https://ably.com) — สร้าง API Key (REST) แบบ "Key" (จะเก็บเป็น secret)
- บัญชี Vercel (https://vercel.com)
- (เลือก) Vercel CLI สำหรับ deploy จากเครื่อง: npm i -g vercel

ตั้งค่า (โลคอล)
1. (ถ้าอยากทดลอง Serverless locally) ติดตั้ง Vercel CLI: 
   npm i -g vercel
2. ล็อกอิน Vercel:
   vercel login
3. ตั้ง environment variable สำหรับ development (เลือก):
   vercel env add ABLY_API_KEY development
   (หรือ export ABLY_API_KEY="your_key" ก่อนใช้ `vercel dev`)
4. รันแบบ local dev (Vercel will run api routes too):
   vercel dev

Deploy บน Vercel (ผ่าน Git)
1. สร้าง repo และ push โค้ด:
   git init
   git add .
   git commit -m "Initial"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
2. เชื่อม repo บน Vercel ผ่าน Dashboard หรือ CLI (vercel link) แล้วตั้ง Environment Variable ใน Vercel project settings:
   ABLY_API_KEY = <your-ably-rest-key>
3. Deploy ครั้งแรกผ่าน Dashboard หรือ CLI:
   vercel --prod
4. ผลลัพธ์: endpoint /api/ably-token จะพร้อมใช้งาน และไฟล์ index.html จะให้ client เชื่อมต่อ Ably โดยเรียก authUrl: /api/ably-token

Deploy แบบตรงจากเครื่อง (ไม่ใช้ Git)
- vercel --prod จะเริ่ม deploy โฟลเดอร์ปัจจุบันเป็นโปรเจคใหม่

Security note
- อย่าเผย ABLY_API_KEY ในฝั่งไคลเอนต์หรือเก็บใน repo
- api/ably-token.js ใช้ REST key เพื่อสร้าง tokenRequest ให้ client ซึ่งปลอดภัยเมื่อ key อยู่ใน environment บน Vercel

ทดสอบหลัง deploy
1. เปิดเว็บ (URL ของ Vercel)
2. สร้างโปรไฟล์ (Edit Profile)
3. เปิดหน้าในหลายเครื่อง/แท็บ — จะเห็นจำนวนออนไลน์และข้อความ realtime

ปัญหาที่อาจเจอ
- ถ้า client ไม่ได้เชื่อม Ably: ตรวจสอบ console และ /api/ably-token ว่า return tokenRequest
- 401 หรือ 403: ตรวจสอบ ABLY_API_KEY และว่าเพิ่มไว้ใน Vercel project env แล้ว

ต้องการให้ช่วย
- สร้าง repository และ push ให้ (ต้องการสิทธิ์/remote URL)?
- ปรับฟีเจอร์เพิ่มเติม (typing indicator, image messages, moderation)?

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
