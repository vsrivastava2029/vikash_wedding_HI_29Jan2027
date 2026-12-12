(function () {
  /* =====================================================================
     1. TRANSLATIONS (EN / HI / HINGLISH)
  ===================================================================== */
  const I18N = {
    en: {
      tapBook: "Tap the book to open",
      musicOn: "Music On",
      musicOff: "Play Music",
      together: "Together with their families",
      groomName: "Vikash Srivastava",
      brideName: "Swatika Agrawal",
      bookInsideNames: "Vikash & Swatika",
      groomParents: "Son of Sushil Kumar Srivastava & Bala Srivastava",
      brideParents: "Daughter of Sanjay Kumar Agrawal (Giriraj) & Shashi Agrawal",
      inviteLine: "We cordially invite you to share in the joy of our wedding celebration and bless us with your presence.",
      scrollHint: "Scroll",
      saveEyebrow: "Auspicious Muhurat",
      saveHeading: "Save the Date",
      scrollDateTag: "Save The Date",
      scrollDateMain: "Friday, 29th Jan 2027",
      scrollTime: "Pheras at 2:00 AM",
      pullHint: "Pull or tap the tassel to reveal",
      addCal: "Add to calendar",
      festEyebrow: "Three Days of Joy",
      festHeading: "Wedding Festivities",
      swipeHint: "Swipe cards",
      storyEyebrow: "Captured Forever",
      storyHeading: "Our Story",
      locEyebrow: "Venue & Route",
      locHeading: "Location",
      locWeddingVenue: "Wedding Venue • Baraat & Pheras",
      locFestiveVenue: "Wedding Festive Venue • Home",
      homeTitle: "Home — Senpura, Piplani Katra",
      homeEventsNote: "Haldi, Sangeet & Matari Pujan",
      tapMap: "Tap map to open ↗",
      getDir: "Get directions",
      copyAddr: "Copy address",
      closingCelebrate: "We would be honoured by your presence as we celebrate this beautiful beginning.",
      withLove: "With Love & Warm Regards",
      families: "The Srivastava Family",
      tagline: "ONE BEAUTIFUL BEGINNING, TWO FAMILIES, A LIFETIME OF TOGETHERNESS",
      shareMoments: "Share Your Moments",
      tapCopyTag: "Tap to copy hashtag"
    },
    hi: {
      tapBook: "खोलने के लिए पुस्तक पर टैप करें",
      musicOn: "संगीत चालू",
      musicOff: "संगीत चलाएँ",
      together: "सपरिवार सादर आमंत्रण",
      groomName: "विकास श्रीवास्तव",
      brideName: "स्वातिका अग्रवाल",
      bookInsideNames: "विकास एवं स्वातिका",
      groomParents: "सुपुत्र श्री सुशील कुमार श्रीवास्तव एवं श्रीमती बाला श्रीवास्तव",
      brideParents: "सुपुत्री श्री संजय कुमार अग्रवाल (गिरिराज) एवं श्रीमती शशि अग्रवाल",
      inviteLine: "शुभ विवाह के पावन अवसर पर आपकी स्नेहमयी उपस्थिति प्रार्थनीय है",
      scrollHint: "नीचे देखें",
      saveEyebrow: "शुभ मुहूर्त",
      saveHeading: "तिथि सहेजें",
      scrollDateTag: "शुभ विवाह तिथि",
      scrollDateMain: "शुक्रवार, 29 जनवरी 2027",
      scrollTime: "शुभ फेरे रात्रि 2:00 बजे",
      pullHint: "खोलने के लिए लटकन खींचें या टैप करें",
      addCal: "कैलेंडर में जोड़ें",
      festEyebrow: "उत्सव के पावन दिन",
      festHeading: "मांगलिक कार्यक्रम",
      swipeHint: "कार्ड स्वाइप करें",
      storyEyebrow: "अनमोल यादें",
      storyHeading: "हमारी कहानी",
      locEyebrow: "विवाह स्थल व मार्ग",
      locHeading: "स्थान",
      locWeddingVenue: "विवाह स्थल • बारात व शुभ फेरे",
      locFestiveVenue: "मांगलिक उत्सव स्थल • निवास",
      homeTitle: "निवास — सेनपुरा, पिपलानी कटरा",
      homeEventsNote: "हल्दी, संगीत व मातृका पूजन",
      tapMap: "मैप खोलें ↗",
      getDir: "दिशा-निर्देश",
      copyAddr: "पता कॉपी करें",
      closingCelebrate: "इस सुंदर नई शुरुआत के उत्सव में आपकी गरिमामयी उपस्थिति हमारे लिए सम्मान की बात होगी।",
      withLove: "स्नेह एवं हार्दिक सम्मान सहित",
      families: "श्रीवास्तव परिवार",
      tagline: "एक सुंदर शुरुआत, दो परिवार, जीवन भर का साथ",
      shareMoments: "अपनी यादें साझा करें",
      tapCopyTag: "टैप कर हैशटैग कॉपी करें"
    },
    hinglish: {
      tapBook: "Kholne ke liye book par tap karein",
      musicOn: "Music On",
      musicOff: "Play Music",
      together: "Poore Parivaar Ke Saath",
      groomName: "Vikash Srivastava",
      brideName: "Swatika Agrawal",
      bookInsideNames: "Vikash & Swatika",
      groomParents: "Sushil Kumar Srivastava & Bala Srivastava ji ke suputra",
      brideParents: "Sanjay Kumar Agrawal (Giriraj) & Shashi Agrawal ji ki suputri",
      inviteLine: "Dil se aapko Shubh Vivah ka nyota hai",
      scrollHint: "Scroll karein",
      saveEyebrow: "Shubh Muhurat",
      saveHeading: "Save the Date",
      scrollDateTag: "Save The Date",
      scrollDateMain: "Friday, 29th Jan 2027",
      scrollTime: "Pheras subah 2:00 AM",
      pullHint: "Reveal karne ke liye tassel kheenchein ya tap karein",
      addCal: "Calendar mein save karein",
      festEyebrow: "Jashn Ke Teen Din",
      festHeading: "Wedding Festivities",
      swipeHint: "Cards swipe karein",
      storyEyebrow: "Kuch Khaas Pal",
      storyHeading: "Hamari Kahani",
      locEyebrow: "Venue Aur Raasta",
      locHeading: "Location",
      locWeddingVenue: "Wedding Venue • Baraat & Pheras",
      locFestiveVenue: "Wedding Festive Venue • Ghar",
      homeTitle: "Home — Senpura, Piplani Katra",
      homeEventsNote: "Haldi, Sangeet & Matari Pujan",
      tapMap: "Map kholein ↗",
      getDir: "Get directions",
      copyAddr: "Copy address",
      closingCelebrate: "Is khoobsurat shuruat ke jashn mein aapki upasthiti hamare liye garv ki baat hogi.",
      withLove: "Pyaar Aur Warm Regards Ke Saath",
      families: "Srivastava Parivaar",
      tagline: "ONE BEAUTIFUL BEGINNING, TWO FAMILIES, A LIFETIME OF TOGETHERNESS",
      shareMoments: "Share Your Moments",
      tapCopyTag: "Tap karke hashtag copy karein"
    }
  };

  const STORY_PHOTOS = [
    { src: "images/couple_01.jpg", caption: { en: "Hand in hand beneath warm golden arches", hi: "सुनहरे मेहराबों तले हाथों में हाथ", hinglish: "Sunheri roshni mein haathon mein haath" } },
    { src: "images/couple_02.jpg", caption: { en: "Quiet smiles and promises for forever", hi: "मीठी मुस्कान और जन्मों के वादे", hinglish: "Meethi muskaan aur hamesha ka vaada" } },
    { src: "images/couple_03.jpg", caption: { en: "Two hearts in calm harmony", hi: "एक-दूजे के संग सुकून का पल", hinglish: "Ek dusre ke saath poora sukoon" } },
    { src: "images/couple_04.jpg", caption: { en: "A glance that holds a lifetime", hi: "हर नज़र में बसा उम्र भर का साथ", hinglish: "Har nazar mein umr bhar ki kahani" } },
    { src: "images/couple_05.jpg", caption: { en: "Union of Two Hearts", hi: "दो दिलों का मिलन", hinglish: "Union of Two Hearts" } },
    { src: "images/couple_06.jpg", caption: { en: "Written in golden evening light", hi: "शाम की सुनहरी छटा में हमारी कहानी", hinglish: "Shaam ke ujaale mein hamara chapter" } },
    { src: "images/couple_07.jpg", caption: { en: "Counting down to sacred Varanasi Pheras", hi: "वाराणसी के पावन फेरों की ओर कदम", hinglish: "Banaras ke pheron ki ore safar" } }
  ];

  const FESTIVITIES = [
    {
      id: "haldi",
      icon: "🌼",
      name: { en: "Haldi", hi: "हल्दी समारोह", hinglish: "Haldi" },
      day: { en: "Wednesday, 27 Jan 2027", hi: "बुधवार, 27 जनवरी 2027", hinglish: "Wednesday, 27 Jan 2027" },
      time: { en: "Morning Celebrations", hi: "प्रातःकालीन उत्सव", hinglish: "Morning Celebrations" },
      place: "C-7/93 Senpura Piplani Katra, Varanasi",
      dress: { en: "Wear Pink & Yellow", hi: "गुलाबी व पीले परिधान", hinglish: "Wear Pink & Yellow" },
      swatch: "linear-gradient(135deg, #ec4899, #facc15)",
      colorName: { en: "Pink & Yellow", hi: "गुलाबी व पीला", hinglish: "Pink & Yellow" }
    },
    {
      id: "sangeet",
      icon: "💃",
      name: { en: "Sangeet", hi: "संगीत संध्या", hinglish: "Sangeet" },
      day: { en: "Wednesday, 27 Jan 2027", hi: "बुधवार, 27 जनवरी 2027", hinglish: "Wednesday, 27 Jan 2027" },
      time: { en: "Evening Celebrations", hi: "संध्या उत्सव", hinglish: "Evening Celebrations" },
      place: "C-7/93 Senpura Piplani Katra, Varanasi"
    },
    {
      id: "matari",
      icon: "🪔",
      name: { en: "Matari Pujan", hi: "मातृका पूजन", hinglish: "Matari Pujan" },
      day: { en: "Thursday, 28 Jan 2027", hi: "गुरुवार, 28 जनवरी 2027", hinglish: "Thursday, 28 Jan 2027" },
      time: { en: "Traditional Rituals", hi: "पारंपरिक पूजा", hinglish: "Traditional Rituals" },
      place: "C-7/93 Senpura Piplani Katra, Varanasi"
    },
    {
      id: "pheras",
      icon: "🔥",
      name: { en: "Baraat & Pheras", hi: "बारात व शुभ फेरे", hinglish: "Baraat & Pheras" },
      day: { en: "Friday, 29 Jan 2027", hi: "शुक्रवार, 29 जनवरी 2027", hinglish: "Friday, 29 Jan 2027" },
      time: { en: "Pheras at 2:00 AM", hi: "फेरे रात्रि 2:00 बजे", hinglish: "Pheras at 2:00 AM" },
      place: "Vistara CourtYard, Varanasi"
    }
  ];

  let currentLang = "hi";
  let festIndex = 0;
  let storyIndex = 0;
  let scrollRevealed = false;
  let namesTyped = false;
  const sceneSprites = {};

  /* =====================================================================
     2. PRE-RENDER SPRITES ONCE (3D Roses, Marigolds, Blurred Hero, 4 Function Scenes)
  ===================================================================== */
  function renderRoseSprite(soft) {
    const c = document.createElement("canvas");
    c.width = 220;
    c.height = 220;
    const ctx = c.getContext("2d");
    ctx.translate(110, 110);

    if (soft) ctx.filter = "blur(4px)";

    // Soft 3D leaves
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 3 + 0.4);
      const lg = ctx.createLinearGradient(0, 0, 88, 22);
      lg.addColorStop(0, "#355e3b");
      lg.addColorStop(1, "#6b8e63");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.ellipse(54, 12, 34, 14, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Layered 3D rose petals (blush & wine rose shading)
    const rings = [
      { count: 7, r: 46, size: 32, c1: "#f5c2c0", c2: "#b44c5e" },
      { count: 6, r: 30, size: 25, c1: "#f9d6d3", c2: "#992c40" },
      { count: 5, r: 16, size: 18, c1: "#fdeae8", c2: "#7d1d30" }
    ];
    rings.forEach((ring, ri) => {
      for (let i = 0; i < ring.count; i++) {
        const ang = (i * Math.PI * 2) / ring.count + ri * 0.45;
        ctx.save();
        ctx.rotate(ang);
        const pg = ctx.createRadialGradient(ring.r * 0.7, -4, 3, ring.r, 0, ring.size);
        pg.addColorStop(0, ring.c1);
        pg.addColorStop(1, ring.c2);
        ctx.fillStyle = pg;
        ctx.shadowColor = "rgba(45, 10, 18, 0.25)";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.ellipse(ring.r, 0, ring.size * 0.78, ring.size * 0.95, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });

    // Inner velvet spiral heart
    const cg = ctx.createRadialGradient(-3, -3, 2, 0, 0, 18);
    cg.addColorStop(0, "#fde3e0");
    cg.addColorStop(1, "#6e1f2f");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();

    return c.toDataURL("image/png");
  }

  function renderMarigoldStrand() {
    const c = document.createElement("canvas");
    c.width = 72;
    c.height = 150;
    const ctx = c.getContext("2d");

    // Gold thread
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(36, 0);
    ctx.lineTo(36, 134);
    ctx.stroke();

    // 3 Marigold blooms + jasmine beads
    [24, 62, 100].forEach((y, idx) => {
      const r = 15 - idx * 1.2;
      const g = ctx.createRadialGradient(32, y - 4, 2, 36, y, r);
      g.addColorStop(0, "#ffe46b");
      g.addColorStop(0.6, "#f59e0b");
      g.addColorStop(1, "#b45309");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(36, y, r, 0, Math.PI * 2);
      ctx.fill();

      // Scallop texture
      ctx.strokeStyle = "rgba(255, 245, 180, 0.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(36, y, r * 0.55, 0, Math.PI * 2);
      ctx.stroke();

      // White jasmine bud between
      if (idx < 2) {
        ctx.fillStyle = "#fffdf6";
        ctx.beginPath();
        ctx.arc(36, y + 19, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Bell tip
    ctx.fillStyle = "#d4af37";
    ctx.beginPath();
    ctx.moveTo(28, 128);
    ctx.lineTo(44, 128);
    ctx.lineTo(36, 116);
    ctx.closePath();
    ctx.fill();

    return c.toDataURL("image/png");
  }

  function renderFunctionScene(type) {
    const c = document.createElement("canvas");
    c.width = 360;
    c.height = 480;
    const ctx = c.getContext("2d");

    // Blurred warm illustrated artwork rendered ONCE
    if (type === "haldi") {
      const g = ctx.createLinearGradient(0, 0, 360, 480);
      g.addColorStop(0, "#fef08a");
      g.addColorStop(0.5, "#facc15");
      g.addColorStop(1, "#eab308");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 360, 480);
      ctx.filter = "blur(10px)";
      // Marigold hanging garlands & sunlit bokeh
      for (let x = 25; x < 350; x += 48) {
        for (let y = 20; y < 220; y += 34) {
          ctx.fillStyle = y % 68 === 20 ? "#fef9c3" : "#f59e0b";
          ctx.beginPath();
          ctx.arc(x + Math.sin(y) * 5, y, 16, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = "rgba(254, 249, 195, 0.72)";
      ctx.beginPath();
      ctx.arc(180, 260, 96, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === "sangeet") {
      const g = ctx.createLinearGradient(0, 0, 360, 480);
      g.addColorStop(0, "#1c1f4a");
      g.addColorStop(0.55, "#4f183b");
      g.addColorStop(1, "#2a0915");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 360, 480);
      ctx.filter = "blur(8px)";
      // Fairy lights arc
      for (let i = 0; i < 16; i++) {
        const x = 20 + i * 22;
        const y = 40 + Math.sin(i * 0.4) * 35;
        ctx.fillStyle = i % 2 ? "#fde68a" : "#f472b6";
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      // Dancing couple silhouettes
      ctx.fillStyle = "rgba(253, 224, 71, 0.36)";
      ctx.beginPath();
      ctx.ellipse(145, 250, 36, 76, -0.2, 0, Math.PI * 2);
      ctx.ellipse(215, 245, 42, 74, 0.25, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === "matari") {
      const g = ctx.createLinearGradient(0, 0, 360, 480);
      g.addColorStop(0, "#5c3d2e");
      g.addColorStop(0.55, "#8b6346");
      g.addColorStop(1, "#3b171b");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 360, 480);
      ctx.filter = "blur(9px)";
      // Mehendi / Rangoli floral mandala glow
      ctx.strokeStyle = "rgba(250, 225, 175, 0.55)";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(180, 210, 82, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(251, 191, 36, 0.45)";
      ctx.beginPath();
      ctx.arc(180, 210, 36, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Pheras: Mandap & Sacred Agni Fire
      const g = ctx.createLinearGradient(0, 0, 360, 480);
      g.addColorStop(0, "#590d1b");
      g.addColorStop(0.55, "#881327");
      g.addColorStop(1, "#2a040b");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 360, 480);
      ctx.filter = "blur(9px)";
      // Mandap pillars
      ctx.fillStyle = "rgba(232, 207, 136, 0.35)";
      ctx.fillRect(46, 70, 22, 270);
      ctx.fillRect(292, 70, 22, 270);
      ctx.fillRect(40, 62, 280, 26);
      // Sacred fire glow
      const fg = ctx.createRadialGradient(180, 275, 8, 180, 265, 85);
      fg.addColorStop(0, "rgba(254, 240, 138, 0.95)");
      fg.addColorStop(0.5, "rgba(249, 115, 22, 0.65)");
      fg.addColorStop(1, "rgba(249, 115, 22, 0)");
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(180, 265, 85, 0, Math.PI * 2);
      ctx.fill();
    }

    return c.toDataURL("image/jpeg", 0.82);
  }

  function createPreBlurredPhoto(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = 540;
        c.height = 810;
        const ctx = c.getContext("2d");
        ctx.filter = "blur(1.8px)";
        ctx.drawImage(img, -8, -8, c.width + 16, c.height + 16);
        try {
          resolve(c.toDataURL("image/jpeg", 0.86));
        } catch (err) {
          document.getElementById("heroBlurredPhoto").style.filter = "blur(1.8px)";
          resolve(src);
        }
      };
      img.onerror = () => resolve(src);
      img.src = src;
    });
  }

  function populateDecor() {
    const crispRose = renderRoseSprite(false);
    const softRose = renderRoseSprite(true);
    const strand = renderMarigoldStrand();

    document.querySelectorAll("[data-rose='crisp']").forEach((el) => { el.src = crispRose; });
    document.querySelectorAll("[data-rose='soft']").forEach((el) => { el.src = softRose; });

    // Hanging marigold garlands (2 left + center gap for floating hashtag + 2 right)
    const gLayer = document.getElementById("garlandLayer");
    for (let i = 0; i < 4; i++) {
      if (i === 2) {
        const spacer = document.createElement("div");
        spacer.style.flex = "1";
        gLayer.appendChild(spacer);
      }
      const img = document.createElement("img");
      img.src = strand;
      img.className = "garland-strand";
      img.alt = "";
      gLayer.appendChild(img);
    }

    // Fixed parallax 3D roses
    const rLayer = document.getElementById("roseLayer");
    ["tl", "tr", "bl", "br", "mid-l", "mid-r"].forEach((pos) => {
      const wrap = document.createElement("div");
      wrap.className = `corner-rose-wrap ${pos}`;
      wrap.dataset.pos = pos;
      const img = document.createElement("img");
      img.src = crispRose;
      img.className = "corner-rose";
      img.alt = "";
      wrap.appendChild(img);
      rLayer.appendChild(wrap);
    });

    sceneSprites.haldi = renderFunctionScene("haldi");
    sceneSprites.sangeet = renderFunctionScene("sangeet");
    sceneSprites.matari = renderFunctionScene("matari");
    sceneSprites.pheras = renderFunctionScene("pheras");
  }

  /* =====================================================================
     3. WEDDING BACKGROUND MUSIC (music/wedding_song.mp3)
  ===================================================================== */
  const Music = (function () {
    const AUDIO_PATH = "music/wedding_song.mp3";
    const TARGET_VOL = 0.85;
    let audio = null;
    let playing = false;
    let fadeTimer = null;

    function ensureAudio() {
      if (!audio) {
        audio = new Audio(AUDIO_PATH);
        audio.loop = true;
        audio.preload = "auto";
        audio.volume = 0;
      }
      return audio;
    }

    function clearFade() {
      if (fadeTimer) {
        clearInterval(fadeTimer);
        fadeTimer = null;
      }
    }

    function rampVolume(from, to, durationMs, onDone) {
      clearFade();
      if (!audio) return;
      const steps = Math.max(1, Math.round(durationMs / 40));
      let current = 0;
      audio.volume = from;
      fadeTimer = setInterval(() => {
        current++;
        const t = Math.min(1, current / steps);
        if (audio) audio.volume = Math.max(0, Math.min(1, from + (to - from) * t));
        if (t >= 1) {
          clearFade();
          if (onDone) onDone();
        }
      }, 40);
    }

    function fadeIn() {
      if (document.hidden || playing) return;
      const a = ensureAudio();
      clearFade();
      playing = true;
      a.volume = 0.02;
      const p = a.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          playing = false;
          syncMusicUI();
        });
      }
      rampVolume(0.02, TARGET_VOL, 1800);
      syncMusicUI();
    }

    function pause(immediate) {
      if (!playing && (!audio || audio.paused)) return;
      playing = false;
      clearFade();
      if (audio) {
        if (immediate) {
          audio.volume = 0;
          audio.pause();
        } else {
          const startVol = audio.volume || TARGET_VOL;
          rampVolume(startVol, 0, 350, () => {
            if (!playing && audio) audio.pause();
          });
        }
      }
      syncMusicUI();
    }

    function toggle() { playing ? pause(false) : fadeIn(); }
    return { fadeIn, pause, toggle, isPlaying: () => playing };
  })();

  function syncMusicUI() {
    const btn = document.getElementById("musicBtn");
    const lbl = document.getElementById("musicLabel");
    const on = Music.isPlaying();
    btn.classList.toggle("playing", on);
    lbl.textContent = I18N[currentLang][on ? "musicOn" : "musicOff"];
  }

  /* =====================================================================
     4. PETALS & CONFETTI CANVAS (PAUSES WHEN TAB HIDDEN)
  ===================================================================== */
  const pCanvas = document.getElementById("petalsCanvas");
  const pCtx = pCanvas.getContext("2d");
  let particles = [];
  let petalsRunning = false;

  function sizeCanvas() {
    pCanvas.width = Math.min(window.innerWidth, 440);
    pCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", sizeCanvas);
  sizeCanvas();

  function burstParticles(count, confetti) {
    const colors = confetti
      ? ["#d4af37", "#f59e0b", "#9e1b24", "#fbcfe8", "#fde68a"]
      : ["rgba(245, 194, 192, 0.78)", "rgba(212, 175, 55, 0.72)", "rgba(110, 31, 47, 0.55)"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: confetti ? pCanvas.width * 0.5 + (Math.random() - 0.5) * 90 : Math.random() * pCanvas.width,
        y: confetti ? pCanvas.height * 0.42 : -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * (confetti ? 5.2 : 0.9),
        vy: confetti ? -3.5 + Math.random() * 4.5 : 0.8 + Math.random() * 1.1,
        r: confetti ? 4 + Math.random() * 4 : 4 + Math.random() * 4,
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.08,
        color: colors[i % colors.length],
        ambient: !confetti
      });
    }
    if (!petalsRunning) {
      petalsRunning = true;
      requestAnimationFrame(drawParticles);
    }
  }

  function drawParticles() {
    if (document.hidden) {
      petalsRunning = false;
      return;
    }
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx + Math.sin(p.y * 0.02) * 0.35;
      p.y += p.vy;
      p.rot += p.vr;
      if (!p.ambient && p.vy < 2.6) p.vy += 0.09;

      if (p.y > pCanvas.height + 24) {
        if (p.ambient && particles.filter((x) => x.ambient).length <= 16) {
          p.y = -15;
          p.x = Math.random() * pCanvas.width;
        } else {
          particles.splice(i, 1);
          continue;
        }
      }

      pCtx.save();
      pCtx.translate(p.x, p.y);
      pCtx.rotate(p.rot);
      pCtx.fillStyle = p.color;
      pCtx.beginPath();
      pCtx.ellipse(0, 0, p.r * 1.35, p.r * 0.72, 0, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.restore();
    }
    if (particles.length > 0) requestAnimationFrame(drawParticles);
    else petalsRunning = false;
  }

  function stopMusicInBackground() {
    if (Music.isPlaying()) {
      Music.pause(true);
    }
  }

  function handleVisibilityChange() {
    if (document.hidden || document.visibilityState === "hidden") {
      stopMusicInBackground();
    } else if (particles.length > 0 && !petalsRunning) {
      petalsRunning = true;
      requestAnimationFrame(drawParticles);
    }
  }

  document.addEventListener("visibilitychange", handleVisibilityChange);
  document.addEventListener("webkitvisibilitychange", handleVisibilityChange);
  window.addEventListener("pagehide", stopMusicInBackground);
  window.addEventListener("beforeunload", stopMusicInBackground);
  window.addEventListener("freeze", stopMusicInBackground);

  /* =====================================================================
     5. LETTER-BY-LETTER TYPING ON FIRST PAGE
  ===================================================================== */
  let typingTimers = [];

  function clearTypingTimers() {
    typingTimers.forEach((id) => clearTimeout(id));
    typingTimers = [];
  }

  function typeText(el, text, delayStart, stepMs, instant) {
    el.setAttribute("aria-label", text);
    el.innerHTML = "";
    const isDevanagari = /[\u0900-\u097F]/.test(text);
    const tokens = isDevanagari ? text.split(/(\s+)/) : Array.from(text);
    const tokenStep = isDevanagari ? Math.max(stepMs * 4, 180) : stepMs;
    const spans = [];

    tokens.forEach((tok) => {
      if (!tok) return;
      const s = document.createElement("span");
      s.className = "typed-char" + (instant ? " in" : "");
      s.textContent = /^\s+$/.test(tok) ? "\u00A0" : tok;
      el.appendChild(s);
      if (!instant) spans.push(s);
    });

    if (!instant) {
      spans.forEach((s, idx) => {
        typingTimers.push(setTimeout(() => s.classList.add("in"), delayStart + idx * tokenStep));
      });
    }
  }

  function renderHeroNames(instant) {
    const dict = I18N[currentLang];
    clearTypingTimers();
    if (instant) {
      typeText(document.getElementById("groomTyped"), dict.groomName, 0, 0, true);
      typeText(document.getElementById("brideTyped"), dict.brideName, 0, 0, true);
      return;
    }
    typeText(document.getElementById("groomTyped"), dict.groomName, 180, 48, false);
    typeText(document.getElementById("brideTyped"), dict.brideName, 1080, 48, false);
  }

  function startHeroTyping() {
    if (namesTyped) return;
    namesTyped = true;
    renderHeroNames(false);
  }

  /* =====================================================================
     6. PULL-TO-REVEAL GOLDEN SCROLL
  ===================================================================== */
  const scrollParchment = document.getElementById("scrollParchment");
  const tassel = document.getElementById("tasselHandle");
  const pullHint = document.getElementById("pullHint");

  function revealScroll() {
    if (scrollRevealed) return;
    scrollRevealed = true;
    scrollParchment.classList.add("unrolled");
    pullHint.classList.add("hide");
    tassel.style.transform = "translateY(0)";
    burstParticles(32, true);
  }

  let dragStartY = null;
  tassel.addEventListener("pointerdown", (e) => {
    if (scrollRevealed) return;
    dragStartY = e.clientY;
    tassel.setPointerCapture(e.pointerId);
  });
  tassel.addEventListener("pointermove", (e) => {
    if (dragStartY === null || scrollRevealed) return;
    const dy = Math.max(0, Math.min(72, e.clientY - dragStartY));
    tassel.style.transform = `translateY(${dy}px)`;
    scrollParchment.style.height = `${26 + dy * 1.4}px`;
    if (dy > 44) {
      dragStartY = null;
      scrollParchment.style.height = "";
      revealScroll();
    }
  });
  tassel.addEventListener("pointerup", () => {
    if (dragStartY === null) return;
    dragStartY = null;
    scrollParchment.style.height = "";
    revealScroll();
  });
  tassel.addEventListener("click", revealScroll);

  /* =====================================================================
     7. 3D FESTIVITIES CAROUSEL (LOOPING, ONE CARD PER SWIPE)
  ===================================================================== */
  const festWrap = document.getElementById("festCarousel");

  function renderFestivities() {
    festWrap.innerHTML = "";
    FESTIVITIES.forEach((fn, idx) => {
      const card = document.createElement("div");
      card.className = "fn-card-3d" + (fn.id === "haldi" ? " is-haldi" : "");
      const dressMarkup = fn.dress
        ? `
          <div class="dress-row-3d">
            <span>👗 ${fn.dress[currentLang]}</span>
            <span>${fn.colorName[currentLang]}<span class="swatch-dot" style="background:${fn.swatch};"></span></span>
          </div>`
        : `<div class="fn-ornament-bar" aria-hidden="true">✦ &nbsp; ✦ &nbsp; ✦</div>`;
      card.innerHTML = `
        <img class="fn-scene-bg" src="${sceneSprites[fn.id]}" alt="" />
        <div class="neighbor-veil"></div>
        <div class="fn-card-overlay">
          <div class="fn-anim-icon pauseable">${fn.icon}</div>
          <div>
            <h3 class="fn-title-3d">${fn.name[currentLang]}</h3>
            <p class="fn-detail-line">📅 ${fn.day[currentLang]}</p>
            <p class="fn-detail-line">⏰ ${fn.time[currentLang]}</p>
            <p class="fn-detail-line">📍 ${fn.place}</p>
          </div>
          ${dressMarkup}
        </div>
      `;
      card.addEventListener("click", () => {
        if (idx !== festIndex) {
          festIndex = idx;
          layoutCarousel(festWrap, festIndex, FESTIVITIES.length);
        }
      });
      festWrap.appendChild(card);
    });
    layoutCarousel(festWrap, festIndex, FESTIVITIES.length);
  }

  /* =====================================================================
     8. 3D OUR STORY CAROUSEL
  ===================================================================== */
  const storyWrap = document.getElementById("storyCarousel");
  const storyDots = document.getElementById("storyDots");

  function renderStory() {
    storyWrap.innerHTML = "";
    storyDots.innerHTML = "";
    STORY_PHOTOS.forEach((p, idx) => {
      const card = document.createElement("div");
      card.className = "story-card-3d";
      card.innerHTML = `
        <img class="main-photo" src="${p.src}" alt="Couple photo ${idx + 1}" />
        <div class="story-caption-box">${p.caption[currentLang]}</div>
      `;
      card.addEventListener("click", () => {
        if (idx !== storyIndex) {
          storyIndex = idx;
          layoutCarousel(storyWrap, storyIndex, STORY_PHOTOS.length);
          syncStoryDots();
        }
      });
      storyWrap.appendChild(card);

      const dot = document.createElement("button");
      dot.className = "dot-pip" + (idx === storyIndex ? " active" : "");
      dot.type = "button";
      dot.addEventListener("click", () => {
        storyIndex = idx;
        layoutCarousel(storyWrap, storyIndex, STORY_PHOTOS.length);
        syncStoryDots();
      });
      storyDots.appendChild(dot);
    });
    layoutCarousel(storyWrap, storyIndex, STORY_PHOTOS.length);
  }

  function syncStoryDots() {
    storyDots.querySelectorAll(".dot-pip").forEach((d, i) => d.classList.toggle("active", i === storyIndex));
  }

  function layoutCarousel(container, activeIdx, total) {
    const cards = container.children;
    for (let i = 0; i < total; i++) {
      let offset = i - activeIdx;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const card = cards[i];
      const abs = Math.abs(offset);
      card.classList.toggle("is-side", offset !== 0);

      if (offset === 0) {
        card.style.transform = "translate3d(-50%, 0, 0) scale(1) rotateY(0deg)";
        card.style.opacity = "1";
        card.style.zIndex = "5";
      } else if (abs === 1) {
        const dir = offset > 0 ? 1 : -1;
        card.style.transform = `translate3d(calc(-50% + ${dir * 138}px), 10px, -110px) scale(0.84) rotateY(${-dir * 22}deg)`;
        card.style.opacity = "0.78";
        card.style.zIndex = "3";
      } else {
        const dir = offset > 0 ? 1 : -1;
        card.style.transform = `translate3d(calc(-50% + ${dir * 210}px), 18px, -220px) scale(0.68) rotateY(${-dir * 32}deg)`;
        card.style.opacity = "0";
        card.style.zIndex = "1";
      }
    }
  }

  function bindSwipe(el, onSwipe) {
    let sx = null;
    el.addEventListener("pointerdown", (e) => { sx = e.clientX; });
    el.addEventListener("pointerup", (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      sx = null;
      if (Math.abs(dx) > 36) onSwipe(dx < 0 ? 1 : -1);
    });
  }

  bindSwipe(festWrap, (dir) => {
    festIndex = (festIndex + dir + FESTIVITIES.length) % FESTIVITIES.length;
    layoutCarousel(festWrap, festIndex, FESTIVITIES.length);
  });
  document.getElementById("festPrev").addEventListener("click", () => {
    festIndex = (festIndex - 1 + FESTIVITIES.length) % FESTIVITIES.length;
    layoutCarousel(festWrap, festIndex, FESTIVITIES.length);
  });
  document.getElementById("festNext").addEventListener("click", () => {
    festIndex = (festIndex + 1) % FESTIVITIES.length;
    layoutCarousel(festWrap, festIndex, FESTIVITIES.length);
  });

  bindSwipe(storyWrap, (dir) => {
    storyIndex = (storyIndex + dir + STORY_PHOTOS.length) % STORY_PHOTOS.length;
    layoutCarousel(storyWrap, storyIndex, STORY_PHOTOS.length);
    syncStoryDots();
  });

  /* =====================================================================
     9. SCROLL PARALLAX (CORNER ROSES + MARIGOLD GARLANDS + INTERSECTION OBSERVER)
  ===================================================================== */
  let tickingScroll = false;
  function updateScrollParallax() {
    tickingScroll = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const swing = Math.sin(y * 0.022) * 7;

    document.querySelectorAll(".garland-strand").forEach((g, idx) => {
      g.style.transform = `rotate(${swing * (idx % 2 === 0 ? 1 : -0.8)}deg)`;
    });

    document.querySelectorAll(".corner-rose-wrap").forEach((r) => {
      const pos = r.dataset.pos;
      const dir = pos.includes("l") ? -1 : 1;
      const shiftY = Math.sin(y * 0.005 + dir) * 14;
      r.style.transform = `translate3d(0, ${shiftY}px, 0)`;
    });
  }

  window.addEventListener("scroll", () => {
    if (!tickingScroll) {
      tickingScroll = true;
      requestAnimationFrame(updateScrollParallax);
    }
  }, { passive: true });

  const secObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("in-view", entry.isIntersecting);
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".anim-scope").forEach((s) => secObserver.observe(s));

  /* =====================================================================
     10. COUNTDOWN, CALENDAR, COPY, LANGUAGE & PRELOADER
  ===================================================================== */
  const targetTs = new Date("2027-01-29T02:00:00+05:30").getTime();
  function updateCountdown() {
    const diff = Math.max(0, targetTs - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff / 3600000) % 24);
    const m = Math.floor((diff / 60000) % 60);
    const s = Math.floor((diff / 1000) % 60);
    document.getElementById("countdownLine").textContent =
      `${d} days · ${String(h).padStart(2, "0")} hrs · ${String(m).padStart(2, "0")} min · ${String(s).padStart(2, "0")} sec`;
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2400);
  }

  document.getElementById("addCalBtn").addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "UID:vikash-swatika-20270129@varanasi",
      "DTSTART:20270128T203000Z",
      "DTEND:20270129T003000Z",
      "SUMMARY:Vikash & Swatika Wedding (Baraat & Pheras)",
      "LOCATION:Vistara CourtYard, Harahua Babatpur Airport Road, Varanasi",
      "DESCRIPTION:Pheras at 2:00 AM IST on Friday 29th Jan 2027.",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Vikash-Swatika-Wedding-2027.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Calendar invite saved 📅");
  });

  async function copyWeddingHashtag() {
    const tag = "#TalesOfViSwa";
    try {
      await navigator.clipboard.writeText(tag);
      showToast(`Copied ${tag} ✨`);
    } catch {
      showToast(tag);
    }
  }

  document.getElementById("floatingHashtag").addEventListener("click", copyWeddingHashtag);
  document.getElementById("closingHashtagBtn").addEventListener("click", copyWeddingHashtag);

  document.querySelectorAll("[data-copy-addr]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const addr = btn.dataset.copyAddr;
      try {
        await navigator.clipboard.writeText(addr);
        showToast("Address copied!");
      } catch {
        showToast(addr);
      }
    });
  });

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    if (namesTyped) {
      renderHeroNames(true);
    } else {
      document.getElementById("groomTyped").setAttribute("aria-label", dict.groomName);
      document.getElementById("brideTyped").setAttribute("aria-label", dict.brideName);
    }
    syncMusicUI();
    renderFestivities();
    renderStory();
  }

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => applyLanguage(b.dataset.lang));
  });
  document.getElementById("musicBtn").addEventListener("click", () => Music.toggle());

  function forceScrollTop() {
    const prevDoc = document.documentElement.style.scrollBehavior;
    const prevBody = document.body.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    document.body.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = prevDoc;
      document.body.style.scrollBehavior = prevBody;
    });
  }

  window.addEventListener("load", () => setTimeout(forceScrollTop, 0));
  window.addEventListener("pageshow", () => {
    if (!document.getElementById("bookScene").classList.contains("opening")) {
      forceScrollTop();
    }
  });

  /* Opening 3D Book Interaction */
  function openBook() {
    const scene = document.getElementById("bookScene");
    const stage = document.getElementById("openingStage");
    if (scene.classList.contains("opening")) return;
    document.documentElement.classList.remove("book-locked");
    document.body.classList.remove("book-locked");
    forceScrollTop();
    scene.classList.add("opening");
    document.getElementById("tapPrompt").style.opacity = "0";
    Music.fadeIn();

    setTimeout(() => {
      forceScrollTop();
      stage.classList.add("zooming");
      document.getElementById("garlandLayer").classList.add("visible");
      document.getElementById("roseLayer").classList.add("visible");
      document.getElementById("floatingControls").classList.add("visible");
      document.getElementById("floatingHashtag").classList.add("visible");
      burstParticles(26, false);
      startHeroTyping();
    }, 720);

    setTimeout(() => {
      stage.style.display = "none";
    }, 1750);
  }

  document.getElementById("bookScene").addEventListener("click", openBook);
  document.getElementById("tapPrompt").addEventListener("click", openBook);

  // Subtle opening stage rose parallax on pointer move
  document.getElementById("openingStage").addEventListener("pointermove", (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 18;
    const ny = (e.clientY / window.innerHeight - 0.5) * 18;
    document.querySelectorAll(".stage-rose").forEach((r) => {
      const depth = r.classList.contains("front-1") || r.classList.contains("front-2") ? 1.4 : -0.7;
      r.style.transform = `translate3d(${nx * depth}px, ${ny * depth}px, 0)`;
    });
  }, { passive: true });

  /* =====================================================================
     11. PRELOAD ALL ASSETS BEHIND THE LOADER
  ===================================================================== */
  async function boot() {
    forceScrollTop();
    populateDecor();
    applyLanguage("hi");

    const preBlurPromise = createPreBlurredPhoto("images/couple_01.jpg").then((uri) => {
      document.getElementById("heroBlurredPhoto").src = uri;
    });

    const imgPromises = Array.from(document.images).map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise((res) => {
        img.addEventListener("load", res, { once: true });
        img.addEventListener("error", res, { once: true });
      });
    });

    const fontsReady = document.fonts && document.fonts.ready
      ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))])
      : Promise.resolve();

    await Promise.all([preBlurPromise, ...imgPromises, fontsReady]);

    document.getElementById("loaderBox").classList.add("hidden");
    document.getElementById("bookScene").classList.add("ready");
    document.getElementById("tapPrompt").classList.add("ready");
  }

  boot();
})();
