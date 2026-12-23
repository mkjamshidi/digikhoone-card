/**
 * تنظیمات اصلی کارت هوشمند فروشگاه دیجیخونه (Digikhoone)
 * برای تغییر هر مورد، کافی‌ست این فایل را ویرایش کنید یا از صفحه studio.html خروجی بگیرید.
 */
window.DIGIKHOONE_CONFIG = {
  brand: {
    name: 'دیجیخونه',
    nameEn: 'DIGIKHOONE',
    tagline: 'تجربه خرید هوشمند، سریع و مطمئن',
    bio: 'انتخابی متفاوت برای خانه و سبک زندگی مدرن — با ضمانت اصالت، ارسال سریع و پشتیبانی مستقیم در کنار شما هستیم.',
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
    whatsappMessage: 'سلام، از طریق کارت هوشمند QR فروشگاه دیجیخونه پیام می‌دم.',
    address: 'تهران — برای ثبت آدرس دقیق فروشگاه و لوکیشن، config.js یا studio.html را ویرایش کنید.',
    addressNote: 'قبل از مراجعه حضوری می‌توانید تلفنی هماهنگ کنید.',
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
    videoTitle: 'معرفی کوتاه دیجیخونه',
    videoSubtitle: 'نگاهی سریع به فضای فروشگاه و محصولات منتخب',
    slideDurationMs: 5200,
    slides: [
      {
        image: 'assets/hero.jpg',
        badge: 'خوش آمدید',
        title: 'دیجیخونه؛ خانه انتخاب‌های هوشمند',
        subtitle: 'کیفیت مطمئن، مشاوره واقعی و خریدی که از همان لحظه اول حس خوب می‌دهد.',
        detailTitle: 'درباره تجربه خرید در دیجیخونه',
        detailText: 'ما در دیجیخونه محصولات منتخب را با حساسیت بالا بررسی می‌کنیم تا با خیال راحت، سریع و با قیمت منصفانه انتخاب کنید. برای مشاوره رایگان کافی‌ست همین الان تماس بگیرید یا در واتساپ پیام بدهید.',
        ctaLabel: 'مشاهده جزئیات',
      },
      {
        image: 'assets/craft.jpg',
        badge: 'منتخب هفته',
        title: 'مجموعه‌ای خاص با ضمانت اصالت',
        subtitle: 'از پرطرفدارترین محصولات تا هدیه‌های ماندگار، آماده ارسال به سراسر کشور.',
        detailTitle: 'تضمین اصالت و انتخاب مطمئن',
        detailText: 'تمامی سفارش‌ها پیش از ارسال کنترل کیفیت می‌شوند. برای استعلام موجودی و قیمت روز محصولات می‌توانید مستقیماً به وب‌سایت digikhoone.ir سر بزنید یا با شماره 021-22315757 تماس بگیرید.',
        ctaLabel: 'استعلام و خرید',
      },
      {
        image: 'assets/wrap.jpg',
        badge: 'ارسال ویژه',
        title: 'بسته‌بندی شیک و تحویل سریع',
        subtitle: 'هر سفارش مثل یک هدیه ارزشمند، با دقت و امنیت کامل به دستتان می‌رسد.',
        detailTitle: 'ارسال سریع و پشتیبانی بعد از خرید',
        detailText: 'با ثبت شماره دیجیخونه در مخاطبین گوشی، هر زمان نیاز به راهنمایی، پیگیری سفارش یا اطلاع از تخفیف‌های جدید داشتید فقط با یک لمس در دسترس شما هستیم.',
        ctaLabel: 'اطلاعات ارسال',
      },
    ],
  },

  offer: {
    enabled: true,
    badge: 'هدیه اسکن QR کد',
    title: 'کد خوش‌آمدگویی ویژه مشتریان حضوری',
    description: 'هنگام خرید از فروشگاه یا ثبت سفارش آنلاین این کد را اعلام کنید.',
    code: 'DIGIKHOONE',
  },

  perks: [
    { icon: 'shield', title: 'ضمانت اصالت', desc: 'بررسی و تایید سلامت کالا' },
    { icon: 'truck', title: 'ارسال سریع', desc: 'بسته‌بندی امن و مطمئن' },
    { icon: 'headset', title: 'پشتیبانی واقعی', desc: 'پاسخگویی تلفنی و واتساپ' },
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
