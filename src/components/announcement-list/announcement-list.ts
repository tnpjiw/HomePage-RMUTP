import { Component } from '@angular/core';

type Announcement = {
  title: string;
  description?: string;
  bullets?: string[];
  link?: string;
  image?: {
    src: string;
    alt: string;
  };
  author?: string;
  date?: string;
  highlight?: string;
};

@Component({
  selector: 'app-announcement-list',
  imports: [],
  templateUrl: './announcement-list.html',
})
export class AnnouncementList {
  protected readonly classes = {
    card: 'self-start overflow-hidden rounded-[10px] border border-[#e6e0f3] bg-white shadow-[0_6px_18px_rgba(63,31,126,0.08)]',
    title: 'flex min-h-11 items-center gap-2.5 bg-gradient-to-r from-[#4b16b4] to-[#7f3fe0] px-4 font-bold text-white',
    item: 'border-b border-[#e6e0f3] px-[18px] py-3',
    lastItem: 'px-[18px] py-3',
    itemTitle: 'mb-1.5 text-[15px] font-bold leading-snug text-[#1b1591]',
    paragraph: 'mb-1.5 text-[13px] leading-relaxed text-[#1d2742]',
    list: 'mb-2 ml-6 list-disc text-[13px] leading-relaxed text-[#1d2742]',
    meta: 'flex flex-wrap gap-4 text-xs text-[#79829c]',
    author: 'text-[#ff7a00]',
    banner: 'block max-h-32 w-full rounded-lg border border-[#e6e0f3] object-cover',
  };

  protected readonly announcements: Announcement[] = [
    {
      title: '1. แจ้งการใช้ RMUTP PORTAL แทนระบบเก่า',
      highlight: '(สำหรับผู้ใช้เดิม)',
      description: 'เพื่อความสะดวกในการใช้งานระบบให้ดียิ่งขึ้น ระบบเดิมจะถูกปรับปรุงและย้ายมายังระบบใหม่',
      link: 'https://portal.rmutp.ac.th/about',
      author: 'สำนักส่งเสริมวิชาการและงานทะเบียน',
      date: '5 กุมภาพันธ์ 2568',
    },
    {
      title: '2. ปฏิทินการศึกษา ประจำปีการศึกษา 2568',
      bullets: [
        'กำหนดวันเปิดภาคการศึกษา ประจำปีการศึกษา 2568 ระดับปริญญาเอก ปริญญาโท และปริญญาตรี',
        'ปฏิทินการศึกษา 2568 ระดับประกาศนียบัตรวิชาชีพ (ปวช.)',
        'ปฏิทินการศึกษา 2568 ระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.) ระบบทวิภาคี',
        'ปฏิทินการศึกษา ระดับปริญญาตรี สำหรับนักศึกษาปีการศึกษา 2568',
        'Doctoral/Master/Bachelor Degree Calendar of 2025 Academic Year',
      ],
      author: 'สำนักส่งเสริมวิชาการและงานทะเบียน',
      date: '5 มกราคม 2568',
    },
    {
      title: '3. ปฏิทินการศึกษา ประจำปีการศึกษา 2568',
      bullets: [
        'กำหนดวันเปิดภาคการศึกษา ประจำปีการศึกษา 2568 ระดับปริญญาเอก ปริญญาโท และปริญญาตรี',
        'ปฏิทินการศึกษา 2568 ระดับปริญญาตรี สำหรับนักศึกษาระบบสะสมผลการเรียน',
        'ปฏิทินการศึกษา ระดับประกาศนียบัตรวิชาชีพ และระดับปริญญาโท ปีการศึกษา 2568',
        'ปฏิทินการศึกษา ระดับปริญญาตรี สำหรับนักศึกษาปีการศึกษา 2568 / 2567',
        'Doctoral/Master/Bachelor Degree Calendar of 2025 Academic Year',
      ],
      author: 'งานวิชาการ',
      date: '5 มกราคม 2568',
    },
    {
      title: '4. ThaiD เข้าใช้งานระบบ',
      image: {
        src: '/assets/ThaiD-ระบบบริการการศึกษา.png',
        alt: 'ขั้นตอนเข้าใช้งานด้วย ThaiD',
      },
    },
    {
      title: '5. อีเมลกลาง Email @rmutp.ac.th สำหรับนักศึกษา',
      description: 'นักศึกษาสามารถใช้ Email @rmutp.ac.th สำหรับใช้งานระบบสารสนเทศต่าง ๆ ได้ที่เมนูบริการ',
      author: 'สำนักวิทยบริการและเทคโนโลยีสารสนเทศ',
      date: '20 พฤษภาคม 2564',
    },
    {
      title: '6. ห้องเรียนออนไลน์ ClassCode สำหรับคลาสเรียนออนไลน์',
      description: 'นักศึกษาสามารถเข้า ClassCode เพื่อใช้งานคลาสเรียนออนไลน์ได้ผ่านบริการ Google Classroom',
      author: 'ศูนย์เทคโนโลยีดิจิทัลเพื่อการเรียนรู้',
      date: '20 พฤษภาคม 2564',
    },
  ];
}
