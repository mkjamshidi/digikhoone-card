/**
 * Digikhoone Smart QR Card — Interactive runtime
 */
(function () {
  'use strict';

  const cfg = window.DIGIKHOONE_CONFIG;
  if (!cfg) return;

  const ICONS = {
    phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    mobile: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    sms: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    save: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>`,
    share: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    qr: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M20 14v3h-1"/><path d="M14 20h6"/></svg>`,
    copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    verified: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 2.2 3.2-.4 1 3.1 2.9 1.6-1 3.1 1 3.1-2.9 1.6-1 3.1-3.2-.4L12 22l-2.4-2.2-3.2.4-1-3.1-2.9-1.6 1-3.1-1-3.1 2.9-1.6 1-3.1 3.2.4L12 2zm-1.1 13.6l5.3-5.3-1.4-1.4-3.9 3.9-1.8-1.8-1.4 1.4 3.2 3.2z"/></svg>`,
    globe: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    mapPin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    chevronDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    close: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    sparkle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z"/></svg>`,
    shield: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
    gamepad: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="5"/></svg>`,
    monitor: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    truck: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
    headset: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    play: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    pause: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
    mute: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
    volume: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    sliders: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
    // Brand icons
    instagram: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    whatsapp: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    telegram: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
    eitaa: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8c-1.8 0-3.5-.6-4.8-1.6L4 20l1.1-3.6A7.9 7.9 0 0 1 4 12z"/><path d="M9 12c1.2-2.2 4.8-2.2 6 0-1.2 2.2-4.8 2.2-6 0z"/></svg>`,
    rubika: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><polygon points="12 7 16.5 9.5 16.5 14.5 12 17 7.5 14.5 7.5 9.5 12 7"/></svg>`,
    bale: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-8.5 8.5H4l1.8-4.5A8.5 8.5 0 1 1 21 12z"/><path d="m8.5 12.5 2.5 2.5 4.8-5"/></svg>`,
    aparat: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1.4"/><circle cx="16" cy="12" r="1.4"/><circle cx="12" cy="16" r="1.4"/><circle cx="8" cy="12" r="1.4"/></svg>`,
    youtube: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none"/></svg>`,
  };

  function el(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[m]));
  }

  function formatIntlPhone(num) {
    const d = String(num || '').replace(/\D/g, '');
    if (d.startsWith('0')) return '+98' + d.slice(1);
    if (d.startsWith('98')) return '+' + d;
    return d ? '+' + d : '';
  }

  function toFaDigits(str) {
    return String(str).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  }

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const t = el('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  // Golden sparkle burst on Save Contact
  function fireSparkles(originEl) {
    const rect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#d9b26f', '#f7e1a8', '#b88e47', '#ffffff', '#4cc38a'];
    for (let i = 0; i < 18; i++) {
      const sp = document.createElement('span');
      sp.className = 'spark';
      const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.35;
      const dist = 54 + Math.random() * 88;
      sp.style.left = cx + 'px';
      sp.style.top = cy + 'px';
      sp.style.background = colors[i % colors.length];
      sp.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      sp.style.setProperty('--ty', `${Math.sin(angle) * dist - 28}px`);
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 900);
    }
  }

  async function copyText(text, btn, toastMsg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (btn) {
      const prev = btn.innerHTML;
      btn.classList.add('copied');
      btn.innerHTML = ICONS.check + (btn.dataset.keepLabel ? ` <span>کپی شد</span>` : '');
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = prev;
      }, 1600);
    }
    if (toastMsg) showToast(toastMsg);
  }

  // Theme management
  function applyTheme(theme) {
    const allowed = ['obsidian', 'sand', 'emerald', 'navy'];
    const t = allowed.includes(theme) ? theme : 'obsidian';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('dk_theme', t); } catch {}
    document.querySelectorAll('.theme-dot').forEach((d) => {
      d.classList.toggle('active', d.dataset.setTheme === t);
    });
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const map = { obsidian: '#0c0a08', sand: '#f4efe8', emerald: '#0b1613', navy: '#f3f5f8' };
      metaTheme.setAttribute('content', map[t]);
    }
    renderQRModalSVG();
  }

  // Build UTF-8 vCard 3.0
  function buildVCard() {
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN;CHARSET=UTF-8:${cfg.brand.name} (${cfg.brand.nameEn})`,
      `N;CHARSET=UTF-8:${cfg.brand.name};;;;`,
      `ORG;CHARSET=UTF-8:${cfg.brand.name} - ${cfg.brand.nameEn}`,
      `TITLE;CHARSET=UTF-8:${cfg.brand.tagline}`,
    ];
    if (cfg.contact.mobile) {
      lines.push(`TEL;TYPE=CELL,VOICE:${formatIntlPhone(cfg.contact.mobile)}`);
    }
    if (cfg.contact.landline) {
      lines.push(`TEL;TYPE=WORK,VOICE:${formatIntlPhone(cfg.contact.landline)}`);
    }
    if (cfg.contact.email) {
      lines.push(`EMAIL;TYPE=WORK:${cfg.contact.email}`);
    }
    (cfg.websites || []).forEach((w) => {
      if (w.url) lines.push(`URL:${w.url}`);
    });
    if (cfg.contact.address && !cfg.contact.address.includes('studio.html')) {
      lines.push(`ADR;TYPE=WORK;CHARSET=UTF-8:;;${cfg.contact.address};;;;`);
    }
    const activeSocials = (cfg.socials || []).filter((s) => s.enabled && s.url).map((s) => `${s.name}: ${s.handle}`);
    const noteParts = [cfg.brand.tagline, ...activeSocials];
    lines.push(`NOTE;CHARSET=UTF-8:${noteParts.join(' | ')}`);
    lines.push('END:VCARD');
    return lines.join('\r\n');
  }

  function downloadVCard(originBtn) {
    const vcf = buildVCard();
    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'digikhoone-contact.vcf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    fireSparkles(originBtn);
    showToast('فایل مخاطب دیجیخونه آماده شد — برای ذخیره باز کنید');
  }

  // Tehran live business hours status
  function getTehranTimeInfo() {
    try {
      const now = new Date();
      const fmtDay = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tehran', weekday: 'short' }).format(now);
      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const fmtHour = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
      const [hh, mm] = fmtHour.split(':').map(Number);
      return { jsDay: dayMap[fmtDay] ?? now.getDay(), mins: hh * 60 + mm };
    } catch {
      const now = new Date();
      return { jsDay: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function toMins(t) {
    const [h, m] = String(t || '00:00').split(':').map(Number);
    return h * 60 + m;
  }

  function renderStatusAndHours() {
    const { jsDay, mins } = getTehranTimeInfo();
    const hours = cfg.hours || [];
    const today = hours.find((h) => h.jsDay === jsDay);
    const dot = el('statusDot');
    const txt = el('statusText');
    let isOpen = false;
    let label = 'پاسخگویی هوشمند دیجیخونه';

    if (today) {
      if (today.closed) {
        label = 'امروز تعطیل است';
      } else {
        const o = toMins(today.open);
        const c = toMins(today.close);
        if (mins >= o && mins < c) {
          isOpen = true;
          label = `باز است • تا ${toFaDigits(today.close)}`;
        } else if (mins < o) {
          label = `بسته • شروع ${toFaDigits(today.open)}`;
        } else {
          label = 'پایان ساعت کاری امروز';
        }
      }
    }
    if (dot) dot.classList.toggle('closed', !isOpen);
    if (txt) txt.textContent = label;

    const list = el('hoursList');
    if (list) {
      list.innerHTML = hours.map((h) => {
        const active = h.jsDay === jsDay ? ' today' : '';
        const val = h.closed ? 'تعطیل' : `${toFaDigits(h.open)} تا ${toFaDigits(h.close)}`;
        return `<div class="hour-item${active}"><span>${escapeHtml(h.day)}${active ? ' (امروز)' : ''}</span><span class="ltr">${val}</span></div>`;
      }).join('');
    }
  }

  // Hero Slider & Video State
  let currentSlide = 0;
  let slideStartTs = 0;
  let slideElapsed = 0;
  let isPaused = false;
  let rafId = null;
  let currentMediaMode = (cfg.media && cfg.media.mode === 'video' && cfg.media.videoUrl) ? 'video' : 'slider';

  function getSlides() {
    return (cfg.media && Array.isArray(cfg.media.slides) && cfg.media.slides.length) ? cfg.media.slides : [];
  }

  function renderHeroMedia() {
    const slides = getSlides();
    const layer = el('heroMediaLayer');
    const bars = el('storyBars');
    const modeSwitch = el('mediaModeSwitch');
    const videoEl = el('heroVideo');
    const videoControls = el('videoControls');

    if (cfg.media && cfg.media.videoUrl) {
      modeSwitch.style.display = 'inline-flex';
      modeSwitch.querySelectorAll('button').forEach((b) => {
        b.classList.toggle('active', b.dataset.mode === currentMediaMode);
      });
    } else {
      modeSwitch.style.display = 'none';
    }

    if (currentMediaMode === 'video' && cfg.media && cfg.media.videoUrl) {
      bars.style.display = 'none';
      el('tapZones').style.display = 'none';
      layer.style.display = 'none';
      videoEl.style.display = 'block';
      videoControls.style.display = 'inline-flex';
      if (videoEl.getAttribute('src') !== cfg.media.videoUrl) {
        videoEl.src = cfg.media.videoUrl;
        videoEl.poster = cfg.media.videoPoster || '';
      }
      videoEl.play().catch(() => {});
      updateCaptionForVideo();
      cancelAnimationFrame(rafId);
      return;
    }

    // Slider mode
    videoEl.pause();
    videoEl.style.display = 'none';
    videoControls.style.display = 'none';
    layer.style.display = 'block';
    bars.style.display = 'flex';
    el('tapZones').style.display = 'flex';

    layer.innerHTML = slides.map((s, idx) => `
      <div class="hero-slide${idx === currentSlide ? ' active' : ''}" data-slide="${idx}">
        <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.title)}" loading="eager" decoding="async" />
      </div>
    `).join('');

    bars.innerHTML = slides.map((_, idx) => `
      <div class="story-bar${idx < currentSlide ? ' done' : ''}">
        <div class="story-bar-fill" id="barFill_${idx}"></div>
      </div>
    `).join('');

    updateCaption(currentSlide, false);
    restartSlideTimer();
  }

  function updateCaptionForVideo() {
    el('slideKicker').textContent = 'ویدیوی معرفی';
    el('slideTitle').textContent = cfg.media.videoTitle || cfg.brand.name;
    el('slideSubtitle').textContent = cfg.media.videoSubtitle || cfg.brand.tagline;
    el('slideCounter').textContent = 'MP4';
    el('slideCtaBtn').style.display = 'none';
  }

  function updateCaption(idx, animate) {
    const slides = getSlides();
    const s = slides[idx];
    if (!s) return;
    const cap = el('heroCaption');
    const apply = () => {
      el('slideKicker').textContent = s.badge || 'دیجیخونه';
      el('slideTitle').textContent = s.title || '';
      el('slideSubtitle').textContent = s.subtitle || '';
      el('slideCounter').textContent = `${toFaDigits(idx + 1)} / ${toFaDigits(slides.length)}`;
      const btn = el('slideCtaBtn');
      if (s.detailText) {
        btn.style.display = 'inline-flex';
        btn.innerHTML = `<span>${escapeHtml(s.ctaLabel || 'مشاهده جزئیات')}</span>${ICONS.arrowLeft}`;
      } else {
        btn.style.display = 'none';
      }
      cap.classList.remove('swapping');
    };
    if (animate) {
      cap.classList.add('swapping');
      setTimeout(apply, 180);
    } else {
      apply();
    }
  }

  function goToSlide(idx) {
    const slides = getSlides();
    if (!slides.length) return;
    currentSlide = (idx + slides.length) % slides.length;
    document.querySelectorAll('.hero-slide').forEach((s, i) => {
      s.classList.toggle('active', i === currentSlide);
      if (i === currentSlide) {
        const img = s.querySelector('img');
        if (img) {
          img.style.animation = 'none';
          void img.offsetWidth;
          img.style.animation = '';
        }
      }
    });
    document.querySelectorAll('.story-bar').forEach((b, i) => {
      b.classList.toggle('done', i < currentSlide);
      const fill = b.querySelector('.story-bar-fill');
      if (fill) fill.style.width = i < currentSlide ? '100%' : '0%';
    });
    updateCaption(currentSlide, true);
    restartSlideTimer();
  }

  function restartSlideTimer() {
    cancelAnimationFrame(rafId);
    slideElapsed = 0;
    slideStartTs = performance.now();
    tickSlide();
  }

  function tickSlide() {
    if (currentMediaMode !== 'slider') return;
    const duration = (cfg.media && cfg.media.slideDurationMs) || 5200;
    const fill = el(`barFill_${currentSlide}`);
    if (!isPaused) {
      const now = performance.now();
      const total = slideElapsed + (now - slideStartTs);
      const pct = Math.min(100, (total / duration) * 100);
      if (fill) fill.style.width = pct + '%';
      if (total >= duration) {
        goToSlide(currentSlide + 1);
        return;
      }
    }
    rafId = requestAnimationFrame(tickSlide);
  }

  function setPaused(val) {
    if (isPaused === val) return;
    isPaused = val;
    const activeSlide = document.querySelector('.hero-slide.active');
    if (activeSlide) activeSlide.classList.toggle('paused', val);
    if (val) {
      slideElapsed += performance.now() - slideStartTs;
    } else {
      slideStartTs = performance.now();
    }
  }

  // Modals
  function openModal(id) {
    const m = el(id);
    if (m) m.classList.add('open');
    setPaused(true);
  }

  function closeModal(id) {
    const m = el(id);
    if (m) m.classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open')) setPaused(false);
  }

  function renderQRModalSVG() {
    const box = el('modalQrBox');
    if (!box || !window.MiniQR) return;
    const url = cfg.brand.primaryUrl || window.location.href;
    const theme = document.documentElement.getAttribute('data-theme') || 'obsidian';
    const accentMap = { obsidian: '#b88e47', sand: '#8f5f36', emerald: '#235e4a', navy: '#163052' };
    try {
      const qr = window.MiniQR.encodeQR(url, 'H');
      box.innerHTML = window.MiniQR.renderQRSVG(qr, {
        fg: '#15120f',
        bg: '#ffffff',
        accent: accentMap[theme] || '#15120f',
        rounded: true,
        quiet: 3,
        size: 240,
        logoText: cfg.brand.monogram || 'دخ',
      });
    } catch (err) {
      box.textContent = url;
    }
  }

  async function shareCard() {
    const url = cfg.brand.primaryUrl || window.location.href;
    const data = {
      title: `${cfg.brand.name} | کارت ویزیت هوشمند`,
      text: `${cfg.brand.name} — ${cfg.brand.tagline}\n${cfg.contact.landlineDisplay} | ${cfg.contact.mobileDisplay}`,
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    copyText(url, null, 'لینک کارت هوشمند دیجیخونه کپی شد');
  }

  function renderPageContent() {
    document.title = `${cfg.brand.name} | کارت هوشمند و راه‌های ارتباطی`;
    el('brandName').textContent = cfg.brand.name;
    el('brandEn').textContent = cfg.brand.nameEn;
    el('brandTagline').textContent = cfg.brand.tagline;
    el('brandBio').textContent = cfg.brand.bio;
    el('verifiedBadge').innerHTML = cfg.brand.verified ? ICONS.verified : '';

    const crest = el('crestInner');
    if (cfg.brand.logoUrl) {
      crest.innerHTML = `<img src="${escapeHtml(cfg.brand.logoUrl)}" alt="${escapeHtml(cfg.brand.name)}" />`;
    } else {
      crest.textContent = cfg.brand.monogram || 'دخ';
    }

    // Hero buttons icons
    el('heroQrBtn').innerHTML = ICONS.qr;
    el('heroShareBtn').innerHTML = ICONS.share;
    el('saveContactBtn').innerHTML = `${ICONS.save}<span>ذخیره مخاطب در گوشی</span>`;
    el('openQrBtn').innerHTML = `${ICONS.qr}<span>کارت QR</span>`;
    el('shareLinkBtn').innerHTML = `${ICONS.share}<span>اشتراک‌گذاری</span>`;

    // Quick dock
    const waText = encodeURIComponent(cfg.contact.whatsappMessage || 'سلام');
    const waUrl = `https://wa.me/${formatIntlPhone(cfg.contact.mobile).replace('+', '')}?text=${waText}`;
    const dockItems = [
      { label: 'تماس ثابت', href: `tel:${formatIntlPhone(cfg.contact.landline)}`, icon: ICONS.phone },
      { label: 'همراه', href: `tel:${formatIntlPhone(cfg.contact.mobile)}`, icon: ICONS.mobile },
      { label: 'واتساپ', href: waUrl, icon: ICONS.whatsapp, ext: true },
      { label: 'پیامک', href: `sms:${formatIntlPhone(cfg.contact.mobile)}`, icon: ICONS.sms },
    ];
    el('quickDock').innerHTML = dockItems.map((d) => `
      <a class="dock-item" href="${escapeHtml(d.href)}"${d.ext ? ' target="_blank" rel="noopener"' : ''}>
        <span class="dock-icon">${d.icon}</span>
        <span>${d.label}</span>
      </a>
    `).join('');

    // Phones card
    const phonesHtml = [];
    if (cfg.contact.landline) {
      phonesHtml.push(`
        <div class="phone-row">
          <div class="phone-meta">
            <span class="phone-badge-icon">${ICONS.phone}</span>
            <div>
              <div class="phone-type">تلفن ثابت فروشگاه</div>
              <a class="phone-num ltr" href="tel:${formatIntlPhone(cfg.contact.landline)}">${escapeHtml(cfg.contact.landlineDisplay || cfg.contact.landline)}</a>
            </div>
          </div>
          <button class="mini-copy-btn" type="button" data-copy="${escapeHtml(cfg.contact.landline)}" data-copy-msg="شماره ثابت کپی شد" data-keep-label="1">${ICONS.copy} <span>کپی</span></button>
        </div>
      `);
    }
    if (cfg.contact.mobile) {
      phonesHtml.push(`
        <div class="phone-row">
          <div class="phone-meta">
            <span class="phone-badge-icon">${ICONS.mobile}</span>
            <div>
              <div class="phone-type">شماره همراه و واتساپ</div>
              <a class="phone-num ltr" href="tel:${formatIntlPhone(cfg.contact.mobile)}">${escapeHtml(cfg.contact.mobileDisplay || cfg.contact.mobile)}</a>
            </div>
          </div>
          <button class="mini-copy-btn" type="button" data-copy="${escapeHtml(cfg.contact.mobile)}" data-copy-msg="شماره همراه کپی شد" data-keep-label="1">${ICONS.copy} <span>کپی</span></button>
        </div>
      `);
    }
    if (cfg.contact.email) {
      phonesHtml.push(`
        <div class="phone-row">
          <div class="phone-meta">
            <span class="phone-badge-icon">${ICONS.mail}</span>
            <div>
              <div class="phone-type">ایمیل</div>
              <a class="phone-num ltr" style="font-size:13px" href="mailto:${escapeHtml(cfg.contact.email)}">${escapeHtml(cfg.contact.email)}</a>
            </div>
          </div>
          <button class="mini-copy-btn" type="button" data-copy="${escapeHtml(cfg.contact.email)}" data-copy-msg="ایمیل کپی شد" data-keep-label="1">${ICONS.copy} <span>کپی</span></button>
        </div>
      `);
    }
    el('phonesCard').innerHTML = phonesHtml.join('');

    // Websites
    el('websiteList').innerHTML = (cfg.websites || []).map((w) => `
      <a class="website-card" href="${escapeHtml(w.url)}" target="_blank" rel="noopener">
        <div class="website-left">
          <span class="website-icon">${ICONS.globe}</span>
          <div>
            <div class="website-title">${escapeHtml(w.label)}</div>
            <div class="website-domain ltr">${escapeHtml(w.display || w.url)}</div>
          </div>
        </div>
        <span style="color:var(--text-soft)">${ICONS.arrowLeft}</span>
      </a>
    `).join('');

    // Social grid
    const activeSocials = (cfg.socials || []).filter((s) => s.enabled && s.url);
    el('socialGrid').innerHTML = activeSocials.map((s) => `
      <div class="social-card">
        <div class="social-top">
          <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener" class="social-icon-box" aria-label="${escapeHtml(s.name)}">
            ${ICONS[s.id] || ICONS.globe}
          </a>
          <button type="button" class="social-copy-handle" data-copy="${escapeHtml(s.handle)}" data-copy-msg="آیدی ${escapeHtml(s.name)} کپی شد" aria-label="کپی آیدی ${escapeHtml(s.name)}">
            ${ICONS.copy}
          </button>
        </div>
        <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">
          <div class="social-name">${escapeHtml(s.name)}</div>
          <span class="social-handle ltr">${escapeHtml(s.handle)}</span>
        </a>
      </div>
    `).join('');

    // Offer ticket
    const offerSec = el('offerSection');
    if (cfg.offer && cfg.offer.enabled && cfg.offer.code) {
      offerSec.style.display = 'block';
      el('offerBadge').innerHTML = `${ICONS.sparkle}<span>${escapeHtml(cfg.offer.badge)}</span>`;
      el('offerTitle').textContent = cfg.offer.title;
      el('offerDesc').textContent = cfg.offer.description;
      el('offerCode').textContent = cfg.offer.code;
      el('copyOfferBtn').dataset.copy = cfg.offer.code;
      el('copyOfferBtn').innerHTML = `${ICONS.copy} <span>کپی کد</span>`;
    } else {
      offerSec.style.display = 'none';
    }

    // Perks
    el('perksGrid').innerHTML = (cfg.perks || []).map((p) => `
      <div class="perk-card">
        <span class="perk-icon">${ICONS[p.icon] || ICONS.sparkle}</span>
        <div class="perk-title">${escapeHtml(p.title)}</div>
        <div class="perk-desc">${escapeHtml(p.desc)}</div>
      </div>
    `).join('');

    // Address & maps
    el('addressText').textContent = cfg.contact.address || '';
    el('addressNote').textContent = cfg.contact.addressNote || '';
    el('copyAddressBtn').dataset.copy = cfg.contact.address || '';
    el('copyAddressBtn').innerHTML = `${ICONS.copy} <span>کپی</span>`;
    el('mapIcon').innerHTML = ICONS.mapPin;
    el('clockIcon').innerHTML = ICONS.clock;
    el('hoursChevron').innerHTML = ICONS.chevronDown;

    const maps = cfg.contact.mapLinks || {};
    const mapChips = [];
    if (maps.google) mapChips.push(`<a class="map-chip" href="${escapeHtml(maps.google)}" target="_blank" rel="noopener">گوگل مپ</a>`);
    if (maps.neshan) mapChips.push(`<a class="map-chip" href="${escapeHtml(maps.neshan)}" target="_blank" rel="noopener">نشان</a>`);
    if (maps.balad) mapChips.push(`<a class="map-chip" href="${escapeHtml(maps.balad)}" target="_blank" rel="noopener">بلد</a>`);
    el('mapChips').innerHTML = mapChips.join('');
    el('mapChips').style.display = mapChips.length ? 'flex' : 'none';

    // Footer studio link
    const studioLink = el('studioFooterLink');
    if (studioLink) {
      studioLink.style.display = cfg.showStudioLink ? 'inline-flex' : 'none';
      studioLink.innerHTML = `${ICONS.sliders}<span>ویرایش کارت و دانلود QR چاپی</span>`;
    }

    // Floating bar
    el('floatCall').href = `tel:${formatIntlPhone(cfg.contact.landline || cfg.contact.mobile)}`;
    el('floatCall').innerHTML = `${ICONS.phone}<span>تماس</span>`;
    el('floatSave').innerHTML = `${ICONS.save}<span>ذخیره مخاطب</span>`;
    el('floatQr').innerHTML = `${ICONS.qr}`;
    el('modalQrUrl').textContent = (cfg.brand.primaryUrl || window.location.href).replace(/^https?:\/\//, '');
    el('modalQrClose').innerHTML = ICONS.close;
    el('modalDetailClose').innerHTML = ICONS.close;
    el('modalQrCopyBtn').innerHTML = `${ICONS.copy}<span>کپی لینک</span>`;
    el('modalQrShareBtn').innerHTML = `${ICONS.share}<span>اشتراک‌گذاری</span>`;
    el('modalDetailCall').href = `tel:${formatIntlPhone(cfg.contact.landline || cfg.contact.mobile)}`;
    el('modalDetailWa').href = waUrl;
  }

  function wireEvents() {
    // Theme dots
    document.querySelectorAll('.theme-dot').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme));
    });

    // Save contact
    el('saveContactBtn').addEventListener('click', (e) => downloadVCard(e.currentTarget));
    el('floatSave').addEventListener('click', (e) => downloadVCard(e.currentTarget));

    // Share & QR modals
    el('openQrBtn').addEventListener('click', () => { renderQRModalSVG(); openModal('qrModal'); });
    el('heroQrBtn').addEventListener('click', () => { renderQRModalSVG(); openModal('qrModal'); });
    el('floatQr').addEventListener('click', () => { renderQRModalSVG(); openModal('qrModal'); });
    el('heroShareBtn').addEventListener('click', shareCard);
    el('shareLinkBtn').addEventListener('click', shareCard);
    el('modalQrShareBtn').addEventListener('click', shareCard);
    el('modalQrCopyBtn').addEventListener('click', (e) => {
      copyText(cfg.brand.primaryUrl || window.location.href, e.currentTarget, 'لینک کارت دیجیخونه کپی شد');
    });

    // Slide detail modal
    el('slideCtaBtn').addEventListener('click', () => {
      const s = getSlides()[currentSlide];
      if (!s) return;
      el('detailModalTitle').textContent = s.detailTitle || s.title;
      el('detailModalText').textContent = s.detailText || s.subtitle;
      openModal('detailModal');
    });

    // Modal close buttons + backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) closeModal(bd.id);
      });
    });

    // Delegate copy buttons
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy]');
      if (!btn) return;
      e.preventDefault();
      copyText(btn.dataset.copy, btn, btn.dataset.copyMsg || 'کپی شد');
    });

    // Hours accordion
    el('hoursToggle').addEventListener('click', () => {
      const btn = el('hoursToggle');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      el('hoursList').classList.toggle('open', !expanded);
    });

    // Hero slider controls (tap left/right, swipe, hold to pause)
    el('tapPrev').addEventListener('click', () => goToSlide(currentSlide - 1));
    el('tapNext').addEventListener('click', () => goToSlide(currentSlide + 1));

    const hero = el('heroStage');
    let startX = 0;
    let pointerDown = false;
    let holdTimer = null;

    hero.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('a')) return;
      pointerDown = true;
      startX = e.clientX;
      holdTimer = setTimeout(() => setPaused(true), 220);
    });
    hero.addEventListener('pointerup', (e) => {
      if (!pointerDown) return;
      pointerDown = false;
      clearTimeout(holdTimer);
      const dx = e.clientX - startX;
      if (currentMediaMode === 'slider' && Math.abs(dx) > 42) {
        // RTL friendly swipe
        if (dx > 0) goToSlide(currentSlide + 1);
        else goToSlide(currentSlide - 1);
      }
      setPaused(false);
    });
    hero.addEventListener('pointercancel', () => {
      pointerDown = false;
      clearTimeout(holdTimer);
      setPaused(false);
    });

    // Media mode toggle
    el('mediaModeSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-mode]');
      if (!btn) return;
      currentMediaMode = btn.dataset.mode;
      renderHeroMedia();
    });

    // Video controls
    const videoEl = el('heroVideo');
    const playBtn = el('videoPlayBtn');
    const muteBtn = el('videoMuteBtn');
    playBtn.innerHTML = ICONS.pause;
    muteBtn.innerHTML = ICONS.mute;
    playBtn.addEventListener('click', () => {
      if (videoEl.paused) {
        videoEl.play();
        playBtn.innerHTML = ICONS.pause;
      } else {
        videoEl.pause();
        playBtn.innerHTML = ICONS.play;
      }
    });
    muteBtn.addEventListener('click', () => {
      videoEl.muted = !videoEl.muted;
      muteBtn.innerHTML = videoEl.muted ? ICONS.mute : ICONS.volume;
    });

    // Sticky floating bar observer
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          el('floatingBar').classList.toggle('visible', !en.isIntersecting);
        });
      }, { threshold: 0.1 });
      io.observe(el('ctaStack'));
    }

    // Keyboard Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
      }
    });
  }

  function init() {
    renderPageContent();
    renderStatusAndHours();
    let savedTheme = cfg.brand.theme || 'obsidian';
    try {
      const stored = localStorage.getItem('dk_theme');
      if (stored) savedTheme = stored;
    } catch {}
    applyTheme(savedTheme);
    renderHeroMedia();
    wireEvents();
    setInterval(renderStatusAndHours, 60000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
