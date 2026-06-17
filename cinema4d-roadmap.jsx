import { useState } from "react";

const phases = [
  {
    id: 1,
    title: "المرحلة الأولى",
    subtitle: "الأساسيات والواجهة",
    duration: "4–6 أسابيع",
    color: "#6C63FF",
    lightColor: "#EEF0FF",
    icon: "🚀",
    goal: "تتعرف على البرنامج وتعمل أول مشاريع بسيطة",
    skills: [
      "واجهة البرنامج والتنقل فيها",
      "إنشاء وتعديل الأجسام الأساسية (Primitives)",
      "أدوات التحريك والتدوير والتحجيم",
      "Splines والمولدات الأساسية",
      "Polygon Modeling الأساسي",
      "Lighting الإضاءة البسيطة",
      "أول Render بسيط",
    ],
    videos: [
      {
        title: "Ultimate Beginners Guide To Cinema 4D (2025)",
        channel: "Greyscalegorilla",
        url: "https://www.youtube.com/watch?v=gqJEgDwFi9g",
        type: "مجاني",
        note: "ابدأ من هنا — نظرة شاملة للمبتدئين",
      },
      {
        title: "Cinema 4D Full Beginner Course",
        channel: "School of Motion (YouTube)",
        url: "https://www.youtube.com/@schoolofmotion",
        type: "مجاني",
        note: "كورس منظم ومتدرج من الصفر",
      },
      {
        title: "Maxon Cineversity — Learn Hub (Official)",
        channel: "Maxon",
        url: "https://cineversity.maxon.net",
        type: "مجاني جزئياً",
        note: "الموقع الرسمي، يتزامن مع أحدث إصدار",
      },
      {
        title: "Cinema 4D Beginner Tutorial Series",
        channel: "CG Shortcuts",
        url: "https://www.youtube.com/@CGShortcuts",
        type: "مجاني",
        note: "شرح مفصل لكل أداة بالترتيب",
      },
    ],
    project: "نمذجة منتج بسيط (زجاجة أو علبة) وعمل Render له",
  },
  {
    id: 2,
    title: "المرحلة الثانية",
    subtitle: "النمذجة الاحترافية",
    duration: "4–6 أسابيع",
    color: "#E07B39",
    lightColor: "#FFF3EB",
    icon: "🧱",
    goal: "تقدر تنمذج أي منتج معقد بدقة وتفصيل",
    skills: [
      "Polygon Modeling المتقدم",
      "Subdivision Surface (SDS)",
      "Boolean Operations",
      "Deformers (Bend, Twist, FFD)",
      "Spline Modeling للأشكال المنحنية",
      "Symmetry & Mirror Tools",
      "UV Mapping أساسيات",
      "نمذجة المنتجات (Product Modeling)",
    ],
    videos: [
      {
        title: "Product Modeling in Cinema 4D",
        channel: "3DBonfire (Markus Gonser)",
        url: "https://www.youtube.com/@3DBONFIRE",
        type: "مجاني",
        note: "متخصص في نمذجة المنتجات",
      },
      {
        title: "Hard Surface Modeling in Cinema 4D",
        channel: "CG Shortcuts",
        url: "https://www.youtube.com/@CGShortcuts",
        type: "مجاني",
        note: "تعلم نمذجة الأسطح الصلبة للمنتجات",
      },
      {
        title: "Cinema 4D Spline Modeling Tutorial",
        channel: "Maxon Training",
        url: "https://cineversity.maxon.net",
        type: "مجاني",
        note: "تعلم الـ Splines لصنع الأشكال المعقدة",
      },
    ],
    project: "نمذجة منتج متوسط التعقيد (ساعة أو هاتف أو مكنة تصوير)",
  },
  {
    id: 3,
    title: "المرحلة الثالثة",
    subtitle: "المواد والإضاءة والتصيير",
    duration: "4–5 أسابيع",
    color: "#2EC4B6",
    lightColor: "#E8FBF9",
    icon: "✨",
    goal: "تخلي منتجاتك تبدو واقعية ومحترفة تماماً",
    skills: [
      "Materials & Textures المتقدمة",
      "PBR Workflow (Physically Based Rendering)",
      "HDRI Lighting",
      "Studio Lighting Setup للمنتجات",
      "Reflections & Refractions",
      "Redshift Renderer أو Standard Renderer",
      "Render Settings للجودة العالية",
      "Post Processing أساسيات",
    ],
    videos: [
      {
        title: "Redshift for Cinema 4D — Complete Beginner Guide",
        channel: "Greyscalegorilla",
        url: "https://www.youtube.com/@Greyscalegorilla",
        type: "مجاني",
        note: "Redshift هو الـ Renderer الرسمي مع C4D الآن",
      },
      {
        title: "Product Studio Lighting in Cinema 4D",
        channel: "3DBonfire",
        url: "https://www.youtube.com/@3DBONFIRE",
        type: "مجاني",
        note: "تعلم إضاءة المنتجات مثل الإعلانات الاحترافية",
      },
      {
        title: "HDRI Lighting Setup Tutorial",
        channel: "Greyscalegorilla",
        url: "https://www.youtube.com/@Greyscalegorilla",
        type: "مجاني",
        note: "إضاءة HDRI للحصول على نتائج واقعية",
      },
    ],
    project: "تصيير إعلاني احترافي لمنتج مع إضاءة studio كاملة",
  },
  {
    id: 4,
    title: "المرحلة الرابعة",
    subtitle: "الحركة والأنيميشن",
    duration: "5–6 أسابيع",
    color: "#FF6B6B",
    lightColor: "#FFF0F0",
    icon: "🎬",
    goal: "تحرك المنتجات بشكل سينمائي ومبهر",
    skills: [
      "Keyframe Animation",
      "Timeline & Dope Sheet",
      "MoGraph Module (Cloner, Effectors)",
      "Camera Animation",
      "Spline Dynamics",
      "Rigid Body & Soft Body Dynamics",
      "Product Reveal Animations",
      "Exploded View Animations",
    ],
    videos: [
      {
        title: "MoGraph in Cinema 4D — Full Tutorial",
        channel: "School of Motion",
        url: "https://www.youtube.com/@schoolofmotion",
        type: "مجاني",
        note: "MoGraph هو قلب الحركة في Cinema 4D",
      },
      {
        title: "Product Animation in Cinema 4D",
        channel: "CG Shortcuts",
        url: "https://www.youtube.com/@CGShortcuts",
        type: "مجاني",
        note: "تعلم كيفية تحريك المنتجات لأغراض إعلانية",
      },
      {
        title: "Cinema 4D Camera Animation & Cinematic Moves",
        channel: "Greyscalegorilla",
        url: "https://www.youtube.com/@Greyscalegorilla",
        type: "مجاني",
        note: "حركات الكاميرا السينمائية الاحترافية",
      },
      {
        title: "Looping Animation in Cinema 4D (Coursera)",
        channel: "Coursera",
        url: "https://www.coursera.org/learn/master-looping-animation-cinema-4d-create-automate",
        type: "مدفوع / تجريبي مجاني",
        note: "Deformers + MoGraph + Xpresso للأنيميشن المتكرر",
      },
    ],
    project: "فيديو إعلاني لمنتج مدته 15-30 ثانية مع حركة سينمائية",
  },
  {
    id: 5,
    title: "المرحلة الخامسة",
    subtitle: "التكامل مع After Effects",
    duration: "3–4 أسابيع",
    color: "#9B59B6",
    lightColor: "#F5EEFF",
    icon: "🔗",
    goal: "تدمج C4D مع After Effects لإنتاج إعلانات كاملة",
    skills: [
      "CINEWARE Plugin في After Effects",
      "تصدير EXR Passes",
      "Color Grading في After Effects",
      "إضافة Motion Graphics 2D على الـ 3D",
      "Compositing المتقدم",
      "Sound Design أساسيات",
      "Export للشبكات الاجتماعية والـ Web",
    ],
    videos: [
      {
        title: "Cinema 4D to After Effects Workflow",
        channel: "School of Motion",
        url: "https://www.youtube.com/@schoolofmotion",
        type: "مجاني",
        note: "الـ workflow الكامل من C4D لـ AE",
      },
      {
        title: "Product & Packaging Visualization C4D + After Effects",
        channel: "Pluralsight / YouTube",
        url: "https://www.youtube.com/results?search_query=product+visualization+cinema+4d+after+effects",
        type: "مجاني",
        note: "مشروع متكامل من A إلى Z",
      },
    ],
    project: "إعلان تجاري كامل مع Text Animations وCompositing في AE",
  },
  {
    id: 6,
    title: "المرحلة السادسة",
    subtitle: "المستوى الاحترافي",
    duration: "مستمر",
    color: "#27AE60",
    lightColor: "#EAFAF1",
    icon: "🏆",
    goal: "تبني بورتفوليو احترافي وتعمل مثل المحترفين",
    skills: [
      "Xpresso للأتمتة (Node-Based Scripting)",
      "Advanced Dynamics & Simulations",
      "Particle Systems",
      "Character Rigging (للمنتجات المتحركة)",
      "Advanced Redshift / Octane Rendering",
      "3D Motion Graphics للـ Broadcast",
      "بناء بورتفوليو احترافي",
      "Freelancing وتسعير الأعمال",
    ],
    videos: [
      {
        title: "School of Motion — Cinema 4D Basecamp",
        channel: "School of Motion",
        url: "https://www.schoolofmotion.com/cinema-4d-basecamp",
        type: "مدفوع (الأقوى)",
        note: "أقوى كورس منظم لمن يريد الاحتراف الكامل",
      },
      {
        title: "Greyscalegorilla Plus — Gorilla U (500+ ساعة تدريب)",
        channel: "Greyscalegorilla",
        url: "https://greyscalegorilla.com",
        type: "اشتراك شهري",
        note: "مكتبة ضخمة من التدريبات المتقدمة",
      },
      {
        title: "3D Broadcast Graphics in Cinema 4D",
        channel: "Coursera",
        url: "https://www.coursera.org/learn/create-animate-3d-broadcast-graphics-cinema-4d",
        type: "مدفوع / تجريبي مجاني",
        note: "تصميم وأنيميشن للـ Broadcast الاحترافي",
      },
    ],
    project: "5 أعمال احترافية في البورتفوليو تغطي منتجات متنوعة",
  },
];

const channels = [
  { name: "Greyscalegorilla", focus: "C4D + Redshift + Assets", url: "https://www.youtube.com/@Greyscalegorilla", star: true },
  { name: "School of Motion", focus: "Motion Design + MoGraph", url: "https://www.youtube.com/@schoolofmotion", star: true },
  { name: "CG Shortcuts", focus: "Tutorials + Particles", url: "https://www.youtube.com/@CGShortcuts", star: true },
  { name: "3DBonfire (Markus Gonser)", focus: "Product Design + Modeling", url: "https://www.youtube.com/@3DBONFIRE", star: true },
  { name: "Maxon (Official)", focus: "Feature Updates + Official Tutorials", url: "https://www.youtube.com/@MaxonVFX", star: false },
  { name: "Stepan HKA", focus: "Abstract + Product Motion", url: "https://www.youtube.com/@StepanHKA", star: false },
];

const tips = [
  { icon: "📅", text: "خصص 1-2 ساعة يومياً للتعلم، الاستمرارية أهم من الكمية" },
  { icon: "🔁", text: "كرر كل تيوتوريال بدون مشاهدته مرة تانية تأكيد للفهم" },
  { icon: "💡", text: "بعد كل مرحلة اعمل مشروع خاص بيك مش نسخ من التيوتوريال" },
  { icon: "📁", text: "احفظ كل مشروع واعمله Portfolio على Behance أو ArtStation" },
  { icon: "🌍", text: "انضم لمجتمع Cinema 4D على Reddit r/Cinema4D وDiscord" },
  { icon: "🆓", text: "Cinema 4D بيتاح بـ Trial مجاني 14 يوم، وللطلبة بسعر مخفض" },
];

export default function C4DRoadmap() {
  const [activePhase, setActivePhase] = useState(null);
  const [activeTab, setActiveTab] = useState("roadmap");

  const phase = phases.find((p) => p.id === activePhase);

  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", direction: "rtl", background: "#0F0F13", minHeight: "100vh", color: "#E8E8E8" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", padding: "32px 24px 24px", textAlign: "center", borderBottom: "1px solid #2a2a4a" }}>
        <div style={{ fontSize: 42, marginBottom: 8 }}>🎬</div>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#fff", letterSpacing: 1 }}>خارطة طريق Cinema 4D</h1>
        <p style={{ margin: "8px 0 0", color: "#8888aa", fontSize: 14 }}>من الصفر لـ Level احترافي في تصميم وتحريك المنتجات</p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 20 }}>
          {["roadmap", "channels", "tips"].map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setActivePhase(null); }}
              style={{
                padding: "8px 18px",
                borderRadius: 20,
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 600,
                background: activeTab === tab ? "#6C63FF" : "#1e1e3a",
                color: activeTab === tab ? "#fff" : "#8888aa",
                transition: "all 0.2s",
              }}
            >
              {tab === "roadmap" ? "🗺️ خارطة الطريق" : tab === "channels" ? "📺 القنوات" : "💡 نصائح"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 16px", maxWidth: 700, margin: "0 auto" }}>

        {/* ROADMAP TAB */}
        {activeTab === "roadmap" && !activePhase && (
          <div>
            <p style={{ textAlign: "center", color: "#8888aa", fontSize: 13, marginBottom: 20 }}>اضغط على أي مرحلة لتشوف التفاصيل والفيديوهات</p>
            {phases.map((p) => (
              <div
                key={p.id}
                onClick={() => setActivePhase(p.id)}
                style={{
                  background: "#1a1a2e",
                  border: `1.5px solid ${p.color}33`,
                  borderRadius: 14,
                  padding: "16px 18px",
                  marginBottom: 12,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#1e1e3a"}
                onMouseLeave={e => e.currentTarget.style.background = "#1a1a2e"}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `${p.color}22`,
                  border: `2px solid ${p.color}66`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, flexShrink: 0,
                }}>
                  {p.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ fontSize: 11, color: p.color, fontWeight: 700, background: `${p.color}22`, padding: "2px 8px", borderRadius: 10 }}>
                      {p.title}
                    </span>
                    <span style={{ fontSize: 11, color: "#555577", background: "#12121f", padding: "2px 8px", borderRadius: 10 }}>
                      ⏱ {p.duration}
                    </span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#E8E8E8" }}>{p.subtitle}</div>
                  <div style={{ fontSize: 12, color: "#666688", marginTop: 2 }}>{p.goal}</div>
                </div>
                <div style={{ color: "#444466", fontSize: 18 }}>‹</div>
              </div>
            ))}
            <div style={{ background: "#1a1a2e", border: "1.5px solid #333355", borderRadius: 14, padding: "16px 18px", marginTop: 4 }}>
              <div style={{ textAlign: "center", color: "#666688", fontSize: 13 }}>
                ⏱ <strong style={{ color: "#8888aa" }}>إجمالي الوقت المتوقع:</strong> 6 - 8 شهور للوصول لمستوى احترافي قوي
              </div>
            </div>
          </div>
        )}

        {/* PHASE DETAIL */}
        {activeTab === "roadmap" && activePhase && phase && (
          <div>
            <button
              onClick={() => setActivePhase(null)}
              style={{ background: "none", border: "none", color: "#6C63FF", cursor: "pointer", fontSize: 14, marginBottom: 16, fontWeight: 600 }}
            >
              ← رجوع للخارطة
            </button>

            <div style={{ background: "#1a1a2e", border: `2px solid ${phase.color}55`, borderRadius: 16, padding: "20px 18px", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ fontSize: 32 }}>{phase.icon}</div>
                <div>
                  <div style={{ fontSize: 11, color: phase.color, fontWeight: 700 }}>{phase.title} · {phase.duration}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>{phase.subtitle}</div>
                </div>
              </div>
              <div style={{ background: `${phase.color}15`, border: `1px solid ${phase.color}33`, borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#aaaacc" }}>
                🎯 <strong style={{ color: phase.color }}>الهدف:</strong> {phase.goal}
              </div>
            </div>

            {/* Skills */}
            <div style={{ background: "#1a1a2e", borderRadius: 14, padding: "16px 18px", marginBottom: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#E8E8E8", marginBottom: 12 }}>📚 المهارات اللي هتتعلمها</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {phase.skills.map((s, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 6, fontSize: 12, color: "#aaaacc" }}>
                    <span style={{ color: phase.color, marginTop: 1, flexShrink: 0 }}>✓</span>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Videos */}
            <div style={{ background: "#1a1a2e", borderRadius: 14, padding: "16px 18px", marginBottom: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#E8E8E8", marginBottom: 12 }}>🎥 الفيديوهات والكورسات</div>
              {phase.videos.map((v, i) => (
                <a key={i} href={v.url} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                  <div style={{
                    background: "#12121f", border: "1px solid #2a2a4a", borderRadius: 12,
                    padding: "12px 14px", marginBottom: 8,
                    transition: "border-color 0.2s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = phase.color}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a4a"}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <span style={{
                        fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 8,
                        background: v.type.includes("مجاني") && !v.type.includes("جزئياً") ? "#0d3320" : "#2d1a00",
                        color: v.type.includes("مجاني") && !v.type.includes("جزئياً") ? "#4CAF50" : "#FF9800",
                      }}>
                        {v.type.includes("مجاني") && !v.type.includes("جزئياً") ? "🆓 مجاني" : "💰 " + v.type}
                      </span>
                      <span style={{ fontSize: 11, color: "#555577" }}>{v.channel}</span>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#ddddee", marginBottom: 4 }}>{v.title}</div>
                    <div style={{ fontSize: 11, color: "#666688" }}>💬 {v.note}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Project */}
            <div style={{
              background: `linear-gradient(135deg, ${phase.color}22, #1a1a2e)`,
              border: `1.5px solid ${phase.color}55`, borderRadius: 14, padding: "14px 18px"
            }}>
              <div style={{ fontSize: 12, color: phase.color, fontWeight: 700, marginBottom: 4 }}>🏗️ مشروع المرحلة</div>
              <div style={{ fontSize: 14, color: "#E8E8E8" }}>{phase.project}</div>
            </div>
          </div>
        )}

        {/* CHANNELS TAB */}
        {activeTab === "channels" && (
          <div>
            <p style={{ textAlign: "center", color: "#8888aa", fontSize: 13, marginBottom: 20 }}>أهم القنوات اللي هتبنيها ترتيب الفيديوهات منها</p>
            {channels.map((c, i) => (
              <a key={i} href={c.url} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div style={{
                  background: "#1a1a2e", border: "1.5px solid #2a2a4a",
                  borderRadius: 14, padding: "14px 18px", marginBottom: 10,
                  display: "flex", alignItems: "center", gap: 14,
                  transition: "border-color 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#6C63FF"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a4a"}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: c.star ? "#6C63FF22" : "#1e1e3a",
                    border: `2px solid ${c.star ? "#6C63FF55" : "#333355"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 20, flexShrink: 0,
                  }}>📺</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontWeight: 700, fontSize: 14, color: "#E8E8E8" }}>{c.name}</span>
                      {c.star && <span style={{ fontSize: 12, color: "#FFD700" }}>⭐ مُوصى به</span>}
                    </div>
                    <div style={{ fontSize: 12, color: "#666688", marginTop: 2 }}>{c.focus}</div>
                  </div>
                  <div style={{ color: "#444466", fontSize: 16 }}>↗</div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* TIPS TAB */}
        {activeTab === "tips" && (
          <div>
            <p style={{ textAlign: "center", color: "#8888aa", fontSize: 13, marginBottom: 20 }}>نصائح من محترفين تسرع رحلة تعلمك</p>
            {tips.map((t, i) => (
              <div key={i} style={{
                background: "#1a1a2e", border: "1.5px solid #2a2a4a",
                borderRadius: 14, padding: "14px 18px", marginBottom: 10,
                display: "flex", alignItems: "flex-start", gap: 14,
              }}>
                <div style={{ fontSize: 26, flexShrink: 0 }}>{t.icon}</div>
                <div style={{ fontSize: 14, color: "#aaaacc", lineHeight: 1.6 }}>{t.text}</div>
              </div>
            ))}

            {/* Software Info */}
            <div style={{ background: "#1a1a2e", border: "1.5px solid #6C63FF44", borderRadius: 14, padding: "16px 18px", marginTop: 4 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#E8E8E8", marginBottom: 12 }}>💻 معلومات البرنامج</div>
              {[
                { label: "آخر إصدار", value: "Cinema 4D 2026 (2026.1.x)" },
                { label: "المطور", value: "Maxon" },
                { label: "أنظمة التشغيل", value: "Windows / macOS / Linux" },
                { label: "التجربة المجانية", value: "14 يوم كامل مجاناً" },
                { label: "الـ Renderer الرسمي", value: "Redshift (مدمج)" },
                { label: "موقع التحميل", value: "maxon.net/cinema-4d" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #2a2a4a", fontSize: 13 }}>
                  <span style={{ color: "#666688" }}>{item.label}</span>
                  <span style={{ color: "#aaaacc", fontWeight: 600 }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
