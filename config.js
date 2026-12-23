/**
 * تنظیمات اصلی کارت هوشمند فروشگاه دیجیخونه (Digikhoone)
 * برای تغییر هر مورد، کافی‌ست این فایل را ویرایش کنید یا از صفحه studio.html خروجی بگیرید.
 */
window.DIGIKHOONE_CONFIG = {
  brand: {
    name: 'دیجیخونه',
    nameEn: 'DIGIKHOONE',
    tagline: 'گیم استور، نصب بازی پلی‌استیشن و خدمات موبایل و کامپیوتر',
    bio: 'نصب تخصصی جدیدترین بازی‌های PS4 و PS5، اکانت و لوازم جانبی، به‌همراه خدمات نرم‌افزاری و سخت‌افزاری موبایل، لپ‌تاپ و کامپیوتر.',
    monogram: 'دخ',
    logoUrl: '', // اختیاری: مسیر یا آدرس لوگوی اختصاصی (مثلاً 'assets/logo.png')
    verified: true,
    primaryUrl: 'https://mkjamshidi.github.io/digikhoone-card/',
    theme: 'obsidian', // 'obsidian' | 'sand' | 'emerald' | 'navy'
  },

  contact: {
    landline: '02122315757',
    landlineDisplay: '021-22315757',
    mobile: '09194200034',
    mobileDisplay: '0919-420-0034',
    email: '', // اختیاری: مثلاً info@digikhoone.ir
    whatsappMessage: 'سلام، برای استعلام نصب بازی پلی‌استیشن یا خدمات موبایل و کامپیوتر از طریق QR کد دیجیخونه پیام می‌دم.',
    address: 'تهران — برای ثبت آدرس دقیق فروشگاه و لوکیشن، config.js یا studio.html را ویرایش کنید.',
    addressNote: 'برای تحویل کنسول، موبایل یا سیستم می‌توانید پیش از مراجعه تلفنی هماهنگ کنید.',
    mapLinks: {
      google: '', // اختیاری: لینک گوگل مپ
      neshan: '', // اختیاری: لینک نشان
      balad: '',  // اختیاری: لینک بلد
    },
  },

  websites: [
    {
      id: 'ir',
      label: 'وب‌سایت اصلی دیجیخونه',
      url: 'https://digikhoone.ir',
      display: 'digikhoone.ir',
    },
    {
      id: 'com',
      label: 'دامنه بین‌المللی دیجیخونه',
      url: 'https://digikhoone.com',
      display: 'digikhoone.com',
    },
  ],

  // حالت نمایش بخش جذاب بالای صفحه: 'slider' یا 'video'
  media: {
    mode: 'slider',
    videoUrl: '', // اختیاری: لینک مستقیم فایل MP4 یا WebM برای پخش سینمایی
    videoPoster: 'assets/hero.jpg',
    videoTitle: 'معرفی کوتاه گیم استور دیجیخونه',
    videoSubtitle: 'نصب تخصصی بازی‌های پلی‌استیشن، خدمات موبایل و کامپیوتر',
    slideDurationMs: 5200,
    slides: [
      {
        image: 'assets/hero.jpg?v=2',
        badge: 'گیم استور تخصصی',
        title: 'نصب بازی‌های PS4 و PS5 با تحویل سریع',
        subtitle: 'آرشیو کامل بازی‌های روز، اکانت‌های قانونی و سرویس تخصصی کنسول در دیجیخونه.',
        detailTitle: 'خدمات تخصصی پلی‌استیشن و گیم استور',
        detailText: 'در دیجیخونه می‌توانید جدیدترین بازی‌های PS4 و PS5 را به‌صورت تخصصی، سریع و با خیال راحت روی کنسول خود نصب کنید. همچنین برای مشاوره خرید کنسول، دسته، اکانت قانونی و سرویس‌های جانبی در تماس و واتساپ پاسخگوی شما هستیم.',
        ctaLabel: 'لیست و استعلام بازی',
      },
      {
        image: 'assets/craft.jpg?v=2',
        badge: 'خدمات موبایل',
        title: 'تعمیرات، نرم‌افزار و لوازم جانبی موبایل',
        subtitle: 'انتقال اطلاعات، تنظیمات تخصصی، عیب‌یابی و اکسسوری‌های باکیفیت برای گوشی شما.',
        detailTitle: 'خدمات کامل موبایل در دیجیخونه',
        detailText: 'از راه‌اندازی گوشی جدید، انتقال کامل اطلاعات، رفع مشکلات نرم‌افزاری و به‌روزرسانی گرفته تا تهیه شارژر، کابل، گلس و لوازم جانبی مطمئن. برای اطلاع از موجودی و زمان انجام کار با شماره 021-22315757 تماس بگیرید.',
        ctaLabel: 'استعلام خدمات موبایل',
      },
      {
        image: 'assets/wrap.jpg?v=2',
        badge: 'خدمات کامپیوتر',
        title: 'اسمبل، ارتقا و سرویس تخصصی PC و لپ‌تاپ',
        subtitle: 'نصب ویندوز و درایور، ارتقای SSD و رم، عیب‌یابی سخت‌افزار و سیستم‌های گیمینگ.',
        detailTitle: 'خدمات تخصصی کامپیوتر و سیستم گیمینگ',
        detailText: 'چه برای کار حرفه‌ای و چه برای گیمینگ، تیم دیجیخونه کنار شماست؛ از مشاوره خرید و اسمبل سیستم گرفته تا ارتقا، سرویس دوره‌ای و رفع ایرادات نرم‌افزاری و سخت‌افزاری.',
        ctaLabel: 'مشاوره سیستم و PC',
      },
    ],
  },

  offer: {
    enabled: true,
    badge: 'آفر ویژه اسکن QR کد',
    title: 'تخفیف خوش‌آمدگویی برای نصب بازی و خدمات',
    description: 'موقع سفارش نصب بازی پلی‌استیشن یا خدمات موبایل و کامپیوتر این کد را اعلام کنید.',
    code: 'DIGIKHOONE',
  },

  perks: [
    { icon: 'gamepad', title: 'پلی‌استیشن', desc: 'نصب تخصصی بازی و گیم استور' },
    { icon: 'mobile', title: 'خدمات موبایل', desc: 'نرم‌افزار، سرویس و جانبی' },
    { icon: 'monitor', title: 'کامپیوتر و PC', desc: 'اسمبل، ارتقا و تعمیرات' },
  ],

  // پلتفرم‌های اجتماعی (enabled: false باعث مخفی شدن کارت می‌شود)
  socials: [
    {
      id: 'instagram',
      name: 'اینستاگرام',
      handle: '@digikhoone',
      url: 'https://instagram.com/digikhoone',
      enabled: true,
    },
    {
      id: 'whatsapp',
      name: 'واتساپ',
      handle: '0919-420-0034',
      url: 'https://wa.me/989194200034',
      enabled: true,
    },
    {
      id: 'telegram',
      name: 'تلگرام',
      handle: '@digikhoone',
      url: 'https://t.me/digikhoone',
      enabled: true,
    },
    {
      id: 'eitaa',
      name: 'ایتا',
      handle: '@digikhoone',
      url: 'https://eitaa.com/digikhoone',
      enabled: true,
    },
    {
      id: 'rubika',
      name: 'روبیکا',
      handle: '@digikhoone',
      url: 'https://rubika.ir/digikhoone',
      enabled: false,
    },
    {
      id: 'bale',
      name: 'بله',
      handle: '@digikhoone',
      url: 'https://ble.ir/digikhoone',
      enabled: false,
    },
    {
      id: 'aparat',
      name: 'آپارات',
      handle: 'digikhoone',
      url: 'https://www.aparat.com/digikhoone',
      enabled: false,
    },
    {
      id: 'youtube',
      name: 'یوتیوب',
      handle: '@digikhoone',
      url: 'https://youtube.com/@digikhoone',
      enabled: false,
    },
  ],

  // ساعات کاری به وقت تهران (۰ = یکشنبه ... ۶ = شنبه در جاوااسکریپت)
  hours: [
    { day: 'شنبه', jsDay: 6, open: '09:30', close: '21:00', closed: false },
    { day: 'یکشنبه', jsDay: 0, open: '09:30', close: '21:00', closed: false },
    { day: 'دوشنبه', jsDay: 1, open: '09:30', close: '21:00', closed: false },
    { day: 'سه‌شنبه', jsDay: 2, open: '09:30', close: '21:00', closed: false },
    { day: 'چهارشنبه', jsDay: 3, open: '09:30', close: '21:00', closed: false },
    { day: 'پنج‌شنبه', jsDay: 4, open: '09:30', close: '20:00', closed: false },
    { day: 'جمعه', jsDay: 5, open: '00:00', close: '00:00', closed: true },
  ],

  // آیا دکمه کوچک ورود به استودیو ویرایش در فوتر نمایش داده شود؟
  showStudioLink: true,
};
