import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
const items = [
 {title:"โต๊ะทำงานสภาพดี",price:"฿1,200",seller:"บ้าน 125 · โซน 2",status:"พร้อมขาย"},
 {title:"รับตัดหญ้าและดูแลสวน",price:"สอบถามราคา",seller:"บ้าน 408 · โซน 4",status:"บริการ"},
 {title:"รถเข็นเด็กมือสอง",price:"฿650",seller:"บ้าน 77 · โซน 1",status:"พร้อมขาย"}
];
export default function MarketplacePage(){return <main className="mx-auto min-h-screen max-w-3xl p-5"><Link href="/" className="flex items-center gap-1 text-sm text-brand-700"><ArrowLeft size={17}/> กลับหน้าหลัก</Link><div className="mt-6 flex items-center gap-3"><ShoppingBag className="text-brand-700"/><div><h1 className="text-2xl font-bold">ตลาดนัดหมู่บ้าน</h1><p className="text-sm text-gray-500">ซื้อ ขาย แลกเปลี่ยน และแนะนำบริการ</p></div></div><button disabled className="mt-5 w-full rounded-xl bg-brand-700 p-3 font-semibold text-white opacity-50">+ ลงประกาศขาย (รอเปิดระบบสมาชิก)</button><div className="mt-5 grid gap-3 sm:grid-cols-2">{items.map(item=><article key={item.title} className="rounded-2xl bg-white p-4 shadow-sm"><div className="flex h-28 items-center justify-center rounded-xl bg-slate-100 text-slate-400">รูปสินค้า</div><h2 className="mt-3 font-semibold">{item.title}</h2><p className="mt-1 font-bold text-brand-700">{item.price}</p><p className="mt-2 text-xs text-gray-500">{item.seller} · {item.status}</p></article>)}</div><p className="mt-4 text-xs text-gray-400">ข้อมูลตัวอย่าง · ยังไม่เชื่อมฐานข้อมูลหรือระบบติดต่อผู้ขาย</p></main>}
