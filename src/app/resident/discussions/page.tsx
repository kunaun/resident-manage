import Link from "next/link";
import { ArrowLeft, MessageCircle, Pin } from "lucide-react";
const topics = [
  { title: "ขอคำแนะนำช่างซ่อมหลังคาที่ไว้ใจได้", category: "สอบถาม / แนะนำ", replies: 12, pinned: true },
  { title: "เสนอให้เพิ่มไฟส่องสว่างบริเวณสวนส่วนกลาง", category: "ข้อเสนอแนะ", replies: 8, pinned: false },
  { title: "สอบถามกำหนดการกิจกรรมวันเด็ก", category: "กิจกรรม", replies: 4, pinned: false }
];
export default function DiscussionsPage() {
 return <main className="mx-auto min-h-screen max-w-3xl p-5">
  <Link href="/" className="flex items-center gap-1 text-sm text-brand-700"><ArrowLeft size={17}/> กลับหน้าหลัก</Link>
  <h1 className="mt-6 text-2xl font-bold">กระดานสนทนา</h1><p className="mt-1 text-sm text-gray-500">ตั้งหัวข้อและเก็บคำตอบเป็นเรื่อง ๆ ค้นย้อนหลังได้</p>
  <button disabled className="mt-5 w-full rounded-xl bg-brand-700 p-3 font-semibold text-white opacity-50">+ ตั้งกระทู้ใหม่ (รอเปิดระบบสมาชิก)</button>
  <div className="mt-5 space-y-3">{topics.map(t=><article key={t.title} className="rounded-2xl bg-white p-4 shadow-sm">
    <div className="flex items-center justify-between text-xs text-brand-700"><span>{t.category}</span>{t.pinned&&<span className="flex items-center gap-1"><Pin size={13}/> ปักหมุด</span>}</div>
    <h2 className="mt-2 font-semibold">{t.title}</h2><div className="mt-3 flex items-center gap-1 text-xs text-gray-400"><MessageCircle size={14}/>{t.replies} ความคิดเห็น</div>
  </article>)}</div>
  <p className="mt-4 text-xs text-gray-400">ข้อมูลตัวอย่าง · ยังไม่เชื่อมฐานข้อมูล</p>
 </main>;
}
