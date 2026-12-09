import Link from "next/link";
import { ArrowLeft, Send, Users } from "lucide-react";
const sampleMessages = [
  { name: "คุณสมชาย", house: "บ้าน 125 · โซน 2", time: "09:12", text: "สวัสดีครับ มีใครทราบกำหนดการล้างถังเก็บน้ำส่วนกลางไหมครับ" },
  { name: "นิติบุคคล", house: "สำนักงานหมู่บ้าน", time: "09:18", text: "กำหนดการจะแจ้งในบอร์ดประกาศอย่างเป็นทางการอีกครั้งนะคะ" },
  { name: "คุณวิภา", house: "บ้าน 408 · โซน 4", time: "09:25", text: "ขอบคุณค่ะ รับทราบข่าวสารแล้วค่ะ" }
];
export default function VillageChatPage() {
  return <main className="mx-auto min-h-screen max-w-3xl bg-slate-50 p-4">
    <Link href="/" className="flex items-center gap-1 text-sm text-brand-700"><ArrowLeft size={17}/> กลับหน้าหลัก</Link>
    <header className="mt-5 rounded-2xl bg-[#174d4b] p-5 text-white">
      <div className="flex items-center gap-2"><Users/><span className="text-xs text-white/75">ชุมชนเดียว · ทุกโซน</span></div>
      <h1 className="mt-2 text-2xl font-bold">ห้องพูดคุยลูกบ้าน</h1>
      <p className="mt-1 text-sm text-white/75">พื้นที่พูดคุยร่วมกันของลูกบ้านทั้ง 985 หลังคาเรือน</p>
    </header>
    <section className="mt-4 space-y-3">
      {sampleMessages.map((m,i)=><article key={i} className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2"><div className="font-semibold text-sm">{m.name}</div><time className="text-xs text-slate-400">{m.time}</time></div>
        <p className="mt-1 text-xs text-brand-700">{m.house}</p><p className="mt-2 text-sm leading-6">{m.text}</p>
      </article>)}
    </section>
    <form className="mt-4 flex gap-2 rounded-2xl bg-white p-3 shadow-sm" action="#">
      <input aria-label="ข้อความ" disabled placeholder="ระบบส่งข้อความจะเปิดเมื่อเชื่อม Login และฐานข้อมูล" className="min-w-0 flex-1 rounded-xl border px-3 text-sm"/>
      <button disabled aria-label="ส่งข้อความ" className="rounded-xl bg-brand-700 p-3 text-white disabled:opacity-40"><Send size={18}/></button>
    </form>
    <p className="mt-3 text-xs text-slate-400">ตัวอย่างหน้าจอเท่านั้น · ยังไม่ใช่แชตแบบ Real-time</p>
  </main>;
}
