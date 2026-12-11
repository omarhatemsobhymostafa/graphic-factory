export const DATA = {
  lighting: { ar: "أنواع الإضاءة", groups: [
    { title: "حسب موقع واتجاه مصدر الضوء", items: [
      ["Key Light (الإضاءة الرئيسية)", "المصدر الأقوى والأساسي الذي يحدد شكل العنصر واتجاه الظلال الرئيسية في المشهد."],
      ["Fill Light (الإضاءة المالئة)", "إضاءة أضعف توضع في الجهة المقابلة للإضاءة الرئيسية لتخفيف حدة الظلال وإظهار التفاصيل في المناطق المظلمة دون إلغاء العمق."],
      ["Rim Light / Backlight (الإضاءة الخلفية أو المحيطية)", "توضع خلف العنصر لتصنع هالة ضوئية حول حوافه وتفصله بوضوح عن الخلفية."],
      ["Side / Split Lighting (الإضاءة الجانبية)", "تضيء نصف العنصر وتترك النصف الآخر في الظل؛ مثالية لإبراز الملمس والغموض والدراما."],
      ["Top Lighting (الإضاءة العلوية)", "تسقط من أعلى العنصر مباشرة (مثل الشمس وقت الظهيرة أو مصباح السقف)، وتخلق ظلالاً عمودية قوية أسفل التفاصيل."],
      ["Under / Uplighting (الإضاءة السفلية)", "تأتي من أسفل العنصر لأعلى؛ تعطي إحساساً غير مألوف أو درامياً أو مخيفاً."]
    ]},
    { title: "حسب نعومة الضوء وانتشاره", items: [
      ["Hard Light (الإضاءة الحادة)", "تأتي من مصدر صغير أو بعيد ومباشر (مثل الشمس الساطعة أو كشاف مركز)، وتنتج تبايناً عالياً وحواف ظلال حادة جداً."],
      ["Soft Light (الإضاءة الناعمة)", "تأتي من مصدر كبير أو مشتت (مثل مصنع جرافيكاء الملبدة بالغيوم أو Softbox)، وتنتج تدرجاً ناعماً بين النور والظل."],
      ["Ambient Light (الإضاءة المحيطية)", "إضاءة عامة غير مباشرة تملأ الفراغ بالتساوي وتمنع تحول المناطق غير المضاءة إلى سواد تام."]
    ]},
    { title: "حسب الجو العام والأسلوب البصري", items: [
      ["Rembrandt Lighting", "إضاءة بورتريه كلاسيكية تترك مثلثاً ضوئياً صغيراً تحت العين في الجانب المظلل من الوجه."],
      ["Chiaroscuro / Low-Key Lighting", "تباين شديد بين مساحات مظلمة واسعة وبقع ضوء مركزة لخلق جو سينمائي درامي."],
      ["High-Key Lighting", "إضاءة ساطعة ومشرقة بظلال خفيفة جداً؛ شائعة في الإعلانات النظيفة والمنتجات والواجهات المبهجة."],
      ["Volumetric Lighting (God Rays)", "إضاءة تخترق الضباب أو الغبار أو الدخان فتظهر أشعة الضوء بشكل مرئي ثلاثي الأبعاد."],
      ["Neon / Cyberpunk Lighting", "الاعتماد على ألوان إضاءة متضادة (مثل الأزرق مصنع جرافيكاوي والوردي أو البنفسجي) لإعطاء طابع مستقبلي أو ليلي حديث."],
      ["Bounce Light / Global Illumination (GI)", "الضوء المرتد من الأسطح الملونة المحيطة إلى العنصر (مثلاً انعكاس لون أرضية حمراء على أسفل مجسم أبيض)."]
    ]}
  ]},
  shadows: { ar: "أنواع الظلال", groups: [
    { title: "مكونات الظل الأساسية (مصنع جرافيك والـ 3D والمنتجات)", items: [
      ["Form Shadow (ظل الكتلة)", "الظل الموجود على سطح العنصر نفسه في الجهة البعيدة عن مصدر الضوء، وهو ما يوضح استدارة مصنع جرافيك وانحناءاته."],
      ["Cast Shadow (الظل الساقط)", "الظل الذي يلقيه العنصر على الأرض أو الجدار أو العناصر المجاورة، وهو ما يثبّته في مكانه ويمنع ظهوره كأنه يطفو في الهواء."],
      ["Core Shadow (قلب الظل)", "أغمق منطقة داخل ظل الكتلة نفسه، وتقع مباشرة عند الحد الفاصل بين الجزء المضاء والجزء المظلل."],
      ["Contact Shadow (ظل التلامس)", "ظل رفيع وداكن جداً يظهر في نقطة التقاء العنصر بالسطح الذي يرتكز عليه (مثل أسفل حذاء أو قاعدة كوب)."],
      ["Ambient Occlusion — AO (الظل المحيطي في الزوايا)", "الظلال الناعمة التي تتجمع في الشقوق والزوايا الضيقة والأماكن التي يصعب وصول الضوء المحيط إليها."]
    ]},
    { title: "حسب شكل الظل في التصميم والواجهات", items: [
      ["Hard Shadow (ظل حاد)", "حواف واضحة بدون ضبابية؛ يُستخدم في الإضاءة المباشرة القوية أو في استايل Neo-Brutalism كظل صلب خلف البطاقات."],
      ["Soft / Diffused Shadow (ظل ناعم)", "ظل متدرج وضبابي (Blur عالٍ وشفافية منخفضة)؛ يعطي عمقاً واقعياً وهادئاً للبطاقات والعناصر في الواجهات والمنتجات."],
      ["Long Shadow (الظل الطويل)", "ظل ممتد بزاوية 45 درجة غالباً؛ شائع في تصميم الأيقونات والشعارات بأسلوب Flat Design."],
      ["Drop Shadow (الظل المسقط في التصميم)", "ظل برمجي يُضاف خلف النصوص أو العناصر لفصلها عن الخلفية وإبراز مستواها."]
    ]}
  ]}
};

export function buildLightPrompt(kind, name, desc) {
  const isLight = kind === 'lighting';
  return `ROLE: You are a senior cinematographer and 3D lighting artist. ${isLight ? 'Relight' : 'Re-shade'} the attached reference image (or the scene described here) using exactly the technique below.

${isLight ? 'LIGHTING TECHNIQUE' : 'SHADOW TYPE'}: ${name}
DEFINITION: ${desc}

WHAT TO DO:
- ${isLight ? 'Place and aim the light source so this technique is unmistakable: correct direction, falloff, and intensity ratio between key, fill, rim, and background light.' : 'Create or adjust the shadows so this shadow type is clearly readable: correct length, direction, edge hardness, density, and color.'}
- Shadows must agree with the light: same direction, matching length and softness, consistent across all objects.
- Keep the same subject, composition, camera angle, and material colors. Change only the light and the shadows.
- Use physically plausible light: inverse-square falloff, soft bounce light from nearby surfaces, and specular highlights that match the size of the source.

SHADOW DETAIL:
- Ground every object with contact shadow or ambient occlusion wherever it touches a surface.
- Tint shadows with ambient bounce color, never flat black. Keep shadow density proportional to the light ratio.

OUTPUT:
- High resolution, clean edges, no banding, no added objects, no text or watermark.
- Keep the same rendering style as the original (photo, illustration, or 3D render).`;
}
