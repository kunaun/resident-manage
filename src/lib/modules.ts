import { ReceiptText, CreditCard, Package, Dumbbell, Wrench, Car, Users, Siren, MessageSquareText, Phone, FileText, UserRound, ClipboardList, Megaphone, MessagesSquare, ShoppingBag, HardHat, BellRing } from "lucide-react";
export const residentModules = [
 {title:"ห้องพูดคุยลูกบ้าน",desc:"ห้องกลางเดียวสำหรับทุกโซน",icon:MessagesSquare,href:"/resident/chat"},
 {title:"กระดานสนทนา",desc:"ตั้งกระทู้และตอบความคิดเห็น",icon:MessageSquareText,href:"/resident/discussions"},
 {title:"ตลาดนัดหมู่บ้าน",desc:"ซื้อ ขาย แลกเปลี่ยน",icon:ShoppingBag,href:"/resident/marketplace"},
 {title:"ประกาศจากนิติฯ",desc:"ข่าวสารทางการและประกาศสำคัญ",icon:Megaphone,href:"/resident/announcements"},
 {title:"บอร์ดประชาสัมพันธ์",desc:"ข้อมูลและเอกสารที่ค้นย้อนหลังได้",icon:ClipboardList,href:"/resident/bulletin"},
 {title:"ทำเนียบผู้รับเหมา",desc:"ช่างและบริการที่ลูกบ้านแนะนำ",icon:HardHat,href:"/resident/contractors"},
 {title:"การแจ้งเตือน",desc:"รถลูกบ้านและผู้มาติดต่อ",icon:BellRing,href:"/resident/notifications"},
 {title:"ค่าใช้จ่าย",desc:"ตรวจสอบค่าส่วนกลางและยอดค้าง",icon:ReceiptText,href:"/resident/bills"},
 {title:"ชำระเงิน",desc:"ดูรายการชำระและใบเสร็จ",icon:CreditCard,href:"/resident/payments"},
 {title:"พัสดุ",desc:"ติดตามพัสดุที่สำนักงานรับไว้",icon:Package,href:"/resident/packages"},
 {title:"จองส่วนกลาง",desc:"จองพื้นที่ส่วนกลางของหมู่บ้าน",icon:Dumbbell,href:"/resident/bookings"},
 {title:"แจ้งซ่อม",desc:"แจ้งปัญหาและติดตามงาน",icon:Wrench,href:"/resident/maintenance"},
 {title:"ข้อมูลรถ",desc:"ทะเบียนรถของสมาชิกบ้าน",icon:Car,href:"/resident/vehicles"},
 {title:"ผู้มาติดต่อ",desc:"แจ้งแขกหรือผู้มาติดต่อ",icon:Users,href:"/resident/visitors"},
 {title:"แจ้งเหตุฉุกเฉิน",desc:"ช่องทางติดต่อเร่งด่วน",icon:Siren,href:"/resident/emergency"},
 {title:"สมุดโทรศัพท์",desc:"เบอร์ติดต่อสำคัญ",icon:Phone,href:"/resident/contacts"},
 {title:"ระเบียบหมู่บ้าน",desc:"อ่านข้อบังคับและประกาศ",icon:FileText,href:"/resident/rules"},
 {title:"ข้อมูลสำนักงาน",desc:"ข้อมูลสำนักงานหมู่บ้าน",icon:UserRound,href:"/resident/office"}
] as const;
