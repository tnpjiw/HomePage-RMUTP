import { Component } from '@angular/core';

type SidebarLink = {
  label: string;
  icon: string;
  active?: boolean;
};

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly classes = {
    card: 'overflow-hidden rounded-[10px] border border-[#e6e0f3] bg-white shadow-[0_6px_18px_rgba(63,31,126,0.08)]',
    title: 'flex min-h-11 items-center bg-gradient-to-r from-[#4b16b4] to-[#7f3fe0] px-4 font-bold text-white',
    link: 'flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-[15px] font-medium text-[#323955] transition-colors hover:bg-[#f6f2ff] hover:text-[#4b16b4]',
    activeLink: 'flex items-center gap-3 rounded-lg bg-[#f6f2ff] px-2.5 py-2.5 text-[15px] font-medium text-[#4b16b4]',
    icon: 'material-icons text-[21px] text-[#4b5879]',
    activeIcon: 'material-icons text-[21px] text-[#4b16b4]',
    callCard: 'flex items-center gap-4 rounded-[10px] border border-[#e6e0f3] bg-gradient-to-br from-[#fbf9ff] to-[#f1eaff] px-[18px] py-[22px] shadow-[0_6px_18px_rgba(63,31,126,0.08)]',
  };

  protected readonly mainMenu: SidebarLink[] = [
    { label: 'หน้าหลัก', icon: 'home', active: true },
    { label: 'ขั้นตอนการขอเอกสารออนไลน์', icon: 'menu_book' },
    { label: 'ขั้นตอนการขอเอกสารด้วยตนเอง(Walk-in)', icon: 'menu_book' },
    { label: 'ค้นหารายวิชาที่เปิดสอน', icon: 'date_range' },
    { label: 'ตารางเรียนนักศึกษา', icon: 'calendar_month' },
    { label: 'ตารางการใช้ห้องเรียน', icon: 'calendar_month' },
    { label: 'หลักสูตรที่เปิดสอน', icon: 'school' },
    { label: 'คำถามที่พบบ่อย', icon: 'fact_check' },
    { label: 'แนะนำหน่วยงาน', icon: 'star_border' },
    { label: 'Download แบบฟอร์ม', icon: 'description' },
    { label: 'e-Thesis/IS RMUTP(เฉพาะ ป.โท/ป.เอก)', icon: 'description' },
    { label: 'ระบบรับสมัครนักศึกษาใหม่', icon: 'school' },
    { label: 'ตรวจสอบนักศึกษา', icon: 'school' },   
    { label: 'ติดต่อเรา', icon: 'contact_support' },
  ];

  protected readonly guides: SidebarLink[] = [
    { label: 'คู่มือนักศึกษา', icon: 'article' },
    { label: 'คู่มือการลงทะเบียน', icon: 'article' },
    { label: 'คู่มือการชำระเงิน', icon: 'article' },
  ];
}
