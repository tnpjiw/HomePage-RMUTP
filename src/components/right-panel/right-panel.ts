import { Component } from '@angular/core';

type NewsItem = {
  title: string;
  description: string;
  date: string;
};

type CalendarItem = {
  title: string;
  dayLabel: string;
  dateNumber: string;
  month: string;
};

type ContactItem = {
  icon: string;
  text: string;
};

@Component({
  selector: 'app-right-panel',
  imports: [],
  templateUrl: './right-panel.html',
})
export class RightPanel {
  protected readonly classes = {
    panel: 'overflow-hidden rounded-[10px] border border-[#e6e0f3] bg-white shadow-[0_6px_18px_rgba(63,31,126,0.08)]',
    title: 'flex min-h-11 items-center justify-between bg-gradient-to-r from-[#4b16b4] to-[#7f3fe0] px-4 font-bold text-white',
    titleNoAction: 'flex min-h-11 items-center bg-gradient-to-r from-[#4b16b4] to-[#7f3fe0] px-4 font-bold text-white',
    action: 'rounded-full bg-white/20 px-2.5 py-1 text-xs',
    newsItem: 'grid grid-cols-[46px_1fr] gap-3 border-b border-[#e6e0f3] p-3.5',
    newsLastItem: 'grid grid-cols-[46px_1fr] gap-3 p-3.5',
    calendarItem: 'grid grid-cols-[36px_1fr_84px] items-center gap-3 border-b border-[#e6e0f3] p-3.5',
    calendarLastItem: 'grid grid-cols-[36px_1fr_84px] items-center gap-3 p-3.5',
    icon: 'material-icons grid h-[46px] w-[46px] place-items-center rounded-lg bg-[#f6f2ff] text-[#4b16b4]',
    smallIcon: 'material-icons grid h-[30px] w-[30px] place-items-center rounded-lg bg-[#f6f2ff] text-[19px] text-[#4b16b4]',
    itemTitle: 'mb-1 text-sm font-bold leading-snug text-[#20284b]',
    itemText: 'mb-1 text-xs leading-relaxed text-[#66708f]',
    itemDate: 'text-xs text-[#66708f]',
    calendarTime: 'flex flex-col items-center text-center text-xs text-[#66708f]',
    dateNumber: 'text-lg leading-none text-[#ff7a00]',
    contactList: 'flex flex-col gap-3.5 px-4 py-3.5 text-[13px] leading-relaxed text-[#414a68]',
    contactItem: 'grid grid-cols-[26px_1fr] gap-2.5',
    contactIcon: 'material-icons text-xl text-[#7f3fe0]',
  };

  protected readonly newsItems: NewsItem[] = [
    {
      title: 'เปิดลงทะเบียนเรียน ภาคเรียนที่ 1/2569',
      description: 'นักศึกษาสามารถลงทะเบียนเรียนผ่านระบบได้แล้ววันนี้',
      date: '25 พฤษภาคม 2569',
    },
    {
      title: 'ประกาศรายชื่อผู้มีสิทธิ์รับทุนการศึกษา',
      description: 'ประจำปีการศึกษา 2569',
      date: '24 พฤษภาคม 2569',
    },
    {
      title: 'แจ้งปิดปรับปรุงระบบชั่วคราว',
      description: 'ในวันเสาร์ที่ 31 พฤษภาคม 2569 เวลา 22:00 - 02:00 น.',
      date: '23 พฤษภาคม 2569',
    },
  ];

  protected readonly calendarItems: CalendarItem[] = [
    { title: 'เปิดภาคการศึกษา 1/2569', dayLabel: 'จันทร์', dateNumber: '19', month: 'พฤษภาคม 2569' },
    { title: 'วันสุดท้ายของการเพิ่ม-ถอนรายวิชา', dayLabel: 'อาทิตย์', dateNumber: '1', month: 'มิถุนายน 2569' },
    { title: 'สอบกลางภาค', dayLabel: 'จันทร์ - ศุกร์', dateNumber: '14 - 18', month: 'กรกฎาคม 2569' },
    { title: 'สอบปลายภาค', dayLabel: 'จันทร์ - ศุกร์', dateNumber: '11 - 15', month: 'สิงหาคม 2569' },
  ];

  protected readonly contactItems: ContactItem[] = [
    { icon: 'phone', text: 'สำนักส่งเสริมวิชาการและงานทะเบียน\n02 665 3777 ต่อ 6620' },
    { icon: 'mail', text: 'regis_office@rmutp.ac.th' },
    { icon: 'public', text: 'https://reg.rmutp.ac.th' },
    { icon: 'location_on', text: 'ชั้น 2 อาคารสำนักนายอธิการบดี' },
  ];
}
