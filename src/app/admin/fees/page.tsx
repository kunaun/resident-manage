"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CircleHelp, Save } from "lucide-react";

export default function AdminFeesPage() {
  const [year, setYear] = useState("2027");
  const [rate, setRate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  function saveMaster(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaved(true);
  }
  return <main className="mx-auto min-h-screen max-w-3xl p-5">
    <Link href="/admin" className="flex items-center gap-1 text-sm text-brand-700"><ArrowLeft size={17}/> กลับ Admin</Link>
    <h1 className="mt-6 text-2xl font-bold">ตั้งค่าค่าส่วนกลาง</h1>
    <p className="mt-1 text-sm text-gray-500">Master Data · คิดตามพื้นที่ตารางวา · เรียกเก็บรายปี · รับชำระด้วยการโอน</p>
    <form onSubmit={saveMaster} className="mt-6 space-y-4 rounded-2xl bg-white p-5 shadow-sm">
      <div><label className="mb-1 block text-sm font-semibold">ปีที่มีผล</label><input required type="number" min="2000" max="2200" value={year} onChange={e=>{setYear(e.target.value);setSaved(false)}} className="w-full rounded-lg border p-3"/></div>
      <div><label className="mb-1 block text-sm font-semibold">อัตราค่าส่วนกลาง (บาท / ตร.ว. / ปี)</label><input required type="number" min="0" step="0.01" value={rate} onChange={e=>{setRate(e.target.value);setSaved(false)}} placeholder="กรอกอัตราที่ได้รับอนุมัติ" className="w-full rounded-lg border p-3"/></div>
      <div><label className="mb-1 block text-sm font-semibold">วันครบกำหนดชำระ (ถ้ากำหนดแล้ว)</label><input type="date" value={dueDate} onChange={e=>{setDueDate(e.target.value);setSaved(false)}} className="w-full rounded-lg border p-3"/></div>
      <div><label className="mb-1 block text-sm font-semibold">หมายเหตุ / มติที่ประชุม</label><textarea value={note} onChange={e=>{setNote(e.target.value);setSaved(false)}} rows={3} className="w-full rounded-lg border p-3"/></div>
      <button type="submit" className="flex items-center gap-2 rounded-lg bg-brand-700 px-5 py-3 font-semibold text-white"><Save size={17}/> บันทึกตัวอย่าง</button>
      {saved && <p role="status" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">บันทึกในหน้าทดลองนี้แล้วเท่านั้น ยังไม่ได้บันทึกลงฐานข้อมูล ต้องเชื่อม Supabase และตรวจสิทธิ์ผู้ดูแลก่อนเปิดใช้งานจริง</p>}
    </form>
    <div className="mt-4 flex gap-2 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900"><CircleHelp className="shrink-0"/> อัตราที่บันทึกเป็น Master Data ตามปี เมื่อออกใบแจ้งหนี้แล้วระบบจะเก็บ snapshot ของพื้นที่และอัตราไว้ เพื่อไม่ให้การปรับอัตราในอนาคตเปลี่ยนหนี้ย้อนหลัง</div>
    <p className="mt-5 text-xs text-gray-400">Prototype UI · ยังไม่มีการสร้างใบแจ้งหนี้หรือบันทึกข้อมูลจริง</p>
  </main>;
}
