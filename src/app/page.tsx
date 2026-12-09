import Link from "next/link";
import { Bell, House, ChevronRight, MessagesSquare, Megaphone } from "lucide-react";
import { residentModules } from "@/lib/modules";
const sampleNotices = [
 {id:"1",tag:"ประกาศจากนิติฯ",title:"แจ้งกำหนดการประชุมและข่าวสารหมู่บ้าน",date:"ตัวอย่างประกาศ"},
 {id:"2",tag:"ประชาสัมพันธ์",title:"โปรดตรวจสอบข้อมูลสมาชิกและเบอร์ติดต่อ",date:"ตัวอย่างประกาศ"}
];
export default function HomePage() {
 return <main className="mx-auto min-h-screen max-w-5xl bg-[#f5f6f7] pb-8">
  <header className="bg-gradient-to-br from-[#174d4b] via-[#176c68] to-[#0b3838] px-6 pb-8 pt-7 text-white">
   <div className="flex items-center justify-between"><div className="flex items-center gap-2 font-semibold tracking-wider"><House/> RESIDENT MANAGE</div><Link href="/resident/notifications" aria-label="การแจ้งเตือน" className="rounded-full bg-white/15 p-3"><Bell/></Link></div>
   <p className="mt-12 text-sm text-white/75">ยินดีต้อนรับสู่</p><h1 className="mt-1 text-3xl font-bold">หมู่บ้านของเรา</h1><p className="mt-2 text-sm text-white/80">ศูนย์กลางข่าวสารและชุมชนลูกบ้าน</p>
   <div className="mt-5 flex gap-2 text-xs"><span className="rounded-full bg-white/15 px-3 py-2">5 โซน</span><span className="rounded-full bg-white/15 px-3 py-2">985 หลังคาเรือน</span><span className="rounded-full bg-white/15 px-3 py-2">พูดคุยห้องกลางเดียว</span></div>
  </header>
  <section className="grid gap-3 px-4 pt-5 sm:grid-cols-2">
   <Link href="/resident/chat" className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm"><MessagesSquare className="text-brand-700"/><div><p className="font-bold">ห้องพูดคุยลูกบ้าน</p><p className="text-xs text-gray-500">ทุกโซนพูดคุยร่วมกันในห้องเดียว</p></div><ChevronRight className="ml-auto text-gray-400"/></Link>
   <Link href="/resident/announcements" className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm"><Megaphone className="text-brand-700"/><div><p className="font-bold">ประกาศจากนิติฯ</p><p className="text-xs text-gray-500">ประกาศสำคัญแยกจากข้อความแชต</p></div><ChevronRight className="ml-auto text-gray-400"/></Link>
  </section>
  <section className="px-4 pt-6"><div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-bold">ข่าวสารล่าสุด</h2><Link href="/resident/announcements" className="flex items-center text-sm text-brand-700">ดูทั้งหมด <ChevronRight size={16}/></Link></div>
   <div className="space-y-3">{sampleNotices.map(n=><Link key={n.id} href="/resident/announcements" className="block rounded-2xl bg-white p-4 shadow-sm"><span className="text-xs font-semibold text-brand-700">{n.tag}</span><p className="mt-2 font-semibold">{n.title}</p><p className="mt-1 text-xs text-gray-400">{n.date}</p></Link>)}</div>
  </section>
  <section className="px-4 py-6"><div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-bold">บริการและชุมชน</h2><span className="text-xs text-gray-500">Resident Services</span></div>
   <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{residentModules.map(({title,desc,icon:Icon,href})=><Link key={href} href={href} className="flex min-h-28 items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-md"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700"><Icon size={23}/></span><span><span className="block text-sm font-bold">{title}</span><span className="mt-1 hidden text-xs text-gray-500 sm:block">{desc}</span></span></Link>)}</div>
  </section>
  <nav className="sticky bottom-0 grid grid-cols-4 border-t bg-white/95 px-2 py-4 text-center text-xs text-gray-500"><Link href="/" className="font-semibold text-brand-700">หน้าหลัก</Link><Link href="/resident/chat">พูดคุย</Link><Link href="/resident/announcements">ประกาศ</Link><Link href="/admin">จัดการระบบ</Link></nav>
 </main>;
}
