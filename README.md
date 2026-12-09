# Resident Manage

ระบบบริหารจัดการหมู่บ้านสำหรับชุมชน 985 หลังคาเรือน 5 โซน โดยใช้ห้องพูดคุยกลางร่วมกันทุกโซน

## Tech stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS
- Supabase PostgreSQL, Auth, Storage และ Realtime (เตรียมโครงสร้าง)
- PWA / Service Worker / Web Push foundation
- Netlify hosting (แนะนำ)

## สิ่งที่มีใน starter
- Dashboard ลูกบ้านและเมนูโมดูลชุมชน
- หน้าต้นแบบ Chat กลาง, ประกาศ, กระดานสนทนา, ตลาดนัด, ผู้รับเหมา
- หน้าต้นแบบป้อมยามและการแจ้งเตือนรถ/Visitor
- หน้าต้นแบบค่าส่วนกลางลูกบ้าน และหน้าจัดการ Master Rate
- Migration 004 สำหรับอัตราค่าส่วนกลางรายปี ใบแจ้งหนี้ การชำระเงิน สลิป ใบเสร็จ และ audit log
- PWA manifest, icon และ service worker

> สถานะ: starter/prototype สำหรับเริ่มพัฒนาและทดสอบหน้าจอ ยังไม่ใช่ระบบ production การส่งข้อความ/ชำระเงินจริง/Push จริง และ LPR ยังไม่เชื่อมต่อ

## Requirements
- Node.js 20 หรือใหม่กว่า
- npm

## Run locally (ยังไม่ต้องมี Supabase ก็เปิดดูหน้า prototype ได้)
1. ติดตั้ง Node.js 20 LTS จาก https://nodejs.org/
2. Clone repository:
   `git clone https://github.com/kunaun/resident-manage.git`
3. เข้าโฟลเดอร์:
   `cd resident-manage`
4. ติดตั้ง dependencies:
   `npm install`
5. เปิด dev server:
   `npm run dev`
6. เปิด http://localhost:3000

หยุด server ด้วย Ctrl+C

## Build check
`npm run build`

## Supabase setup (เมื่อพร้อมต่อฐานข้อมูล)
1. สร้าง Supabase project
2. เปิด SQL Editor แล้วรัน migrations ตามลำดับ 001, 002, 003, 004 จากโฟลเดอร์ `supabase/migrations`
3. ตั้งค่า environment variables ตาม `.env.example` ในไฟล์ `.env.local`
4. ห้ามใส่ Service Role Key ในตัวแปรที่ขึ้นต้นด้วย `NEXT_PUBLIC_` หรือส่งไป browser

**ข้อควรระวัง:** Migration 004 เปิด RLS แบบ default-deny เพื่อป้องกันการเปิดเผยข้อมูลการเงินก่อนมี policies ที่ตรวจสอบแล้ว จึงต้องพัฒนาและทดสอบ policies, authentication และ role checks ก่อนใช้ฐานข้อมูลจริง

## Production work still required
- Supabase Auth + household invitations / multiple members per house
- RLS policies และ role-based access control สำหรับทุกตาราง
- เชื่อม Chat Realtime, announcements, marketplace และ notifications กับฐานข้อมูล
- ระบบสร้าง invoice จากพื้นที่ (ตร.ว.) × Master Rate (บาท/ตร.ว./ปี)
- ตรวจสลิปเทียบรายการเงินจริง, allocation, receipt และ accounting audit
- Web Push subscription + server-side sender (VAPID)
- Gate Connector/LPR integration หลังทราบรุ่นอุปกรณ์และ API
- Automated tests, backups, privacy/PDPA review และ security review

## Privacy & safety
ข้อมูลค่าส่วนกลางและประวัติรถ/Visitor ต้องเป็นข้อมูลส่วนบุคคลของบ้านนั้น ๆ เท่านั้น ห้ามเปิดเผยผ่านห้อง Chat กลาง และระบบ Resident Manage ไม่สั่งเปิดไม้กั้นแทนระบบควบคุมเดิม
