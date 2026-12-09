import { ReceiptText, CreditCard, Package, Dumbbell, Wrench, Car, Users, Siren, MessageSquareText, Phone, FileText, UserRound, ClipboardList, Megaphone } from "lucide-react";
export const residentModules = [
 {title:"ประกาศหมู่บ้าน",desc:"ข่าวสารจากกรรมการและสำนักงาน",icon:Megaphone,href:"/resident/announcements"},
 {title:"ค่าใช้จ่าย",desc:"ตรวจสอบค่าส่วนกลางและยอดค้าง",icon:ReceiptText,href:"/resident/bills"},
 {title:"ชำระเงิน",desc:"ดูรายการชำระและใบเสร็จ",icon:CreditCard,href:"/resident/payments"},
 {title:"พัสดุ",desc:"ติดตามพัสดุที่สำนักงานรับไว้",icon:Package,href:"/resident/packages"},
 {title:"จองส่วนกลาง",desc:"จองพื้นที่ส่วนกลางของหมู่บ้าน",icon:Dumbbell,href:"/resident/bookings"},
 {title:"แจ้งซ่อม",desc:"แจ้งปัญหาและติดตามงาน",icon:Wrench,href:"/resident/maintenance"},
 {title:"ข้อมูลรถ",desc:"ทะเบียนรถของสมาชิกบ้าน",icon:Car,href:"/resident/vehicles"},
 {title:"ผู้มาติดต่อ",desc:"แจ้งแขกหรือผู้มาติดต่อ",icon:Users,href:"/resident/visitors"},
 {title:"แจ้งเหตุฉุกเฉิน",desc:"ช่องทางติดต่อเร่งด่วน",icon:Siren,href:"/resident/emergency"},
 {title:"ข้อเสนอแนะ",desc:"ส่งความคิดเห็นถึงกรรมการ",icon:MessageSquareText,href:"/resident/feedback"},
 {title:"สมุดโทรศัพท์",desc:"เบอร์ติดต่อสำคัญ",icon:Phone,href:"/resident/contacts"},
 {title:"ระเบียบหมู่บ้าน",desc:"อ่านข้อบังคับและประกาศ",icon:FileText,href:"/resident/rules"},
 {title:"ข้อมูลสำนักงาน",desc:"ข้อมูลสำนักงานหมู่บ้าน",icon:UserRound,href:"/resident/office"},
 {title:"ประกาศ",desc:"ข่าวสารและกิจกรรม",icon:ClipboardList,href:"/resident/announcements"}
] as const;
