export var TYPES = [
    { ar: 'كرتوني منفوخ بحد داكن', en: 'Bubbly cartoon outline',
      desc: 'thick inflated cartoon letterforms with a dark outline, a glossy highlight, and small swirl accents around the word, flat vector illustration style',
      css: function (a, b) { return 'color:' + a + ';font-weight:900;-webkit-text-stroke:8px ' + b + ';paint-order:stroke fill;text-shadow:0 8px 0 ' + b; } },
    { ar: 'حبري مستدير عريض', en: 'Chunky rounded ink',
      desc: 'chunky rounded hand-drawn ink lettering with bold uniform strokes, soft rounded terminals, subtle ink grain texture, playful modern Arabic display style',
      css: function (a) { return 'color:' + a + ';font-weight:700;text-shadow:0 0 1px ' + a; } },
    { ar: 'ستيكر بحد أبيض وظل', en: 'Sticker outline with drop shadow',
      desc: 'bold sticker-style lettering with a thick white outline, a second dark outline, and a hard black drop shadow offset to the bottom right, glossy fill with a light highlight line',
      css: function (a, b) { return 'color:' + a + ';font-weight:900;-webkit-text-stroke:14px #ffffff;paint-order:stroke fill;text-shadow:5px 6px 0 ' + b; } },
    { ar: 'هندسي حاد ومائل', en: 'Angular blocky techno',
      desc: 'angular blocky Kufi-inspired techno lettering, italic sharp cut edges, heavy stacked strokes, thick outline around the letters, bold gaming-logo look',
      css: function (a, b) { return 'color:' + a + ';font-weight:900;-webkit-text-stroke:8px ' + b + ';paint-order:stroke fill;transform:skewX(-10deg)'; } },
    { ar: 'كوفي هندسي مفرغ', en: 'Geometric Kufic stencil',
      desc: 'geometric Kufic-inspired bold lettering with sharp angles, diamond-shaped counters, stencil-like cuts, solid flat fill, strong minimal look',
      css: function (a) { return 'color:' + a + ';font-weight:900;letter-spacing:.04em'; } },
    { ar: 'ثلاثي الأبعاد مبثوق', en: '3D extruded glow',
      desc: 'bold 3D extruded lettering with a deep side extrusion, gradient highlight on the front face, soft outer glow, glossy comic-title look',
      css: function (a, b) { return 'color:' + a + ';font-weight:900;text-shadow:0 1px 0 ' + b + ',0 2px 0 ' + b + ',0 3px 0 ' + b + ',0 4px 0 ' + b + ',0 5px 0 ' + b + ',0 6px 0 ' + b + ',0 12px 22px rgba(0,0,0,.45)'; } },
    { ar: 'متدرج عريض بحد داكن', en: 'Gradient bold badge',
      desc: 'bold chunky lettering with a smooth vertical gradient fill, thick dark outline, subtle inner shadow and a small highlight, badge-like composition',
      css: function (a, b) { return 'background:linear-gradient(180deg,' + a + ',' + b + ');-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:4px ' + b + ';font-weight:900'; } },
    { ar: 'فرشاة بيضاء على أسود', en: 'White brush calligraphy',
      desc: 'expressive dry brush calligraphy with sweeping brush strokes, tapered ends, visible bristle texture, elegant flowing Arabic letterforms',
      css: function (a) { return 'color:' + a + ';font-style:italic;font-weight:700;text-shadow:2px 2px 0 rgba(0,0,0,.25)'; } },
    { ar: 'جرانج فرشاة حادة', en: 'Black grunge brush',
      desc: 'sharp black brush graffiti lettering with jagged dry-brush edges, angular cuts, thin scratch lines, bold minimal composition',
      css: function (a, b) { return 'color:' + a + ';font-weight:900;transform:skewX(-8deg);-webkit-text-stroke:2px ' + b; } }
  ];

export var FONTS = [{"id": "cairo", "name": "Cairo", "css": "Cairo, sans-serif", "ok": true, "note": "", "group": "social", "traits": "Cairo Arabic sans-serif. Modern humanist construction with moderate stroke contrast, slightly rounded terminals, open counters, smooth balanced curves. Very legible at small sizes, neutral and friendly, wide weight range from light to black. Dots are round and sit close to the letter bodies."}, {"id": "plex", "name": "IBM Plex Sans Arabic", "css": "IBM Plex Sans Arabic, sans-serif", "ok": true, "note": "", "group": "social", "traits": "IBM Plex Sans Arabic. Neo-grotesque construction with uniform monoline strokes and straight, flat-cut terminals. Neutral technical and orderly tone, crisp corners at joins, consistent horizontal baselines and generous spacing. Best for interfaces and technical or educational content."}, {"id": "zain", "name": "Zain", "css": "Zain, sans-serif", "ok": true, "note": "", "group": "social", "traits": "Zain Arabic. Soft, fluid and rounded. Curved terminals, rounded stroke ends, gently bulging bowls and smooth flowing connections between letters. Medium to heavy weights look bubbly and friendly, very popular in social media posts and carousels."}, {"id": "beiruti", "name": "Beiruti", "css": "Beiruti, sans-serif", "ok": true, "note": "", "group": "social", "traits": "Beiruti Arabic. Modern geometric display sans-serif with simple circular bowls, clean straight strokes, even stroke weight and open, minimal terminals. Contemporary and tech-leaning, excellent for subheadings and short phrases."}, {"id": "readex", "name": "Readex Pro", "css": "Readex Pro, sans-serif", "ok": true, "note": "", "group": "social", "traits": "Readex Pro Arabic. Screen-optimized sans-serif with large x-height, even strokes, clean open counters and comfortable spacing. Designed for long digital text, dashboards and app interfaces."}, {"id": "lama", "name": "Lama Sans", "css": "Lama Sans, sans-serif", "ok": false, "note": "المعاينة هنا بخط بديل لأن الخط ده مش متاح في الموقع. البرومبت بيوصف الخط، بس التطابق الحرفي الكامل بيحتاج ملف الخط نفسه.", "group": "social", "traits": "Lama Sans Arabic. Commercial modern sans-serif with clean geometric proportions, even stroke weight, flat terminals and a refined, premium corporate tone popular with Gulf and Egyptian graphic designers."}, {"id": "somar", "name": "Somar Sans", "css": "Somar Sans, sans-serif", "ok": false, "note": "المعاينة هنا بخط بديل لأن الخط ده مش متاح في الموقع. البرومبت بيوصف الخط، بس التطابق الحرفي الكامل بيحتاج ملف الخط نفسه.", "group": "social", "traits": "Somar Sans Arabic. Clean commercial sans-serif with balanced proportions, restrained curves, consistent stroke weight and a polished, professional brand look."}, {"id": "rubika", "name": "Rubika", "css": "Rubika, sans-serif", "ok": false, "note": "المعاينة هنا بخط بديل لأن الخط ده مش متاح في الموقع. البرومبت بيوصف الخط، بس التطابق الحرفي الكامل بيحتاج ملف الخط نفسه.", "group": "social", "traits": "Rubika Arabic. Rounded modern sans-serif with soft terminals, friendly curves and clear letter shapes, suited to screens and digital content."}, {"id": "reem", "name": "Reem Kufi", "css": "Reem Kufi, sans-serif", "ok": true, "note": "", "group": "display", "traits": "Reem Kufi Arabic. Kufic-inspired modern sans-serif with simplified, squared-round forms, flat horizontal strokes, geometric curves and a strong brand identity. Bold weights are heavy and blocky, great for logos and headlines with an Arabic heritage feel."}, {"id": "lalezar", "name": "Lalezar", "css": "Lalezar, sans-serif", "ok": true, "note": "", "group": "display", "traits": "Lalezar Arabic. Heavy, compact display face with very thick strokes, strong contrast between thick and thin parts, tight spacing and short counters. Poster and thumbnail style, high impact at large sizes."}, {"id": "changa", "name": "Changa", "css": "Changa, sans-serif", "ok": true, "note": "", "group": "display", "traits": "Changa Arabic. Bold, compact display sans-serif with chunky geometric shapes, short counters, punchy stroke weight and a confident, energetic impression."}, {"id": "fustat", "name": "Fustat", "css": "Fustat, sans-serif", "ok": false, "note": "المعاينة هنا بخط بديل لأن الخط ده مش متاح في الموقع. البرومبت بيوصف الخط، بس التطابق الحرفي الكامل بيحتاج ملف الخط نفسه.", "group": "display", "traits": "Fustat Arabic. Modern kufic-inspired sans-serif built from simple geometric construction, straight strokes and clean angled joins. Suited to headings and branding."}, {"id": "aref", "name": "Aref Ruqaa", "css": "Aref Ruqaa, serif", "ok": true, "note": "", "group": "display", "traits": "Aref Ruqaa Arabic. Handwritten-style Ruqaa calligraphy with angular, cut pen strokes, dynamic tilted baseline, strong horizontal sweeps and expressive dots. Modern calligraphic character for quotes, headlines and food or cafe branding."}, {"id": "messiri", "name": "El Messiri", "css": "El Messiri, sans-serif", "ok": true, "note": "", "group": "luxury", "traits": "El Messiri Arabic. Elegant geometric-humanist design with soft, slightly flared endings, refined proportions and a sophisticated, editorial feel. Widely used in fashion, beauty and lifestyle branding."}, {"id": "amiri", "name": "Amiri", "css": "Amiri, serif", "ok": true, "note": "", "group": "luxury", "traits": "Amiri Arabic. Classical Naskh-based typeface with moderate contrast, traditional letter proportions and a literary, cultural tone. Excellent for elegant and traditional compositions."}, {"id": "noto", "name": "Noto Naskh Arabic", "css": "Noto Naskh Arabic, serif", "ok": true, "note": "", "group": "luxury", "traits": "Noto Naskh Arabic. Clean, modern Naskh with balanced contrast, very readable at small sizes and steady spacing. Designed for long texts, books and magazines."}, {"id": "rakkas", "name": "Rakkas", "css": "Rakkas, sans-serif", "ok": true, "note": "", "group": "fun", "traits": "Rakkas Arabic. Heavy, playful display face with ink-like stroke shapes, sharp terminals, thick bold weight and a fun, lively personality. Popular for cafes, restaurants and event posters."}, {"id": "jomhuria", "name": "Jomhuria", "css": "Jomhuria, sans-serif", "ok": true, "note": "", "group": "fun", "traits": "Jomhuria Arabic. Very bold display face with broad, heavy strokes and a vintage poster character, modernized with clean shapes and strong impact."}, {"id": "ge", "name": "GE SS", "css": "sans-serif", "ok": false, "note": "المعاينة هنا بخط بديل لأن الخط ده مش متاح في الموقع. البرومبت بيوصف الخط، بس التطابق الحرفي الكامل بيحتاج ملف الخط نفسه.", "group": "other", "traits": "GE SS Arabic. Clean bold sans-serif with even stroke distribution, compact spacing and clear geometric contours. Description is approximate."}, {"id": "lifta", "name": "Lifta", "css": "sans-serif", "ok": false, "note": "المعاينة هنا بخط بديل لأن الخط ده مش متاح في الموقع. البرومبت بيوصف الخط، بس التطابق الحرفي الكامل بيحتاج ملف الخط نفسه.", "group": "other", "traits": "Lifta Arabic. Stylized display face with distinctive contours and strong character, deliberate rhythm between letters. Description is approximate."}, {"id": "squid", "name": "Squid", "css": "sans-serif", "ok": false, "note": "المعاينة هنا بخط بديل لأن الخط ده مش متاح في الموقع. البرومبت بيوصف الخط، بس التطابق الحرفي الكامل بيحتاج ملف الخط نفسه.", "group": "other", "traits": "Squid Arabic. Chunky heavy display lettering with bold blocky counters and high impact. Description is approximate."}];

export var LET = {
    'ا': ['plain vertical stroke, no dots', 'r'], 'أ': ['vertical stroke with a hamza on top', 'r'],
    'إ': ['vertical stroke with a hamza below', 'r'], 'آ': ['vertical stroke with a madda on top', 'r'],
    'ب': ['bowl with one dot below', 'd'], 'ت': ['bowl with two dots above', 'd'],
    'ث': ['bowl with three dots above', 'd'], 'ج': ['hook-shaped head with one dot inside the bowl', 'd'],
    'ح': ['open hook-shaped head with no dots', 'd'], 'خ': ['open hook-shaped head with one dot above', 'd'],
    'د': ['short curved shape with no dots', 'r'], 'ذ': ['short curved shape with one dot above', 'r'],
    'ر': ['short downward curve with no dots', 'r'], 'ز': ['short downward curve with one dot above', 'r'],
    'س': ['three connected teeth with no dots', 'd'], 'ش': ['three connected teeth with three dots above', 'd'],
    'ص': ['loop head on a vertical stroke, no dots', 'd'], 'ض': ['loop head on a vertical stroke with one dot above', 'd'],
    'ط': ['tall loop on a vertical stroke, no dots', 'd'], 'ظ': ['tall loop on a vertical stroke with one dot above', 'd'],
    'ع': ['open loop with a tail, no dots', 'd'], 'غ': ['open loop with a tail and one dot above', 'd'],
    'ف': ['round bowl with one dot above', 'd'], 'ق': ['round bowl with two dots above', 'd'],
    'ك': ['straight stroke with a hook, no dots', 'd'], 'ل': ['tall vertical stroke ending in a hook to the left', 'd'],
    'م': ['round loop, no dots', 'd'], 'ن': ['bowl with one dot above', 'd'],
    'ه': ['round loop with a small open tail', 'd'], 'و': ['round loop, no dots', 'r'],
    'ي': ['bowl with two dots below and no dots above', 'd'], 'ى': ['bowl with no dots', 'r'],
    'ة': ['round loop with two dots above', 'r'], 'ء': ['standalone hamza, does not connect', 'n'],
    'ئ': ['bowl with a hamza on top', 'd'], 'ؤ': ['wa-shaped curve with a hamza on top', 'r']
  };

export function analyze(word) {
    var base = Array.from(word).filter(function (ch) { return !/[\u064B-\u065F]/.test(ch); });
    var lines = [], n = 0;
    base.forEach(function (ch, k) {
      if (ch === ' ' || !LET[ch]) return;
      var info = LET[ch], prev = k > 0 ? base[k - 1] : null, next = k < base.length - 1 ? base[k + 1] : null;
      var joinsPrev = !!(prev && LET[prev] && LET[prev][1] === 'd' && info[1] !== 'n');
      var joinsNext = !!(info[1] === 'd' && next && LET[next] && LET[next][1] !== 'n');
      var pos;
      if (info[1] === 'n') pos = 'standalone: connects to nothing';
      else if (joinsPrev && joinsNext) pos = 'medial form: connects to the previous letter on its right and to the next letter on its left';
      else if (joinsPrev) pos = info[1] === 'd' ? 'final form: connects to the previous letter on its right and ends there' : 'final form: connects to the previous letter on its right and does not connect to the next letter';
      else if (joinsNext) pos = 'initial form: opens to the left and connects to the next letter';
      else pos = 'isolated form: stands alone in its full shape';
      var extra = '';
      if (ch === 'ل' && next && 'اأإآ'.indexOf(next) > -1) extra = ' Lam-alef ligature: this lam merges with the following alef into one shape.';
      n++;
      lines.push(n + '. ' + ch + ' (' + info[0] + '), ' + pos + '.' + extra);
    });
    return lines;
  }

export function buildPrompt(t, w, a, b, c, f) {
    return [
      'Create one high-resolution Arabic typography artwork on a square canvas.',
      'TEXT TO RENDER, exactly as written, letter by letter: "' + w + '"',
      'Rules for the text: it is Arabic and reads right-to-left. Keep every letter, the letter order, and every space exactly as given. Do not add, remove, replace, mirror, or reorder any letter. Do not translate or transliterate. Render no other words, no Latin letters, no digits, and no signature.',
      'TYPEFACE: ' + f.name + '. ' + f.traits + '. Use this typeface for every letter and keep its stroke weight, contrast, terminals, and spacing consistent.',
      'LETTER FORMS IN THIS WORD (follow each one exactly, in reading order):',
      analyze(w).join('\n'),
      'STYLE: ' + t.desc + '.',
      'COLORS (use exactly these hex values): main fill ' + a + ', outline and shadow ' + b + ', background ' + c + '.',
      'LAYOUT: the whole word centered with generous margins, fully visible, not cropped, with consistent style across all letters.',
      'SPELLING CHECK: before finishing, read the rendered word letter by letter and compare each one with TEXT TO RENDER and with its listed form. If any letter is wrong, missing, or in the wrong form, regenerate until it matches exactly.',
      'AVOID: misspelled or gibberish letters, broken or disconnected letter joins, wrong letter forms, stray marks, mirrored letters, watermark, mockup frame, and decorations that cover letters.'
    ].join('\n');
  }
