export const NS = "http://www.w3.org/2000/svg";

export const DEG = Math.PI / 180;

export const ANGLES = [
  {
    id: "low", ar: "زاوية منخفضة", en: "Low Angle", group: "vertical", groupAr: "عمودية",
    diagram: "side", elev: 15, R: 105,
    desc: "الكاميرا منخفضة وتنظر للأعلى. تضخم العنصر وتمنحه هيبة وقوة وسيطرة.",
    use: "الأبطال، الشخصيات المسيطرة، المباني الشامخة."
  },
  {
    id: "worm", ar: "منظور عين الدودة", en: "Worm's-Eye View", group: "vertical", groupAr: "عمودية",
    diagram: "side", cam: [236, 140],
    desc: "زاوية منخفضة جداً تكاد تلامس الأرض وتنظر للأعلى بحدة. تعطي إحساساً بالضخامة القصوى أو الدوار.",
    use: "المشاهد الدرامية، إبراز الارتفاع الشاهق، لحظات الرعب أو الإثارة."
  },
  {
    id: "high", ar: "زاوية مرتفعة", en: "High Angle", group: "vertical", groupAr: "عمودية",
    diagram: "side", elev: 50, R: 105,
    desc: "الكاميرا أعلى من العنصر وتنظر للأسفل. تُظهر العنصر أصغر حجماً أو أضعف، وتوضح علاقته بالمحيط.",
    use: "إظهار الضعف أو الوحدة، وإعطاء صورة عن المكان المحيط."
  },
  {
    id: "birds", ar: "عين الطائر", en: "Bird's-Eye View", group: "vertical", groupAr: "عمودية",
    diagram: "side", elev: 90, R: 105,
    desc: "الكاميرا عمودية من الأعلى مباشرة، غالباً 90 درجة. ممتازة للخرائط والتخطيط وترتيب العناصر ولقطات الـ Flat-lay.",
    use: "الخرائط، المخططات، ترتيب الطعام أو المنتجات، المشاهد الجماعية."
  },
  {
    id: "ots", ar: "من فوق الكتف", en: "Over-the-Shoulder (OTS)", group: "side", groupAr: "جانبية وخلفية",
    diagram: "top", az: 155,
    desc: "الكاميرا خلف كتف شخصية لتُظهر ما تنظر إليه أو تتفاعل معه. تعزز العمق وتُشرك المشاهد في الحوار أو الموقف.",
    use: "المحادثات، المواجهات، الإحساس بأن المشاهد جزء من الموقف."
  },
  {
    id: "pov", ar: "وجهة نظر الشخصية", en: "POV (Point of View)", group: "side", groupAr: "جانبية وخلفية",
    diagram: "top", az: 0, R: 60,
    desc: "الكاميرا تحل محل عين الشخصية تماماً، بحيث يرى المشاهد ما تراه الشخصية مباشرة.",
    use: "الأفلام الرعب، الألعاب، إدخال المشاهد في تجربة الشخصية."
  },
  {
    id: "profile", ar: "زاوية جانبية صِرفة", en: "Profile / Side Angle", group: "side", groupAr: "جانبية وخلفية",
    diagram: "top", az: 90,
    desc: "الكاميرا بزاوية 90 درجة من الجانب. تبرز الخطوط الخارجية والسرعة أو المواجهة الجانبية بين عنصرين.",
    use: "الحركة والسباقات، البورتريه الكلاسيكي، المقارنة بين شخصيتين."
  },
  {
    id: "threeq", ar: "زاوية ثلاثة أرباع", en: "Three-Quarter Angle", group: "side", groupAr: "جانبية وخلفية",
    diagram: "top", az: 40,
    desc: "الكاميرا مائلة بين الأمام والجانب (حوالي 30 إلى 45 درجة). تمنح عمقاً ثلاثي الأبعاد أفضل من المواجهة المسطحة.",
    use: "البورتريه، تصوير المنتجات، أغلب لقطات الشخصيات."
  },
  {
    id: "rear", ar: "زاوية خلفية", en: "Rear / Back Angle", group: "side", groupAr: "جانبية وخلفية",
    diagram: "top", az: 180,
    desc: "الكاميرا من خلف العنصر أو الشخصية، وتُستخدم لمتابعة الحركة أو إبقاء الهوية أو الغموض.",
    use: "مشاهد المطاردة، الدخول إلى مكان، إخفاء وجه الشخصية."
  },
  {
    id: "dutch", ar: "الزاوية الهولندية", en: "Dutch Angle / Canted Angle", group: "special", groupAr: "مائلة وخاصة",
    diagram: "dutch",
    desc: "إمالة محور الكاميرا أفقياً بحيث يميل الأفق. تعبر عن التوتر والخلل والفوضى أو الحركة السريعة.",
    use: "أفلام الإثارة والتشويق، لحظات الارتباك النفسي."
  },
  {
    id: "iso", ar: "المنظور الأيزومتري", en: "Isometric View", group: "special", groupAr: "مائلة وخاصة",
    diagram: "iso",
    desc: "زاوية ثابتة بعمق هندسي دون تقارب خطوط التلاشي. شائعة جداً في تصميم الألعاب والأيقونات والـ Dioramas.",
    use: "تصميم الألعاب، الخرائط التفاعلية، الرسوم التوضيحية التقنية."
  },
  {
    id: "oblique", ar: "زاوية مائلة مرتفعة", en: "Oblique / High Oblique", group: "special", groupAr: "مائلة وخاصة",
    diagram: "side", elev: 38, R: 105,
    desc: "نظرة مائلة من ارتفاع متوسط أو مرتفع تجمع بين الرؤية العلوية والعمق الجانبي للمشهد.",
    use: "المشاهد الطبيعية، الخرائط الجوية، لقطات المدن."
  },
  {
    id: "ground", ar: "مستوى الأرض", en: "Ground Level", group: "special", groupAr: "مائلة وخاصة",
    diagram: "side", cam: [246, 142],
    desc: "الكاميرا قريبة جداً من سطح الأرض بمستوى أفقي أو شبه أفقي، وتبرز تفاصيل السطح والسرعة والعمق القريب.",
    use: "تصوير الحركة على الأرض، إبراز الخطوات والعجلات، لقطات الحشرات والنباتات."
  }
];

export const PROMPT_SPECS = {
  low: "camera placed low, looking upward at the subject, subject appears taller, heroic and powerful, strong upward perspective",
  worm: "camera almost touching the ground, extreme low angle looking sharply upward, dramatic towering scale, slight dizzying distortion",
  high: "camera elevated above the subject looking downward at roughly 45 to 60 degrees, subject appears smaller and vulnerable, show the surrounding space and spatial relationships",
  birds: "camera directly overhead, perfectly top-down at 90 degrees, flat-lay composition, all elements arranged on one plane, no perspective tilt",
  ots: "camera positioned over the shoulder of a foreground character, the shoulder and back of the head softly blurred in the foreground, looking toward the subject, shallow depth of field",
  pov: "first-person point of view seen through the character's eyes, camera at eye level, natural handheld perspective, no visible character body",
  profile: "pure side profile, camera at exactly 90 degrees to the subject, flat side view with a clean outline silhouette",
  threeq: "three-quarter view, camera rotated about 30 to 45 degrees from the front, giving depth and volume",
  rear: "camera behind the subject looking in the same direction, back view, subject facing away from the camera",
  dutch: "tilted Dutch angle, camera rolled about 15 to 30 degrees so the horizon is diagonal, creating tension and unease, keep the subject intact",
  iso: "isometric projection, equal 30-degree angles, no vanishing points, clean orthographic geometry, diorama or game-asset style",
  oblique: "high oblique aerial view at about 35 to 45 degrees from horizontal, showing top surfaces and side depth together, wide scene context",
  ground: "ground-level camera very close to the surface, nearly horizontal, emphasizing foreground ground details and depth, dynamic low frame"
};

export const LENS = {
  low: '35mm to 50mm lens, camera near knee height, tilted upward, subject fills the frame with sky or ceiling behind it',
  worm: '14mm to 24mm ultra-wide lens, camera nearly at ground level, strong upward distortion, subject towering over the frame',
  high: '35mm lens, camera elevated 2 to 4 meters, tilted down 45 to 60 degrees, subject centered with surroundings visible',
  birds: '24mm to 35mm lens, camera directly overhead at 90 degrees, orthographic-like flat lay, even lighting with minimal shadows',
  ots: '50mm to 85mm lens, camera behind the shoulder at about 1 meter, foreground shoulder softly out of focus, subject in sharp focus',
  pov: '24mm to 28mm lens at human eye height, natural field of view, no visible body of the character, slight handheld motion',
  profile: '85mm lens, camera at exact 90 degrees, flat side view, clean silhouette and edge lines',
  threeq: '50mm to 85mm lens, camera rotated 30 to 45 degrees, balanced depth and volume',
  rear: '35mm to 50mm lens, camera directly behind the subject at shoulder height, subject facing away',
  dutch: '35mm lens, camera rolled 15 to 30 degrees on its axis, horizon diagonal, subject kept upright within its own frame',
  iso: 'orthographic camera, equal 30 degree axes, no perspective falloff, clean edges, even soft lighting',
  oblique: '50mm to 100mm lens from high altitude, camera tilted 35 to 45 degrees, wide scene with depth on all sides',
  ground: '16mm to 24mm lens at ground level, camera close to the surface, foreground detail large and dramatic, depth receding into the background'
};

export function subjectSide(cx = 150, base = 150) {
  return `<rect x="${cx-22}" y="${base-50}" width="44" height="50" rx="4" fill="currentColor" opacity="0.85"/>`;
}

export function cameraIcon(x, y, angleDeg) {
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})">
    <rect x="-10" y="-7" width="20" height="14" rx="3" fill="var(--accent)"/>
    <polygon points="10,-4 18,-8 18,8 10,4" fill="var(--accent)"/>
    <circle cx="-3" cy="0" r="3" fill="var(--bg)"/>
  </g>`;
}

export function diagramSVG(a) {
  if (a.diagram === "side") {
    let cx, cy;
    if (a.cam) { [cx, cy] = a.cam; }
    else {
      const e = a.elev * DEG;
      cx = 150 + a.R * Math.cos(e);
      cy = 125 - a.R * Math.sin(e);
    }
    const ang = Math.atan2(125 - cy, 150 - cx) / DEG;
    const ground = `<line x1="20" y1="150" x2="280" y2="150" stroke="var(--draw)" stroke-width="1.5" opacity="0.5"/>`;
    const line = `<line x1="${cx}" y1="${cy}" x2="150" y2="125" stroke="var(--accent)" stroke-dasharray="4 4" stroke-width="1.5"/>`;
    return `<svg viewBox="0 0 300 180" xmlns="${NS}" style="color:var(--draw)">
      ${ground}${subjectSide()}${line}${cameraIcon(cx, cy, ang)}
    </svg>`;
  }
  if (a.diagram === "top") {
    const R = a.R || 90;
    const az = a.az * DEG;
    const cx = 150 + R * Math.sin(az);
    const cy = 120 + R * Math.cos(az);
    const ang = Math.atan2(120 - cy, 150 - cx) / DEG;
    return `<svg viewBox="0 0 300 220" xmlns="${NS}" style="color:var(--draw)">
      <circle cx="150" cy="120" r="95" fill="none" stroke="var(--draw)" stroke-width="1" opacity="0.2" stroke-dasharray="3 5"/>
      <rect x="130" y="100" width="40" height="40" rx="4" fill="currentColor" opacity="0.85"/>
      <line x1="${cx}" y1="${cy}" x2="150" y2="120" stroke="var(--accent)" stroke-dasharray="4 4" stroke-width="1.5"/>
      ${cameraIcon(cx, cy, ang)}
      <text x="150" y="30" text-anchor="middle" font-size="12" fill="var(--draw)" opacity="0.6">أعلى (من الفوق)</text>
    </svg>`;
  }
  if (a.diagram === "dutch") {
    return `<svg viewBox="0 0 300 180" xmlns="${NS}" style="color:var(--draw)">
      <g transform="rotate(-22 150 110)">
        <line x1="20" y1="150" x2="280" y2="150" stroke="var(--draw)" stroke-width="1.5" opacity="0.5"/>
        ${subjectSide()}
      </g>
      ${cameraIcon(245, 60, 0)}
      <path d="M 150 30 Q 150 12 170 12" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 3"/>
      <text x="262" y="34" font-size="11" fill="var(--accent)">+ميل</text>
    </svg>`;
  }
  if (a.diagram === "iso") {
    return `<svg viewBox="0 0 300 180" xmlns="${NS}">
      <polygon points="150,40 191,64 150,88 109,64" fill="var(--draw)" opacity="0.35"/>
      <polygon points="109,64 150,88 150,136 109,112" fill="var(--draw)" opacity="0.6"/>
      <polygon points="150,88 191,64 191,112 150,136" fill="var(--draw)" opacity="0.85"/>
      <text x="150" y="168" text-anchor="middle" font-size="12" fill="var(--draw)" opacity="0.6">زوايا متساوية، بدون تقارب</text>
    </svg>`;
  }
  return "";
}

export function buildFullPrompt(a) {
  const lens = LENS[a.id];
  return `ROLE: You are a professional cinematographer and visual effects artist. Re-photograph or re-render the attached reference image from a new camera position without changing the scene itself.

TARGET CAMERA ANGLE: ${a.en} (${a.ar})
CAMERA POSITION AND DIRECTION: ${PROMPT_SPECS[a.id]}.
LENS AND FRAMING: ${lens}.

WHAT MUST STAY IDENTICAL:
- Every subject, person, animal, and object from the original, with the same identity, face, pose, clothing, shape, count, and proportions.
- Exact colors, materials, textures, patterns, and surface details.
- The original lighting setup, light direction, color temperature, and mood.
- The time of day, weather, and environment.

WHAT MUST CHANGE:
- Only the camera position, camera angle, focal length, and perspective geometry.
- The background must be re-projected consistently with the new viewpoint, with any newly visible areas filled in plausibly and seamlessly.

PERSPECTIVE RULES:
- Apply physically correct perspective with consistent vanishing lines and realistic foreshortening.
- Keep scale relationships between objects logical for the new viewpoint.
- Avoid warped, melted, duplicated, or floating elements.

QUALITY:
- Sharp focus on the main subject, natural depth of field, high detail.
- No added text, watermarks, logos, or extra objects.
- Keep the same rendering style as the original (photo, illustration, 3D render, or sketch).
- Same aspect ratio and resolution as the original.

NEGATIVE PROMPT: no extra limbs, no distorted faces, no changed identity, no changed colors, no new objects, no cropping of the main subject, no blur on the main subject, no text, no watermark.`;
}
