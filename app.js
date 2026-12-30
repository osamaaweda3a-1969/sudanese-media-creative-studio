/* ==========================================================================
   SUDANESE MEDIA CREATIVE STUDIO — Application Controller
   - Full AR (RTL) <-> EN (LTR) Bilingual Switcher
   - Original Studio Web Audio Synthesizer & Waveform Visualizer
   - Custom Song/Jingle Concept Builder
   - Live Digital Invitation Customizer
   - Cinematic Photo-to-Video Storyboard Previewer (Local Privacy-First)
   - Data-Driven Portfolio & Lightbox Modal
   - Operational Direct Order Dispatch (Webhook POST + WhatsApp Business + Email)
   ========================================================================== */

(function () {
  'use strict';

  const CFG = window.SMCS_CONFIG || {
    brandName: 'SUDANESE MEDIA CREATIVE STUDIO',
    whatsappBusinessNumber: '249900000000',
    studioEmail: 'studio@sudanesemedia.com',
    orderWebhookUrl: '',
    maxFiles: 5,
    maxFileSizeMB: 15,
    allowedExtensions: ['jpg', 'jpeg', 'png', 'webp', 'pdf', 'mp3', 'wav', 'mp4', 'zip']
  };

  let currentLang = 'ar';

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2900);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(okMsg), () => showToast(okMsg));
    } else {
      showToast(okMsg);
    }
  }

  // Header & Mobile Navigation
  const header = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 18);
  });

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Wire Direct Contact Buttons from Config
  const directWaBtn = document.getElementById('directWaBtn');
  const directEmailBtn = document.getElementById('directEmailBtn');
  if (directWaBtn) {
    const waIntro = encodeURIComponent('مرحباً Sudanese Media Creative Studio، أرغب في الاستفسار عن خدمات الإنتاج الإبداعي.');
    directWaBtn.href = `https://wa.me/${CFG.whatsappBusinessNumber}?text=${waIntro}`;
  }
  if (directEmailBtn) {
    directEmailBtn.href = `mailto:${CFG.studioEmail}`;
    directEmailBtn.innerHTML = `<span class="ltr-inline">${CFG.studioEmail}</span>`;
  }

  /* ========================================================================
     1. BILINGUAL AR (RTL) <-> EN (LTR) SWITCHER (Section 11)
     ======================================================================== */
  const I18N = {
    ar: {
      nav_home: 'الرئيسية',
      nav_services: 'خدماتنا',
      nav_portfolio: 'معرض الأعمال',
      nav_about: 'عن الاستوديو',
      nav_contact: 'تواصل معنا',
      nav_order: 'اطلب خدمتك',
      hero_slogan: '«نصنع الفكرة... ونمنحها صوتاً وصورة وهوية»',
      hero_title: 'أفكارك تستحق إنتاجاً استثنائياً',
      hero_sub: 'من الفكرة إلى التنفيذ، نصنع تجارب صوتية ومرئية وهويات إبداعية تجمع بين التقنية والذوق والاحتراف.',
      hero_cta_explore: 'اكتشف خدماتنا',
      hero_cta_start: 'ابدأ مشروعك',
      stat_1_t: '5 تخصصات إنتاجية',
      stat_1_s: 'صوت، دعوات، فيديو، هوية، وإعلان',
      stat_2_t: 'استوديو مستقل',
      stat_2_s: 'هوية تشغيلية منفصلة عن القناة',
      stat_3_t: 'تنفيذ وحقوق منظّمة',
      stat_3_s: 'معايير جودة وملكية فكرية واضحة',
      hero_independence: '<strong>استوديو إنتاج إبداعي مستقل:</strong> يعمل تحت مظلة اسم Sudanese Media بشخصية وخدمات وبوابة طلبات منفصلة تماماً عن قناة Sudanese Media الإعلامية والثقافية.',
      services_title: 'مسارات الإنتاج الإبداعي في الاستوديو',
      services_lead: 'خمسة أقسام متخصصة تغطي دورة الإنتاج الكاملة للأفراد والشركات والمؤسسات — من الفكرة الأولى وحتى التسليم النهائي.',
      services_cta: 'اطلب عرضاً لمشروعك',
      svc_a_t: 'الإنتاج الموسيقي والصوتي',
      svc_a_d: 'أغانٍ خاصة وبالأسماء، إنتاج موسيقي بالـ AI، فواصل وJingles، ومعالجة صوتية.',
      svc_b_t: 'الدعوات والتصاميم الرقمية',
      svc_b_d: 'بطاقات إلكترونية ثابتة ومتحركة بالفيديو والموسيقى للزفاف والتخرج والمناسبات.',
      svc_c_t: 'الإنتاج المرئي والمونتاج',
      svc_c_d: 'فيديوهات سينمائية من الصور، مونتاج احترافي، فيديوهات ترويجية وريلز للمنصات.',
      svc_d_t: 'الهوية البصرية والبراند',
      svc_d_d: 'تصميم الشعارات، أدلة استخدام الهوية، العلامات المائية، والتطبيقات الطباعية.',
      svc_e_t: 'الدعاية والإعلان والحملات',
      svc_e_d: 'حملات إعلانية رقمية، إعلانات صوتية ومرئية، تغليف ومطبوعات، ومحتوى ترويجي.',
      explore_more: 'استكشف القسم ←',
      sec_a_title: 'الإنتاج الموسيقي والصوتي',
      sec_a_lead: 'ننتج أعمالاً موسيقية وصوتية أصلية ومخصصة للأفراد والمناسبات والعلامات التجارية بأعلى معايير الهندسة الصوتية واحترام حقوق الملكية الفكرية.',
      sec_a_list_title: 'نطاق خدمات القسم الصوتي',
      sec_b_title: 'الدعوات والتصاميم الرقمية',
      sec_b_lead: 'بطاقات دعوة إلكترونية مصممة بدقة عالية، ثابتة أو متحركة بالفيديو والموسيقى، لتجعل دعوتك الأولى انطباعاً استثنائياً لا يُنسى.',
      sec_c_title: 'الإنتاج المرئي والمونتاج',
      sec_c_lead: 'إخراج بصري حديث يحوّل الصور واللقطات الخام إلى قصص مرئية سينمائية وفيديوهات ترويجية ومقاطع منصات اجتماعية عالية التأثير.',
      sec_d_title: 'الهوية البصرية وبناء العلامة',
      sec_d_lead: 'نصمم هويات بصرية أصيلة وقابلة للتسجيل والتمييز، تمنح مشروعك حضوراً احترافياً متماسكاً عبر جميع المنصات الرقمية والمطبوعات.',
      sec_e_title: 'الدعاية والإعلان والحملات الإبداعية',
      sec_e_lead: 'حلول دعائية متكاملة تجمع بين الرسالة الذكية والتصميم البصري والصوتي المؤثر لتحقيق انتشار حقيقي لمشاريعك ومؤسساتك.',
      port_title: 'معرض أعمال ونماذج الاستوديو',
      port_lead: 'يعرض هذا المعرض نماذج استعراضية مملوكة للاستوديو فقط؛ ولا يُنشر أي عمل خاص بالعملاء إلا بعد الحصول على موافقة خطية صريحة احتراماً للحقوق والخصوصية.',
      about_title: '«الإبداع يبدأ بفكرة... ويكتمل بتنفيذها»',
      about_p1: '<strong>Sudanese Media Creative Studio</strong> مساحة للإنتاج الفني والإبداعي، نجمع فيها بين الحس الفني والتقنيات الحديثة لنقدم أعمالاً موسيقية ومرئية وحلولاً بصرية تلبي احتياجات الأفراد والمشاريع والمؤسسات.',
      about_p2: 'نعمل على تحويل الأفكار إلى منتجات إبداعية متكاملة، مع الاهتمام بالتفاصيل والجودة والهوية الخاصة بكل مشروع. رسالتنا هي تقديم تجربة إنتاجية تجمع بين الإبداع والاحتراف، وتمنح كل فكرة المعالجة التي تستحقها.',
      order_title: 'بوابة الطلبات المباشرة',
      order_lead: 'أرسل تفاصيل مشروعك كاملة — نولّد لك رقماً مرجعياً وملخصاً منظماً ونربطه مباشرة بقنوات الاستقبال المعتمدة للاستوديو (WhatsApp Business / البريد الرسمي / Webhook API).',
      contact_title: 'تواصل مباشر وسياسة الحقوق',
      contact_lead: 'قنوات تواصل تجارية وإنتاجية مخصصة للاستوديو ومستقلة تماماً عن قناة سودانيز ميديا.',
      pf_all: 'الكل',
      pf_music: 'الموسيقى والصوت',
      pf_invites: 'الدعوات الرقمية',
      pf_video: 'الفيديو والمرئي',
      pf_branding: 'الهوية البصرية',
      pf_ads: 'الدعاية والإعلان'
    },
    en: {
      pf_all: 'All',
      pf_music: 'Music & Audio',
      pf_invites: 'Digital Invitations',
      pf_video: 'Video & Visual',
      pf_branding: 'Visual Identity',
      pf_ads: 'Advertising',
      nav_home: 'Home',
      nav_services: 'Services',
      nav_portfolio: 'Portfolio',
      nav_about: 'About Studio',
      nav_contact: 'Contact',
      nav_order: 'Order Now',
      hero_slogan: '"We craft the idea... and give it sound, vision, and identity."',
      hero_title: 'Your ideas deserve extraordinary production',
      hero_sub: 'From concept to delivery, we craft audio, visual, and brand experiences uniting technology, artistic taste, and professionalism.',
      hero_cta_explore: 'Explore Services',
      hero_cta_start: 'Start Your Project',
      stat_1_t: '5 Creative Divisions',
      stat_1_s: 'Audio, Invitations, Video, Identity & Ads',
      stat_2_t: 'Independent Studio',
      stat_2_s: 'Operationally separate from the Channel',
      stat_3_t: 'Rights & Quality First',
      stat_3_s: 'Clear IP governance & client privacy',
      hero_independence: '<strong>Independent Creative Production Studio:</strong> Operates under the Sudanese Media name umbrella with its own services, operational identity, and order pipeline—fully separate from the Sudanese Media Channel.',
      services_title: 'Studio Creative Production Divisions',
      services_lead: 'Five specialized departments covering end-to-end production for individuals, brands, and organizations.',
      services_cta: 'Request a Project Quote',
      svc_a_t: 'Music & Audio Production',
      svc_a_d: 'Custom songs, named occasion tracks, AI music production, bumpers, Jingles & audio mastering.',
      svc_b_t: 'Digital Invitations',
      svc_b_d: 'Static HD & animated musical video invitations for weddings, graduations, birthdays & events.',
      svc_c_t: 'Video & Visual Production',
      svc_c_d: 'Cinematic photo-to-video, occasion films, pro editing, promos & social short-form reels.',
      svc_d_t: 'Branding & Visual Identity',
      svc_d_d: 'Original logos, brand guidelines, transparent watermarks, and commercial print systems.',
      svc_e_t: 'Advertising & Campaigns',
      svc_e_d: 'Digital ad campaigns, audio-visual commercials, packaging, print & institutional promo.',
      explore_more: 'Explore Division →',
      sec_a_title: 'Music & Audio Production',
      sec_a_lead: 'Original, rights-cleared music and audio production crafted for milestones, brands, and commercial campaigns.',
      sec_a_list_title: 'Audio Division Capabilities',
      sec_b_title: 'Digital Invitations',
      sec_b_lead: 'Precision-crafted electronic invitations—static or animated with music—designed to leave an unforgettable first impression.',
      sec_c_title: 'Video & Visual Production',
      sec_c_lead: 'Modern visual direction turning photos and raw footage into cinematic stories, commercial promos, and high-impact reels.',
      sec_d_title: 'Branding & Visual Identity',
      sec_d_lead: 'Original, distinctive, registrable visual identities giving your brand coherent authority across digital and print.',
      sec_e_title: 'Advertising & Creative Campaigns',
      sec_e_lead: 'Integrated campaign design uniting strategic messaging with crisp visual and audio production.',
      port_title: 'Studio Portfolio & Showcases',
      port_lead: 'Displays verified studio-owned showcases only. Client works are never published without explicit written approval.',
      about_title: '"Creativity begins with an idea... and completes through execution."',
      about_p1: '<strong>Sudanese Media Creative Studio</strong> is an independent creative production space blending artistic sensibility with modern production technology for individuals, businesses, and institutions.',
      about_p2: 'We transform ideas into cohesive creative deliverables with rigorous attention to craft, detail, and each project’s distinct identity.',
      order_title: 'Direct Operational Order Portal',
      order_lead: 'Submit your full project specifications to generate a reference ID and dispatch directly via verified Studio intake channels (WhatsApp Business, Official Email, or Webhook API).',
      contact_title: 'Direct Contact & Rights Governance',
      contact_lead: 'Dedicated commercial production channels—completely independent from the Sudanese Media Channel.'
    }
  };

  const langToggleBtn = document.getElementById('langToggleBtn');
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (langToggleBtn) langToggleBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });
    renderPortfolio(activePortfolioFilter);
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
      showToast(currentLang === 'ar' ? 'تم التبديل إلى العربية (RTL)' : 'Switched to English (LTR)');
    });
  }

  /* ========================================================================
     2. STUDIO AUDIO SYNTHESIZER & WAVEFORM VISUALIZER (Section 06-A)
     ======================================================================== */
  const AUDIO_PRESETS = [
    {
      title: 'نموذج فاصل إعلاني حديث (Brand Jingle)',
      sub: '24-bit Stereo Studio Synthesis • Commercial Upbeat',
      tempo: 220,
      notes: [329.63, 392.0, 493.88, 587.33, 493.88, 659.25, 587.33, 493.88],
      bass: [164.81, 196.0]
    },
    {
      title: 'نموذج مناسبة وزفة مخصصة (Occasion Motif)',
      sub: '24-bit Stereo Studio Synthesis • Warm Pentatonic',
      tempo: 280,
      notes: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0],
      bass: [130.81, 196.0]
    },
    {
      title: 'خلفية صوتية سينمائية للفيديو (Cinematic Bed)',
      sub: '24-bit Ambient Studio Pad • Visual Storytelling',
      tempo: 360,
      notes: [220.0, 261.63, 329.63, 392.0, 329.63, 293.66, 261.63, 220.0],
      bass: [110.0, 146.83]
    }
  ];

  let actx = null;
  let audioPlaying = false;
  let presetIdx = 0;
  let noteStep = 0;
  let audioTimer = null;
  let wavePhase = 0;
  let waveEnergy = 0.14;

  const waveCanvas = document.getElementById('studioWaveCanvas');
  const waveCtx = waveCanvas ? waveCanvas.getContext('2d') : null;
  const audioPlayBtn = document.getElementById('audioPlayBtn');
  const audioPlayIcon = document.getElementById('audioPlayIcon');
  const audioPresetTitle = document.getElementById('audioPresetTitle');
  const audioPresetSub = document.getElementById('audioPresetSub');

  function ensureAudio() {
    if (!actx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (C) actx = new C();
    }
    if (actx && actx.state === 'suspended') actx.resume();
    return actx;
  }

  function playTone(freq, bassFreq) {
    const c = ensureAudio();
    if (!c) return;
    const now = c.currentTime;
    const master = c.createGain();
    master.gain.setValueAtTime(0.2, now);
    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3800, now);
    filter.connect(master);
    master.connect(c.destination);

    const osc = c.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.65, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.connect(gain);
    gain.connect(filter);
    osc.start(now);
    osc.stop(now + 0.45);

    if (bassFreq) {
      const b = c.createOscillator();
      b.type = 'sine';
      b.frequency.setValueAtTime(bassFreq, now);
      const bg = c.createGain();
      bg.gain.setValueAtTime(0.001, now);
      bg.gain.exponentialRampToValueAtTime(0.26, now + 0.03);
      bg.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      b.connect(bg);
      bg.connect(master);
      b.start(now);
      b.stop(now + 0.54);
    }
    waveEnergy = 0.92;
  }

  function startAudio() {
    const p = AUDIO_PRESETS[presetIdx];
    audioPlaying = true;
    if (audioPlayIcon) audioPlayIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
    clearInterval(audioTimer);
    const tick = () => {
      const n = p.notes[noteStep % p.notes.length];
      const b = noteStep % 4 === 0 ? p.bass[Math.floor(noteStep / 4) % p.bass.length] : null;
      playTone(n, b);
      noteStep += 1;
    };
    tick();
    audioTimer = setInterval(tick, p.tempo);
  }

  function stopAudio() {
    audioPlaying = false;
    clearInterval(audioTimer);
    if (audioPlayIcon) audioPlayIcon.innerHTML = '<polygon points="7 4 20 12 7 20 7 4"></polygon>';
  }

  if (audioPlayBtn) {
    audioPlayBtn.addEventListener('click', () => (audioPlaying ? stopAudio() : startAudio()));
  }

  document.querySelectorAll('#audioPresetChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#audioPresetChips .chip-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      presetIdx = Number(btn.dataset.preset) || 0;
      noteStep = 0;
      if (audioPresetTitle) audioPresetTitle.textContent = AUDIO_PRESETS[presetIdx].title;
      if (audioPresetSub) audioPresetSub.textContent = AUDIO_PRESETS[presetIdx].sub;
      if (audioPlaying) startAudio();
    });
  });

  function drawWave() {
    if (waveCtx && waveCanvas) {
      const w = waveCanvas.width;
      const h = waveCanvas.height;
      waveCtx.clearRect(0, 0, w, h);
      waveCtx.strokeStyle = 'rgba(40, 184, 241, 0.2)';
      waveCtx.beginPath();
      waveCtx.moveTo(0, h / 2);
      waveCtx.lineTo(w, h / 2);
      waveCtx.stroke();

      waveEnergy = Math.max(audioPlaying ? 0.28 : 0.09, waveEnergy * 0.94);
      wavePhase += audioPlaying ? 0.12 : 0.028;

      const bars = 48;
      const gap = w / bars;
      for (let i = 0; i < bars; i++) {
        const env = Math.sin((i / bars) * Math.PI);
        const hVal = Math.abs(Math.sin(wavePhase + i * 0.34) * 0.58 + Math.cos(wavePhase * 1.4 - i * 0.22) * 0.42);
        const bh = Math.max(4, (0.14 + hVal * waveEnergy) * env * h * 0.86);
        waveCtx.fillStyle = i % 7 === 0 ? '#C5A15A' : i % 2 === 0 ? '#28B8F1' : '#4C79E6';
        waveCtx.fillRect(i * gap + 2, (h - bh) / 2, Math.max(3, gap - 4), bh);
      }
    }
    requestAnimationFrame(drawWave);
  }
  drawWave();

  // Custom Song / Jingle Concept Builder
  const SONG_CONCEPTS = {
    zaffa: {
      def: 'أحمد وروان',
      build: (n, e) => `يا ليلة الفرح والضياء… الليلة تكتمل الحكاية\nباسم «${n}» يزدان اللحن وتبدأ أجمل بداية\nنغم أصيل وتوزيع عصري يليق بلحظة العمر\n${e ? `مع لمسة خاصة: ${e}` : 'ويبقى صدى الفرح حاضراً في كل ذكرى'}`
    },
    graduation: {
      def: 'د. مصطفى خالد',
      build: (n, e) => `تعب السنين أثمر نجاحاً ورفع الراية عالياً\nالليلة يوم «${n}» وتاج التخرج يلمع زهواً\nخطوة نحو المستقبل بصوت يحتفي بالإنجاز\n${e ? `إهداء خاص: ${e}` : 'وألف مبروك التفوق والنجاح المستحق'}`
    },
    birthday: {
      def: 'ليان',
      build: (n, e) => `كل عام وأيامك أجمل وأغلى يا «${n}»\nنحتفي اليوم بعمر جديد مليء بالنور والأمل\nنغم مبهج وكلمات دافئة تُهدى من القلب\n${e ? `تفاصيل خاصة: ${e}` : 'وعقبال أعوام مديدة من السعادة والنجاح'}`
    },
    jingle: {
      def: 'اسم العلامة التجارية',
      build: (n, e) => `[فاصل موسيقي افتتاحي 4 ثوانٍ]\n«${n}» — حيث تلتقي الجودة بالثقة في كل تفصيل!\n${e ? `الرسالة المحورية: ${e}` : 'اختر التميز اليوم… واصنع فرقاً لا يُنسى.'}\n[ختام صوتي بهوية العلامة Sonic Logo]`
    }
  };

  let curSongType = 'zaffa';
  const songTargetName = document.getElementById('songTargetName');
  const songStyle = document.getElementById('songStyle');
  const songLength = document.getElementById('songLength');
  const songExtraNote = document.getElementById('songExtraNote');
  const songConceptPreview = document.getElementById('songConceptPreview');

  function updateSongConcept() {
    const c = SONG_CONCEPTS[curSongType];
    const name = (songTargetName.value || '').trim() || c.def;
    const note = (songExtraNote.value || '').trim();
    if (songConceptPreview) songConceptPreview.textContent = c.build(name, note);
  }

  document.querySelectorAll('#songTypeChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#songTypeChips .chip-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      curSongType = btn.dataset.stype;
      songTargetName.value = SONG_CONCEPTS[curSongType].def;
      updateSongConcept();
    });
  });

  [songTargetName, songExtraNote].forEach((el) => el && el.addEventListener('input', updateSongConcept));

  const testChimeBtn = document.getElementById('testChimeBtn');
  if (testChimeBtn) {
    testChimeBtn.addEventListener('click', () => {
      [329.63, 392.0, 493.88, 587.33, 659.25].forEach((f, idx) => {
        setTimeout(() => playTone(f, idx === 0 ? 164.81 : null), idx * 145);
      });
      showToast('تم تشغيل معاينة صوتية سريعة');
    });
  }

  const sendSongToOrderBtn = document.getElementById('sendSongToOrderBtn');
  if (sendSongToOrderBtn) {
    sendSongToOrderBtn.addEventListener('click', () => {
      prefillOrder(
        'A — الإنتاج الموسيقي والصوتي',
        `إنتاج صوتي / أغنية (${curSongType})`,
        `الاسم المطلوب: ${songTargetName.value}\nالطابع الموسيقي: ${songStyle.value}\nالمدة المقترحة: ${songLength.value}${songExtraNote.value ? `\nملاحظات: ${songExtraNote.value}` : ''}`,
        songLength.value,
        'WAV + MP3 عالي الجودة'
      );
    });
  }

  /* ========================================================================
     3. LIVE DIGITAL INVITATION CUSTOMIZER (Section 06-B)
     ======================================================================== */
  const INV_PRESETS = {
    wedding: { lbl: 'دعوة حفل زفاف', n: 'محمد & سارة', d: 'الجمعة ١٥ يناير — ٧:٣٠ مساءً', p: 'قاعة الاحتفالات الكبرى', m: 'نتشرف بدعوتكم لمشاركتنا فرحتنا وحضور حفل زفافنا، حضوركم يضاعف بهجتنا ويزيد ليلتنا إشراقاً.' },
    graduation: { lbl: 'دعوة حفل تخرج', n: 'الخريجة / تسنيم الطيب', d: 'السبت ٢٣ يناير — ٦:٠٠ مساءً', p: 'قاعة المؤتمرات والاحتفالات', m: 'يسعدنا حضوركم لتشاركونا فرحة التخرج وتكليل سنوات الجد والاجتهاد بالنجاح.' },
    birthday: { lbl: 'دعوة عيد ميلاد سعيد', n: 'الأميرة / ليان', d: 'الخميس ٢٨ يناير — ٥:٠٠ مساءً', p: 'حديقة الاحتفالات العائلية', m: 'يسعدنا مشاركتكم لنا في الاحتفال بيوم ميلاد ليان وسط أجواء دافئة ومبهجة.' },
    baby: { lbl: 'دعوة استقبال مولود / سماية', n: 'المولود / ريان', d: 'الأحد ٣١ يناير — ٢:٠٠ ظهراً', p: 'منزل الأسرة', m: 'بارك الله لنا في الموهوب وشكراً للواهب، ندعوكم لمشاركتنا فرحة استقبال مولودنا الغالي.' }
  };

  const invNamesInput = document.getElementById('invNamesInput');
  const invDateInput = document.getElementById('invDateInput');
  const invPlaceInput = document.getElementById('invPlaceInput');
  const invTextInput = document.getElementById('invTextInput');
  const invitePreviewCard = document.getElementById('invitePreviewCard');
  const invPreviewLabel = document.getElementById('invPreviewLabel');
  const invPreviewNames = document.getElementById('invPreviewNames');
  const invPreviewMsg = document.getElementById('invPreviewMsg');
  const invPreviewDate = document.getElementById('invPreviewDate');
  const invPreviewPlace = document.getElementById('invPreviewPlace');

  function syncInvite() {
    if (invPreviewNames) invPreviewNames.textContent = invNamesInput.value.trim() || 'اسم المناسبة';
    if (invPreviewDate) invPreviewDate.textContent = invDateInput.value.trim() || 'الموعد';
    if (invPreviewPlace) invPreviewPlace.textContent = invPlaceInput.value.trim() || 'المكان';
    if (invPreviewMsg) invPreviewMsg.textContent = invTextInput.value.trim() || '';
  }

  [invNamesInput, invDateInput, invPlaceInput, invTextInput].forEach((el) => el && el.addEventListener('input', syncInvite));

  document.querySelectorAll('#inviteOccChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#inviteOccChips .chip-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const p = INV_PRESETS[btn.dataset.occ];
      if (p) {
        invPreviewLabel.textContent = p.lbl;
        invNamesInput.value = p.n;
        invDateInput.value = p.d;
        invPlaceInput.value = p.p;
        invTextInput.value = p.m;
        syncInvite();
      }
    });
  });

  document.querySelectorAll('#inviteStyleChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#inviteStyleChips .chip-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      invitePreviewCard.className = `invite-preview invite-${btn.dataset.style}`;
    });
  });

  const copyInviteBtn = document.getElementById('copyInviteBtn');
  if (copyInviteBtn) {
    copyInviteBtn.addEventListener('click', () => {
      copyText(`${invPreviewLabel.textContent}\n${invNamesInput.value}\n${invTextInput.value}\nالموعد: ${invDateInput.value}\nالمكان: ${invPlaceInput.value}`, 'تم نسخ نص الدعوة');
    });
  }

  const sendInviteToOrderBtn = document.getElementById('sendInviteToOrderBtn');
  if (sendInviteToOrderBtn) {
    sendInviteToOrderBtn.addEventListener('click', () => {
      prefillOrder(
        'B — الدعوات والتصاميم الرقمية',
        invPreviewLabel.textContent,
        `الأسماء/العنوان: ${invNamesInput.value}\nالموعد: ${invDateInput.value}\nالمكان: ${invPlaceInput.value}\nالنص: ${invTextInput.value}`,
        'حسب الموعد المطلوب',
        'PNG + PDF + SVG (تصميم وهوية)'
      );
    });
  }

  /* ========================================================================
     4. VIDEO STORYBOARD & ASPECT-RATIO PREVIEWER (Section 06-C)
     ======================================================================== */
  const VIDEO_CAPTIONS = [
    'إيقاع بصري ناعم متناغم مع الصوت والموسيقى',
    'تحويل الصور واللقطات إلى قصة سينمائية عالية الدقة',
    'مقاطع ترويجية وريلز مهيأة لجميع المنصات الاجتماعية'
  ];

  let videoRatio = 'landscape';
  let slideIdx = 0;
  let slidePct = 0;
  let reelPlaying = true;

  const videoViewport = document.getElementById('videoViewport');
  const videoSlideNum = document.getElementById('videoSlideNum');
  const videoSlideText = document.getElementById('videoSlideText');
  const videoProgressFill = document.getElementById('videoProgressFill');

  function getSlides() {
    return videoViewport ? Array.from(videoViewport.querySelectorAll('.video-slide')) : [];
  }

  function activateSlide(idx) {
    const slides = getSlides();
    if (!slides.length) return;
    slideIdx = idx % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === slideIdx));
    if (videoSlideNum) videoSlideNum.textContent = `المشهد ${slideIdx + 1} من ${slides.length} • إخراج سينمائي`;
    if (videoSlideText) videoSlideText.textContent = VIDEO_CAPTIONS[slideIdx % VIDEO_CAPTIONS.length];
  }

  setInterval(() => {
    if (!reelPlaying) return;
    slidePct += 5;
    if (videoProgressFill) videoProgressFill.style.width = `${Math.min(100, slidePct)}%`;
    if (slidePct >= 100) {
      slidePct = 0;
      activateSlide(slideIdx + 1);
    }
  }, 180);

  document.querySelectorAll('#videoRatioChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#videoRatioChips .chip-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      videoRatio = btn.dataset.ratio;
      if (videoViewport) {
        videoViewport.classList.remove('ratio-reel', 'ratio-square');
        if (videoRatio === 'reel') videoViewport.classList.add('ratio-reel');
        if (videoRatio === 'square') videoViewport.classList.add('ratio-square');
      }
    });
  });

  const toggleReelBtn = document.getElementById('toggleReelBtn');
  if (toggleReelBtn) {
    toggleReelBtn.addEventListener('click', () => {
      reelPlaying = !reelPlaying;
      toggleReelBtn.textContent = reelPlaying ? 'إيقاف المعاينة' : 'تشغيل المعاينة';
    });
  }

  const videoPreviewUpload = document.getElementById('videoPreviewUpload');
  if (videoPreviewUpload && videoViewport) {
    videoPreviewUpload.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []).slice(0, 6);
      if (!files.length) return;
      getSlides().forEach((img) => img.remove());
      files.forEach((f, idx) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = document.createElement('img');
          img.src = ev.target.result;
          img.alt = `معاينة محلية ${idx + 1}`;
          img.className = idx === 0 ? 'video-slide active' : 'video-slide';
          videoViewport.insertBefore(img, videoViewport.firstChild);
          if (idx === 0) {
            slidePct = 0;
            activateSlide(0);
          }
        };
        reader.readAsDataURL(f);
      });
      const st = document.getElementById('videoLocalStatus');
      if (st) st.textContent = `تم عرض ${files.length} صور محلياً داخل المعاينة`;
    });
  }

  const sendVideoToOrderBtn = document.getElementById('sendVideoToOrderBtn');
  if (sendVideoToOrderBtn) {
    sendVideoToOrderBtn.addEventListener('click', () => {
      const rMap = { landscape: '16:9 أفقي (YouTube / شاشات عرض)', reel: '9:16 عمودي (Reels / TikTok / واتساب)', square: '1:1 مربع (Instagram / منشورات)' };
      prefillOrder(
        'C — الإنتاج المرئي والمونتاج',
        'إنتاج فيديو سينمائي من الصور / مونتاج مخصص',
        `مقاس الفيديو المطلوب: ${rMap[videoRatio]}\nأرغب في إنتاج فيديو مرئي احترافي متناغم مع الصوت والموسيقى.`,
        '60 – 120 ثانية',
        'MP4 Full HD / 4K',
        rMap[videoRatio]
      );
    });
  }

  /* ========================================================================
     5. DATA-DRIVEN INDEPENDENT PORTFOLIO & LIGHTBOX MODAL (Section 07)
     ======================================================================== */
  let activePortfolioFilter = 'all';
  const portfolioGrid = document.getElementById('portfolioGrid');
  const portfolioModal = document.getElementById('portfolioModal');

  function renderPortfolio(filter) {
    activePortfolioFilter = filter;
    if (!portfolioGrid) return;
    const items = window.SMCS_PORTFOLIO || [];
    portfolioGrid.innerHTML = '';

    items.forEach((item) => {
      const match = filter === 'all' || item.category === filter || item.secondaryCategory === filter;
      const card = document.createElement('article');
      card.className = match ? 'portfolio-card' : 'portfolio-card hidden';

      const isAr = currentLang === 'ar';
      const title = isAr ? item.titleAr : item.titleEn;
      const summary = isAr ? item.summaryAr : item.summaryEn;
      const service = isAr ? item.serviceAr : item.serviceEn;
      const status = isAr ? item.statusAr : item.statusEn;
      const btnLabel = item.videoSrc
        ? (isAr ? '▶ مشاهدة الفيديو والتفاصيل' : '▶ Watch Video & Details')
        : (isAr ? 'معاينة التفاصيل' : 'View Details');

      card.innerHTML = `
        <div class="portfolio-media ${item.category === 'branding' ? 'contain-logo' : ''}">
          <img src="${item.image}" alt="${title}" loading="lazy" style="${item.aspect === 'vertical' ? 'object-position: center 22%;' : ''}" />
          <span class="status-badge">${status}</span>
          ${item.videoSrc ? '<span style="position:absolute; inset-inline-end:10px; bottom:10px; padding:0.28rem 0.65rem; border-radius:99px; background:rgba(40,184,241,0.92); color:#04091b; font-size:0.74rem; font-weight:800;">▶ VIDEO 9:16</span>' : ''}
        </div>
        <div class="portfolio-body">
          <div>
            <div class="portfolio-service">${service}</div>
            <h3>${title}</h3>
            <p>${summary}</p>
          </div>
          <div>
            <button type="button" class="btn ${item.videoSrc ? 'btn-electric' : 'btn-outline'} btn-sm" data-open-project="${item.id}">${btnLabel}</button>
          </div>
        </div>
      `;
      portfolioGrid.appendChild(card);
    });

    portfolioGrid.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-open-project')));
    });
  }

  function openProjectModal(id) {
    const item = (window.SMCS_PORTFOLIO || []).find((x) => x.id === id);
    if (!item || !portfolioModal) return;
    const isAr = currentLang === 'ar';
    document.getElementById('modalService').textContent = isAr ? item.serviceAr : item.serviceEn;
    document.getElementById('modalTitle').textContent = isAr ? item.titleAr : item.titleEn;
    document.getElementById('modalSummary').textContent = isAr ? item.summaryAr : item.summaryEn;
    document.getElementById('modalRights').textContent = isAr ? item.rightsAr : item.rightsEn;

    const mediaWrap = document.getElementById('modalMediaWrap');
    if (item.videoSrc) {
      mediaWrap.innerHTML = `
        <video id="modalVideoPlayer" controls playsinline preload="metadata" poster="${item.poster || item.image}" style="width:100%; max-height:360px; display:block; background:#050817; margin-inline:auto;">
          <source src="${item.videoSrc}" type="video/mp4" />
        </video>`;
    } else {
      mediaWrap.innerHTML = `<img src="${item.image}" alt="${isAr ? item.titleAr : item.titleEn}" style="width:100%; max-height:215px; object-fit:${item.category === 'branding' ? 'contain' : 'cover'}; padding:${item.category === 'branding' ? '1.25rem' : '0'};" />`;
    }

    const delivUl = document.getElementById('modalDeliverables');
    const delivs = isAr ? item.deliverablesAr : item.deliverablesEn;
    delivUl.innerHTML = delivs.map((d) => `<li>${d}</li>`).join('');

    const orderBtn = document.getElementById('modalOrderBtn');
    orderBtn.onclick = () => {
      closeProjectModal();
      prefillOrder(item.serviceAr, item.titleAr, `أرغب في تنفيذ مشروع بمستوى نموذج: ${item.titleAr}`);
    };

    portfolioModal.classList.add('open');
  }

  function closeProjectModal() {
    const vid = document.getElementById('modalVideoPlayer');
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
    }
    if (portfolioModal) portfolioModal.classList.remove('open');
  }

  document.getElementById('closeModalBtn')?.addEventListener('click', closeProjectModal);
  document.getElementById('closeModalBtn2')?.addEventListener('click', closeProjectModal);
  portfolioModal?.addEventListener('click', (e) => {
    if (e.target === portfolioModal) closeProjectModal();
  });

  document.querySelectorAll('#portfolioFilters .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#portfolioFilters .chip-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderPortfolio(btn.dataset.pfilter);
    });
  });
  renderPortfolio('all');

  /* ========================================================================
     6. OPERATIONAL DIRECT ORDER PORTAL & DISPATCH (Section 08)
     ======================================================================== */
  const ordServiceDept = document.getElementById('ordServiceDept');
  const ordSubService = document.getElementById('ordSubService');
  const ordDimensions = document.getElementById('ordDimensions');
  const ordFormat = document.getElementById('ordFormat');
  const ordDuration = document.getElementById('ordDuration');
  const ordDescription = document.getElementById('ordDescription');
  const ordFilesInput = document.getElementById('ordFilesInput');
  const ordFilesList = document.getElementById('ordFilesList');

  let validatedFiles = [];

  function prefillOrder(dept, sub, desc, dur, fmt, dim) {
    if (ordServiceDept) {
      const opt = Array.from(ordServiceDept.options).find((o) => o.value.includes(dept) || dept.includes(o.value.slice(0, 1)));
      if (opt) ordServiceDept.value = opt.value;
    }
    if (ordSubService && sub) ordSubService.value = sub;
    if (ordDescription && desc) ordDescription.value = desc;
    if (ordDuration && dur) ordDuration.value = dur;
    if (ordFormat && fmt) {
      const fOpt = Array.from(ordFormat.options).find((o) => o.value === fmt);
      if (fOpt) ordFormat.value = fOpt.value;
    }
    if (ordDimensions && dim) {
      const dOpt = Array.from(ordDimensions.options).find((o) => o.value === dim);
      if (dOpt) ordDimensions.value = dOpt.value;
    }
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('تم نقل تفاصيل الخدمة إلى بوابة الطلبات المباشرة');
  }

  document.querySelectorAll('[data-prefill-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefillOrder(
        btn.getAttribute('data-prefill-service'),
        btn.getAttribute('data-prefill-sub') || '',
        `طلب خدمة: ${btn.getAttribute('data-prefill-sub') || btn.getAttribute('data-prefill-service')}`
      );
    });
  });

  if (ordFilesInput && ordFilesList) {
    ordFilesInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      validatedFiles = [];
      ordFilesList.innerHTML = '';

      if (files.length > CFG.maxFiles) {
        showToast(`الحد الأقصى هو ${CFG.maxFiles} ملفات فقط`);
      }

      files.slice(0, CFG.maxFiles).forEach((file) => {
        const ext = (file.name.split('.').pop() || '').toLowerCase();
        const sizeMB = file.size / (1024 * 1024);
        if (!CFG.allowedExtensions.includes(ext)) {
          showToast(`صيغة الملف غير مدعومة: ${file.name}`);
          return;
        }
        if (sizeMB > CFG.maxFileSizeMB) {
          showToast(`حجم الملف يتجاوز ${CFG.maxFileSizeMB}MB: ${file.name}`);
          return;
        }
        validatedFiles.push(file);
        const li = document.createElement('li');
        li.className = 'file-chip';
        li.textContent = `${file.name} (${sizeMB.toFixed(1)} MB)`;
        ordFilesList.appendChild(li);
      });
    });
  }

  const orderForm = document.getElementById('orderForm');
  const dispatchPanel = document.getElementById('dispatchPanel');
  const dispatchStatusBadge = document.getElementById('dispatchStatusBadge');
  const dispatchHeading = document.getElementById('dispatchHeading');
  const dispatchExplanation = document.getElementById('dispatchExplanation');
  const dispatchSummaryPre = document.getElementById('dispatchSummaryPre');
  const dispatchWhatsappLink = document.getElementById('dispatchWhatsappLink');
  const dispatchEmailLink = document.getElementById('dispatchEmailLink');
  const dispatchCopyBtn = document.getElementById('dispatchCopyBtn');

  if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const client = document.getElementById('ordClientName').value.trim();
      const channel = document.getElementById('ordContactChannel').value;
      const contactVal = document.getElementById('ordContactValue').value.trim();
      const desc = ordDescription.value.trim();
      const rightsOk = document.getElementById('ordRightsCheck').checked;

      if (!client || !contactVal || !desc) {
        showToast('يرجى إدخال اسم العميل، وسيلة التواصل، ووصف المشروع');
        return;
      }
      if (!rightsOk) {
        showToast('يرجى تأكيد الموافقة على سياسة الملكية الفكرية وحماية البيانات');
        return;
      }

      const refId = `SMCS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const fileNames = validatedFiles.length ? validatedFiles.map((f) => f.name).join('، ') : 'لا توجد ملفات مرفقة';

      const payload = {
        referenceId: refId,
        studio: CFG.brandName,
        clientName: client,
        contactChannel: channel,
        contactValue: contactVal,
        serviceDepartment: ordServiceDept.value,
        subService: ordSubService.value.trim() || '—',
        dimensions: ordDimensions.value,
        outputFormat: ordFormat.value,
        durationOrTimeline: ordDuration.value.trim() || '—',
        description: desc,
        notes: document.getElementById('ordNotes').value.trim() || '—',
        referenceFiles: fileNames,
        rightsConfirmed: true,
        submittedAt: new Date().toISOString()
      };

      const summary = [
        `طلب إنتاج جديد — ${CFG.brandName}`,
        `الرقم المرجعي: ${payload.referenceId}`,
        `العميل: ${payload.clientName}`,
        `التواصل (${payload.contactChannel}): ${payload.contactValue}`,
        `القسم: ${payload.serviceDepartment}`,
        `الخدمة: ${payload.subService}`,
        `المقاسات: ${payload.dimensions}`,
        `الصيغة: ${payload.outputFormat}`,
        `المدة / الجدول: ${payload.durationOrTimeline}`,
        `الملفات المرجعية: ${payload.referenceFiles}`,
        `وصف المشروع:\n${payload.description}`,
        payload.notes !== '—' ? `ملاحظات إضافية: ${payload.notes}` : null
      ].filter(Boolean).join('\n');

      // Prepare Real WhatsApp Business & Official Email Dispatch Links
      const waUrl = `https://wa.me/${CFG.whatsappBusinessNumber}?text=${encodeURIComponent(summary)}`;
      const mailUrl = `mailto:${CFG.studioEmail}?subject=${encodeURIComponent(`[${refId}] طلب إنتاج جديد — ${payload.serviceDepartment}`)}&body=${encodeURIComponent(summary)}`;

      dispatchWhatsappLink.href = waUrl;
      dispatchEmailLink.href = mailUrl;
      dispatchSummaryPre.textContent = summary;
      dispatchPanel.classList.add('visible');

      // Operational Dispatch Step:
      // Only mark as "Server Dispatched" if a live orderWebhookUrl is configured AND returns HTTP 2xx.
      if (CFG.orderWebhookUrl) {
        dispatchStatusBadge.className = 'dispatch-status-badge status-ready';
        dispatchStatusBadge.textContent = 'جاري الإرسال إلى نظام استقبال الطلبات...';
        try {
          const res = await fetch(CFG.orderWebhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          dispatchStatusBadge.className = 'dispatch-status-badge status-sent';
          dispatchStatusBadge.textContent = 'تم تأكيد استلام الطلب فعلياً عبر نظام الاستوديو';
          dispatchHeading.textContent = `تم إرسال طلبك بنجاح — رقم المرجع ${refId}`;
          dispatchExplanation.textContent = 'تم تسجيل طلبك في قناة الاستقبال المعتمدة للاستوديو. يمكنك أيضاً متابعته فوراً عبر WhatsApp Business أدناه:';
          showToast(`تم إرسال الطلب ${refId} بنجاح`);
        } catch (_) {
          dispatchStatusBadge.className = 'dispatch-status-badge status-ready';
          dispatchStatusBadge.textContent = 'تعذّر الإرسال الآلي — أرسل الآن عبر WhatsApp Business أو البريد';
          dispatchHeading.textContent = `رقم المرجع ${refId} — يرجى إكمال الإرسال المباشر`;
          dispatchExplanation.textContent = 'لم تتأكد استجابة الخادم؛ لإتمام وصول الطلب فعلياً إلى فريق الاستوديو، اضغط على زر WhatsApp Business أو البريد الرسمي أدناه:';
          showToast('يرجى الضغط على زر WhatsApp Business لإتمام الإرسال');
        }
      } else {
        dispatchStatusBadge.className = 'dispatch-status-badge status-ready';
        dispatchStatusBadge.textContent = 'بانتظار الإرسال الفعلي عبر قناة الاستقبال المعتمدة';
        dispatchHeading.textContent = `تم إنشاء الرقم المرجعي ${refId} — أرسل طلبك الآن`;
        dispatchExplanation.textContent = 'لا يُعدّ الطلب مُرسَلاً قبل تأكيد الإرسال عبر قناة الاستقبال المعتمدة؛ اضغط «إرسال فعلي عبر WhatsApp Business» أو «إرسال عبر البريد الرسمي» لإتمام الإرسال فوراً:';
        showToast(`تم تجهيز الطلب ${refId} — اضغط زر الإرسال المعتمد`);
      }
    });

    orderForm.addEventListener('reset', () => {
      validatedFiles = [];
      if (ordFilesList) ordFilesList.innerHTML = '';
      if (dispatchPanel) dispatchPanel.classList.remove('visible');
    });
  }

  dispatchWhatsappLink?.addEventListener('click', () => {
    dispatchStatusBadge.className = 'dispatch-status-badge status-sent';
    dispatchStatusBadge.textContent = 'تم فتح قناة WhatsApp Business لإرسال الطلب';
  });

  dispatchEmailLink?.addEventListener('click', () => {
    dispatchStatusBadge.className = 'dispatch-status-badge status-sent';
    dispatchStatusBadge.textContent = 'تم فتح البريد الرسمي لإرسال الطلب';
  });

  dispatchCopyBtn?.addEventListener('click', () => {
    copyText(dispatchSummaryPre.textContent, 'تم نسخ ملخص الطلب المرجعي');
  });
})();
