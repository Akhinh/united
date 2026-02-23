import { useState, useEffect, useCallback } from "react";

/* ─────────────────────────────────────────────────────────────
   FONT INJECTION
───────────────────────────────────────────────────────────── */
const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Lato:wght@300;400;700;900&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

/* ─────────────────────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────────────────────── */
const globalStyles = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 0.5; transform: scale(1); }
    50%       { opacity: 0.9; transform: scale(1.06); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-8px); }
  }
  @keyframes rotateSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes dotPop {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.3); }
    100% { transform: scale(1); }
  }
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  body { overflow: hidden; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(183,142,59,0.3); border-radius: 2px; }
`;

/* ─────────────────────────────────────────────────────────────
   SLIDE DATA — ALL 20 SLIDES
───────────────────────────────────────────────────────────── */
const slides = [
  /* 1 — INTRO */
  {
    id: 1,
    type: "hero",
    tag: null,
    title: "United",
    subtitle: "A Sacred Convergence",
    body: "Ramadan & Lent overlap in 2026 — a rare moment not seen in generations. An opportunity to discover what truly unites us.",
    accent: "🕌 ✝️",
  },

  /* 2 */
  {
    id: 2,
    type: "bullets",
    tag: "Common Ground",
    tagColor: "#B78E3B",
    title: "Muslims Love Jesus",
    intro: "Muslims believe Jesus:",
    bullets: [
      "Is the Messiah",
      "Is one of the greatest Prophets of God",
      "Was sent to guide humanity",
    ],
    quote:
      "Jesus is mentioned by name 25 times in the Qur'an — more than Muhammad.",
    quoteRef: null,
  },

  /* 3 */
  {
    id: 3,
    type: "bullets",
    tag: "The Virgin Birth",
    tagColor: "#7A9E8E",
    title: "The Virgin Birth",
    intro: "Muslims believe:",
    bullets: [
      "Jesus was born miraculously to the Virgin Mary",
      "He had no human father",
      "His birth was a miracle from God",
    ],
    quote:
      "Mary is so honoured in Islam that an entire chapter of the Qur'an is named after her.",
    quoteRef: null,
  },

  /* 4 */
  {
    id: 4,
    type: "bullets",
    tag: "Mary · Maryam",
    tagColor: "#9A7EC8",
    title: "Mary in the Qur'an",
    intro: "Mary (Maryam) is the only woman mentioned by name in the Qur'an.",
    bullets: null,
    listItems: [
      { label: "Her piety" },
      { label: "Her miraculous virgin birth" },
      { label: "Her role as mother of Jesus" },
    ],
    quote: "She has an entire chapter named after her — Surah Maryam.",
    quoteRef: null,
  },

  /* 5 */
  {
    id: 5,
    type: "bullets",
    tag: "Miracles of Jesus",
    tagColor: "#B78E3B",
    title: "Jesus's Miracles",
    intro: "Muslims believe Jesus:",
    bullets: [
      "Healed the blind",
      "Healed lepers",
      "Raised the dead",
      "Spoke as a baby",
      "Created a bird from clay",
    ],
    quote: "All miracles were done by God's permission.",
    quoteRef: null,
  },

  /* 6 */
  {
    id: 6,
    type: "text",
    tag: "The Final Messenger",
    tagColor: "#7A9E8E",
    title: "Prophet Muhammad",
    paragraphs: [
      "Prophet Muhammad is not seen as founding a new religion... but as confirming the same core message:",
      "Worship one God and live righteously.",
      "Islam teaches Muhammad is the last and final messenger in a line that includes: Abraham, Isaac, Jacob, Moses, David, and Jesus.",
    ],
    quote: '"We make no distinction between any of His messengers." (2:285)',
    footer: '"Islam" means submission to God. "Muslim" means one who submits to God.',
  },

  /* 7 */
  {
    id: 7,
    type: "bullets",
    tag: "Shared Worship",
    tagColor: "#9A7EC8",
    title: "How We Pray",
    intro: "In Orthodox Christian traditions, prayer includes:",
    bullets: ["Standing", "Bowing", "Full prostration"],
    quote:
      "Placing the forehead on the ground in worship (e.g. during Great Lent). Muslims also pray with bowing and prostration as acts of humility before God.",
    quoteRef: null,
  },

  /* 8 */
  {
    id: 8,
    type: "text",
    tag: "Language & God",
    tagColor: "#B78E3B",
    title: 'What is "Allah"?',
    paragraphs: [
      'Jesus spoke Aramaic, and in Aramaic the word for God is "Alaha."',
      '"Allah" is simply the Arabic word for "God."',
      'Arabic-speaking Christians use "Allah" in their Bibles and prayers today.',
    ],
    quote: "Same language family. It's not a different God… just a different word.",
    footer: null,
  },

  /* 9 */
  {
    id: 9,
    type: "bullets",
    tag: "The Return of Jesus",
    tagColor: "#7A9E8E",
    title: "Jesus Will Return",
    intro: "Muslims believe that Jesus will return before the Day of Judgment to restore justice and defeat the false messiah.",
    bullets: [
      "They did not kill him, nor crucify him.",
      "But God raised him to Himself. (4:157–158)",
    ],
    quote: "Showing that God protected Jesus and raised him in honour.",
    quoteRef: null,
  },

  /* 10 */
  {
    id: 10,
    type: "comparison-shared",
    tag: "The Common Ground",
    tagColor: "#B78E3B",
    title: "What Both Believe About Jesus",
    sharedItems: [
      "Jesus is the Messiah",
      "Born of a Virgin",
      "Performed miracles",
      "Will return again",
      "Was sent by God",
    ],
    quote: "That's more overlap than most people realise.",
  },

  /* 11 */
  {
    id: 11,
    type: "bullets",
    tag: "Shared Values",
    tagColor: "#9A7EC8",
    title: "Shared Moral Teachings",
    intro: "Many moral teachings found in the Bible also align with values Muslims follow today:",
    bullets: [
      "Fasting",
      "Condemning exploitation and unjust gain (usury / interest)",
      "Warnings against intoxication",
      "Avoiding pork (Bible Old Testament)",
      "Sexual purity",
      "Rejecting gambling",
      "Charity and care for the poor",
      "Modesty and humility",
    ],
    quote: "These reflect a shared emphasis on ethical living and devotion to God.",
    quoteRef: null,
  },

  /* 12 */
  {
    id: 12,
    type: "text",
    tag: "Freedom of Belief",
    tagColor: "#7A9E8E",
    title: "No Compulsion in Religion",
    paragraphs: [
      "The Qur'an states:",
      '"There is no compulsion in religion." (2:256)',
      "Faith must be chosen, not forced!",
    ],
    quote:
      'Claims that Islam promotes "conquering" or forced religion contradict the teachings of the Qur\'an.',
    footer: null,
  },

  /* 13 */
  {
    id: 13,
    type: "text",
    tag: "Context Matters",
    tagColor: "#C4725A",
    title: "Most Misquoted Verse",
    paragraphs: [
      'One of the most frequently misquoted Qur\'anic lines is: "Kill them wherever you find them…"',
      "This verse was completely taken out of context.",
      "In the Qur'an it refers to self-defence in war against oppressors — not harming innocent people.",
    ],
    quote:
      '"Fight those who fight you — but do not transgress. Indeed, God does not love the transgressors."',
    footer: "Fighting is limited to those who attack you, and must not exceed the limits.",
  },

  /* 14 */
  {
    id: 14,
    type: "bullets",
    tag: "Rules of War",
    tagColor: "#C4725A",
    title: "Non-Combatants Are NOT Targets",
    intro:
      "The Prophet forbade killing innocent humans, women, children, monks, farmers, and civilians.",
    bullets: [
      "Permission was given ONLY after Muslims were attacked & killed, persecuted, or expelled from their homes",
      "But targeting ONLY those who have attacked them directly",
    ],
    quote:
      '"Fight those who fight you — but do not transgress." (2:190)\n"If they stop, then there is no hostility…" (2:193)',
    quoteRef: null,
  },

  /* 15 */
  {
    id: 15,
    type: "before-after",
    tag: "Historical Reform",
    tagColor: "#7A9E8E",
    title: "What the Qur'an Changed",
    subtitle: "7th-Century Arabia",
    before: [
      "Female infants killed",
      "Women could be inherited",
      "No guaranteed inheritance",
      "Marriage without consent",
      "Exploitative lending (usury)",
    ],
    after: [
      "Infanticide prohibited",
      "Consent required in marriage",
      "Women granted inheritance",
      "Right to own property",
      "Usury condemned",
    ],
    quote:
      "Many things blamed on Islam are practices the Qur'an actually came to end. Culture is not the Qur'an.",
  },

  /* 16 */
  {
    id: 16,
    type: "comparison",
    tag: "Theological Differences",
    tagColor: "#C4725A",
    title: "Real Differences",
    subtitle: "Christianity & Islam",
    leftTitle: "Christians Believe",
    leftIcon: "✝",
    leftItems: [
      "Jesus is the Son of God",
      "Part of the Trinity",
      "Crucified and resurrected",
    ],
    rightTitle: "Muslims Believe",
    rightIcon: "☽",
    rightItems: [
      "Jesus is a Prophet and Messiah",
      "God is One — Absolute",
      "God raised him (4:157–158)",
    ],
    footer: "Real differences — acknowledged with honesty and mutual respect.",
  },

  /* 17 */
  {
    id: 17,
    type: "bullets",
    tag: "Why We're Not Enemies",
    tagColor: "#B78E3B",
    title: "Illogical to Be Enemies",
    intro: "Both faiths:",
    bullets: [
      "Worship the God of Abraham",
      "Believe in divine revelation",
      "Share prophets",
      "Value prayer, charity, morality, and justice",
      "Await the return of Jesus & love Jesus",
    ],
    quote:
      "Despite theological differences, the moral and spiritual overlap is too great to justify hostility.",
    quoteRef: null,
  },

  /* 18 */
  {
    id: 18,
    type: "text",
    tag: "Justice for All",
    tagColor: "#7A9E8E",
    title: "Sanctity of Human Life",
    paragraphs: [
      '"Whoever kills a soul, unless for murder or corruption in the land, it is as if he has killed all mankind." (Qur\'an 5:32)',
      "Meaning… Taking ANY innocent human life is treated as a crime against all humanity.",
      "This applies to all innocent people, not just Muslims.",
    ],
    quote:
      '"God does not forbid you from being kind and just to those who do not fight you because of religion." (Qur\'an 60:8)',
    footer: "Peaceful non-Muslims are to be treated with Justice & Kindness.",
  },

  /* 19 */
  {
    id: 19,
    type: "bullets",
    tag: "Women's Rights",
    tagColor: "#9A7EC8",
    title: "Women in the Qur'an",
    intro: "The Qur'an granted women rights to inherit, own property, and keep their own earnings. The Prophet Muhammad said:",
    bullets: [
      '"The best among you are those best to their women."',
      '"Paradise lies under the feet of mothers."',
      '"Live with them in kindness." (4:19)',
      '"Believing men and women are guardians of one another." (9:71)',
    ],
    quote:
      "A woman's earnings are hers alone to keep (4:32). Men are financially responsible for the family (4:34).",
    quoteRef: null,
  },

  /* 20 — CLOSING PRAYER */
  {
    id: 20,
    type: "prayer",
    tag: null,
    title: "A Prayer for Unity",
    paragraphs: [
      "May God fill this month with mercy, peace, and light for every heart.",
      "Protect every child, ease every burdened soul, heal what is broken, and bring comfort to those in pain.",
      "May God guide us and keep us firm upon the truth.",
      "May we all become more compassionate, patient, and just with one another.",
    ],
    emoji: "🤲❤️",
  },
];

/* ─────────────────────────────────────────────────────────────
   TAG COLOR → LIGHT TINT
───────────────────────────────────────────────────────────── */
const hexToRgba = (hex, alpha) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

/* ─────────────────────────────────────────────────────────────
   TAB CONFIG
───────────────────────────────────────────────────────────── */
const tabs = [
  { id: "intro", label: "Intro", icon: "✦", range: [1, 1] },
  { id: "jesus", label: "Jesus", icon: "✝", range: [2, 9] },
  { id: "ground", label: "Common", icon: "🤝", range: [10, 11] },
  { id: "quran", label: "Qur'an", icon: "☽", range: [12, 19] },
  { id: "prayer", label: "Prayer", icon: "🤲", range: [20, 20] },
];

const getTabForSlide = (n) =>
  tabs.find((t) => n >= t.range[0] && n <= t.range[1]) || tabs[0];

/* ─────────────────────────────────────────────────────────────
   DIAMOND COMPONENT
───────────────────────────────────────────────────────────── */
const Diamond = ({ color = "#B78E3B", size = 7 }) => (
  <span
    style={{
      display: "inline-block",
      width: size,
      height: size,
      background: color,
      transform: "rotate(45deg)",
      flexShrink: 0,
      marginTop: 5,
    }}
  />
);

/* ─────────────────────────────────────────────────────────────
   SLIDE RENDERER
───────────────────────────────────────────────────────────── */
const SlideContent = ({ slide, animKey }) => {
  const c = slide;
  const gold = c.tagColor || "#B78E3B";

  const anim = (delay = 0) => ({
    animation: `fadeUp 0.55s ease both`,
    animationDelay: `${delay}ms`,
  });

  /* ---------- HERO ---------- */
  if (c.type === "hero") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: "40px 28px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* BG radial glow */}
        <div
          style={{
            position: "absolute",
            width: 340,
            height: 340,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(183,142,59,0.12) 0%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-55%)",
            pointerEvents: "none",
          }}
        />
        {/* Rotating ring */}
        <div
          style={{
            position: "absolute",
            width: 260,
            height: 260,
            border: "1px dashed rgba(183,142,59,0.18)",
            borderRadius: "50%",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-55%)",
            animation: "rotateSlow 30s linear infinite",
            pointerEvents: "none",
          }}
        />

        {/* Emoji row */}
        <div
          style={{
            fontSize: 28,
            letterSpacing: 16,
            marginBottom: 20,
            animation: "float 4s ease-in-out infinite",
            ...anim(0),
          }}
        >
          {c.accent}
        </div>

        {/* Overline */}
        <div
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: 10,
            letterSpacing: 5,
            color: gold,
            textTransform: "uppercase",
            marginBottom: 14,
            ...anim(80),
          }}
        >
          {c.subtitle}
        </div>

        {/* Big title */}
        <div
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.1,
            background: `linear-gradient(135deg, #8B6914 0%, ${gold} 40%, #D4A843 70%, #8B6914 100%)`,
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            animation: "fadeUp 0.55s ease both, shimmer 4s linear infinite",
            animationDelay: "160ms, 1s",
            marginBottom: 18,
          }}
        >
          {c.title}
        </div>

        {/* Ornament */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            width: "70%",
            marginBottom: 20,
            ...anim(240),
          }}
        >
          <div
            style={{
              flex: 1,
              height: 1,
              background: `linear-gradient(90deg, transparent, ${gold}, transparent)`,
            }}
          />
          <Diamond color={gold} size={8} />
          <div
            style={{
              flex: 1,
              height: 1,
              background: `linear-gradient(90deg, transparent, ${gold}, transparent)`,
            }}
          />
        </div>

        {/* Body */}
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 17,
            fontStyle: "italic",
            lineHeight: 1.75,
            color: "#5A4A2A",
            maxWidth: 320,
            ...anim(320),
          }}
        >
          {c.body}
        </p>

        {/* Swipe hint */}
        <div
          style={{
            marginTop: 36,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            opacity: 0.5,
            ...anim(480),
          }}
        >
          <div
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: 10,
              letterSpacing: 3,
              color: gold,
              textTransform: "uppercase",
            }}
          >
            Tap next to begin
          </div>
          <div style={{ color: gold, fontSize: 18 }}>↓</div>
        </div>
      </div>
    );
  }

  /* ---------- PRAYER ---------- */
  if (c.type === "prayer") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: "40px 32px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 380,
            height: 380,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(183,142,59,0.1) 0%, transparent 65%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            animation: "pulse 5s ease-in-out infinite",
          }}
        />
        <div style={{ fontSize: 36, marginBottom: 22, ...anim(0) }}>
          {c.emoji}
        </div>
        <div
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 18,
            color: "#6B4F1A",
            marginBottom: 24,
            ...anim(100),
          }}
        >
          {c.title}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {c.paragraphs.map((p, i) => (
            <p
              key={i}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 17,
                lineHeight: 1.85,
                color: "#4A3A1C",
                fontStyle: i % 2 === 0 ? "normal" : "italic",
                ...anim(160 + i * 80),
              }}
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    );
  }

  /* ---------- TEXT ---------- */
  if (c.type === "text") {
    return (
      <div style={{ padding: "28px 28px 20px", height: "100%", overflowY: "auto" }}>
        {/* Tag */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            background: hexToRgba(gold, 0.12),
            border: `1px solid ${hexToRgba(gold, 0.35)}`,
            padding: "5px 14px",
            borderRadius: 20,
            marginBottom: 18,
            ...anim(0),
          }}
        >
          <Diamond color={gold} size={6} />
          <span
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: 10,
              letterSpacing: 2.5,
              color: gold,
              textTransform: "uppercase",
            }}
          >
            {c.tag}
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 20,
            fontWeight: 400,
            color: "#3A2A0A",
            marginBottom: 20,
            lineHeight: 1.35,
            ...anim(80),
          }}
        >
          {c.title}
        </div>

        {/* Paragraphs */}
        {c.paragraphs.map((p, i) => (
          <p
            key={i}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 17,
              lineHeight: 1.78,
              color: p.startsWith('"') ? "#5A3A0A" : "#4A3A1C",
              fontStyle: p.startsWith('"') ? "italic" : "normal",
              fontWeight: p.startsWith('"') ? 600 : 300,
              marginBottom: 14,
              ...anim(140 + i * 70),
            }}
          >
            {p}
          </p>
        ))}

        {/* Quote block */}
        {c.quote && (
          <div
            style={{
              borderLeft: `3px solid ${gold}`,
              paddingLeft: 16,
              margin: "18px 0",
              ...anim(300),
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 16,
                fontStyle: "italic",
                lineHeight: 1.7,
                color: "#6B4F1A",
              }}
            >
              {c.quote}
            </p>
          </div>
        )}

        {/* Footer note */}
        {c.footer && (
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: 13,
              color: "#7A6040",
              marginTop: 12,
              lineHeight: 1.6,
              ...anim(360),
            }}
          >
            {c.footer}
          </p>
        )}
      </div>
    );
  }

  /* ---------- BULLETS ---------- */
  if (c.type === "bullets") {
    return (
      <div style={{ padding: "28px 28px 20px", height: "100%", overflowY: "auto" }}>
        {/* Tag */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            background: hexToRgba(gold, 0.12),
            border: `1px solid ${hexToRgba(gold, 0.35)}`,
            padding: "5px 14px",
            borderRadius: 20,
            marginBottom: 18,
            ...anim(0),
          }}
        >
          <Diamond color={gold} size={6} />
          <span
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: 10,
              letterSpacing: 2.5,
              color: gold,
              textTransform: "uppercase",
            }}
          >
            {c.tag}
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 20,
            fontWeight: 400,
            color: "#3A2A0A",
            marginBottom: 16,
            lineHeight: 1.35,
            ...anim(80),
          }}
        >
          {c.title}
        </div>

        {/* Intro sentence */}
        {c.intro && (
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 16,
              lineHeight: 1.65,
              color: "#5A4A2A",
              marginBottom: 14,
              ...anim(140),
            }}
          >
            {c.intro}
          </p>
        )}

        {/* Bullets */}
        {c.bullets &&
          c.bullets.map((b, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 11,
                marginBottom: 11,
                ...anim(180 + i * 60),
              }}
            >
              <Diamond color={gold} size={7} />
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 17,
                  lineHeight: 1.65,
                  color: "#3D2D10",
                }}
              >
                {b}
              </span>
            </div>
          ))}

        {/* listItems variant */}
        {c.listItems &&
          c.listItems.map((it, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 11,
                marginBottom: 11,
                ...anim(180 + i * 60),
              }}
            >
              <Diamond color={gold} size={7} />
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 17,
                  lineHeight: 1.65,
                  color: "#3D2D10",
                }}
              >
                {it.label}
              </span>
            </div>
          ))}

        {/* Quote */}
        {c.quote && (
          <div
            style={{
              borderLeft: `3px solid ${gold}`,
              paddingLeft: 16,
              marginTop: 16,
              background: hexToRgba(gold, 0.06),
              borderRadius: "0 8px 8px 0",
              padding: "12px 16px",
              ...anim(500),
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 15,
                fontStyle: "italic",
                lineHeight: 1.7,
                color: "#6B4F1A",
                whiteSpace: "pre-line",
              }}
            >
              {c.quote}
            </p>
          </div>
        )}
      </div>
    );
  }

  /* ---------- COMPARISON SHARED ---------- */
  if (c.type === "comparison-shared") {
    return (
      <div style={{ padding: "28px 28px 20px", height: "100%", overflowY: "auto" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            background: hexToRgba(gold, 0.12),
            border: `1px solid ${hexToRgba(gold, 0.35)}`,
            padding: "5px 14px",
            borderRadius: 20,
            marginBottom: 18,
            ...anim(0),
          }}
        >
          <Diamond color={gold} size={6} />
          <span
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: 10,
              letterSpacing: 2.5,
              color: gold,
              textTransform: "uppercase",
            }}
          >
            {c.tag}
          </span>
        </div>

        <div
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 20,
            color: "#3A2A0A",
            marginBottom: 6,
            lineHeight: 1.35,
            ...anim(80),
          }}
        >
          {c.title}
        </div>
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: 11,
            letterSpacing: 2,
            color: "#7A6040",
            marginBottom: 20,
            textTransform: "uppercase",
            ...anim(120),
          }}
        >
          Christians & Muslims both believe:
        </p>

        {c.sharedItems.map((it, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 16px",
              background:
                i % 2 === 0
                  ? hexToRgba(gold, 0.06)
                  : "rgba(122,158,142,0.06)",
              borderRadius: 10,
              marginBottom: 8,
              border: `1px solid ${hexToRgba(gold, 0.15)}`,
              ...anim(160 + i * 65),
            }}
          >
            <span style={{ fontSize: 14 }}>{i % 2 === 0 ? "✝" : "☽"}</span>
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 17,
                color: "#3D2D10",
                flex: 1,
              }}
            >
              {it}
            </span>
            <span style={{ fontSize: 14 }}>{i % 2 === 0 ? "☽" : "✝"}</span>
          </div>
        ))}

        <div
          style={{
            borderLeft: `3px solid ${gold}`,
            paddingLeft: 16,
            marginTop: 16,
            background: hexToRgba(gold, 0.06),
            borderRadius: "0 8px 8px 0",
            padding: "12px 16px",
            ...anim(600),
          }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 16,
              fontStyle: "italic",
              color: "#6B4F1A",
            }}
          >
            {c.quote}
          </p>
        </div>
      </div>
    );
  }

  /* ---------- COMPARISON ---------- */
  if (c.type === "comparison") {
    return (
      <div style={{ padding: "28px 28px 20px", height: "100%", overflowY: "auto" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            background: hexToRgba(gold, 0.12),
            border: `1px solid ${hexToRgba(gold, 0.35)}`,
            padding: "5px 14px",
            borderRadius: 20,
            marginBottom: 18,
            ...anim(0),
          }}
        >
          <Diamond color={gold} size={6} />
          <span
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: 10,
              letterSpacing: 2.5,
              color: gold,
              textTransform: "uppercase",
            }}
          >
            {c.tag}
          </span>
        </div>

        <div
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 20,
            color: "#3A2A0A",
            marginBottom: 18,
            lineHeight: 1.35,
            ...anim(80),
          }}
        >
          {c.title}
        </div>

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
        >
          {/* Left */}
          <div
            style={{
              background: "rgba(100,140,200,0.08)",
              border: "1px solid rgba(100,140,200,0.25)",
              borderRadius: 12,
              padding: 16,
              ...anim(160),
            }}
          >
            <div
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: 10,
                letterSpacing: 2,
                color: "#5A7ABE",
                textTransform: "uppercase",
                marginBottom: 14,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              {c.leftIcon} {c.leftTitle}
            </div>
            {c.leftItems.map((it, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 8,
                  marginBottom: 10,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "#5A7ABE",
                    marginTop: 7,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 15,
                    color: "#3D2D10",
                    lineHeight: 1.5,
                  }}
                >
                  {it}
                </span>
              </div>
            ))}
          </div>

          {/* Right */}
          <div
            style={{
              background: hexToRgba(gold, 0.07),
              border: `1px solid ${hexToRgba(gold, 0.25)}`,
              borderRadius: 12,
              padding: 16,
              ...anim(220),
            }}
          >
            <div
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: 10,
                letterSpacing: 2,
                color: gold,
                textTransform: "uppercase",
                marginBottom: 14,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              {c.rightIcon} {c.rightTitle}
            </div>
            {c.rightItems.map((it, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 8,
                  marginBottom: 10,
                  alignItems: "flex-start",
                }}
              >
                <Diamond color={gold} size={5} />
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 15,
                    color: "#3D2D10",
                    lineHeight: 1.5,
                  }}
                >
                  {it}
                </span>
              </div>
            ))}
          </div>
        </div>

        {c.footer && (
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 15,
              fontStyle: "italic",
              color: "#6B4F1A",
              marginTop: 16,
              lineHeight: 1.6,
              ...anim(380),
            }}
          >
            {c.footer}
          </p>
        )}
      </div>
    );
  }

  /* ---------- BEFORE / AFTER ---------- */
  if (c.type === "before-after") {
    return (
      <div style={{ padding: "28px 28px 20px", height: "100%", overflowY: "auto" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            background: hexToRgba(gold, 0.12),
            border: `1px solid ${hexToRgba(gold, 0.35)}`,
            padding: "5px 14px",
            borderRadius: 20,
            marginBottom: 18,
            ...anim(0),
          }}
        >
          <Diamond color={gold} size={6} />
          <span
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: 10,
              letterSpacing: 2.5,
              color: gold,
              textTransform: "uppercase",
            }}
          >
            {c.tag}
          </span>
        </div>

        <div
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 18,
            color: "#3A2A0A",
            marginBottom: 4,
            ...anim(80),
          }}
        >
          {c.title}
        </div>
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: 11,
            letterSpacing: 2,
            color: "#7A6040",
            marginBottom: 18,
            textTransform: "uppercase",
            ...anim(110),
          }}
        >
          {c.subtitle}
        </p>

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
        >
          {/* Before */}
          <div
            style={{
              background: "rgba(196,114,90,0.07)",
              border: "1px solid rgba(196,114,90,0.25)",
              borderRadius: 12,
              padding: 14,
              ...anim(160),
            }}
          >
            <div
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: 10,
                letterSpacing: 2,
                color: "#C4725A",
                textTransform: "uppercase",
                marginBottom: 12,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              ✕ Before
            </div>
            {c.before.map((it, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 7,
                  marginBottom: 9,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "#C4725A",
                    marginTop: 6,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 14,
                    color: "#5A3A2A",
                    lineHeight: 1.45,
                  }}
                >
                  {it}
                </span>
              </div>
            ))}
          </div>

          {/* After */}
          <div
            style={{
              background: "rgba(122,158,142,0.07)",
              border: "1px solid rgba(122,158,142,0.25)",
              borderRadius: 12,
              padding: 14,
              ...anim(220),
            }}
          >
            <div
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: 10,
                letterSpacing: 2,
                color: "#5A9E80",
                textTransform: "uppercase",
                marginBottom: 12,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              ✓ After
            </div>
            {c.after.map((it, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 7,
                  marginBottom: 9,
                  alignItems: "flex-start",
                }}
              >
                <Diamond color="#5A9E80" size={5} />
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 14,
                    color: "#1E4A38",
                    lineHeight: 1.45,
                  }}
                >
                  {it}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            borderLeft: `3px solid ${gold}`,
            padding: "12px 16px",
            background: hexToRgba(gold, 0.06),
            borderRadius: "0 8px 8px 0",
            marginTop: 14,
            ...anim(400),
          }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 15,
              fontStyle: "italic",
              color: "#6B4F1A",
              lineHeight: 1.65,
            }}
          >
            {c.quote}
          </p>
        </div>
      </div>
    );
  }

  return null;
};

/* ─────────────────────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────────────────────── */
export default function App() {
  const [current, setCurrent] = useState(0); // 0-indexed
  const [animKey, setAnimKey] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [direction, setDirection] = useState("next"); // 'next' | 'prev'

  const total = slides.length;
  const slide = slides[current];
  const activeTab = getTabForSlide(current + 1);

  const goTo = useCallback(
    (idx) => {
      if (idx < 0 || idx >= total || transitioning) return;
      setDirection(idx > current ? "next" : "prev");
      setTransitioning(true);
      setTimeout(() => {
        setCurrent(idx);
        setAnimKey((k) => k + 1);
        setTransitioning(false);
      }, 200);
    },
    [current, total, transitioning]
  );

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  /* Keyboard nav */
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [current]);

  /* Swipe */
  const touchStart = useCallback((e) => {
    window._touchStartX = e.touches[0].clientX;
  }, []);

  const touchEnd = useCallback(
    (e) => {
      const diff = window._touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    },
    [current]
  );

  const gold = slide.tagColor || "#B78E3B";
  const progressPct = ((current + 1) / total) * 100;

  /* Tab click → jump to first slide in that tab's range */
  const handleTabClick = (tab) => {
    const targetIdx = tab.range[0] - 1;
    goTo(targetIdx);
  };

  return (
    <>
      <style>{globalStyles}</style>
      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          background: "#FFFBF3",
          display: "flex",
          flexDirection: "column",
          fontFamily: "'Lato', sans-serif",
          position: "relative",
          maxWidth: 480,
          margin: "0 auto",
          boxShadow: "0 0 60px rgba(0,0,0,0.08)",
        }}
        onTouchStart={touchStart}
        onTouchEnd={touchEnd}
      >
        {/* ─── TOP BAR ─── */}
        <div
          style={{
            background: "#FFF8EE",
            borderBottom: "1px solid rgba(183,142,59,0.15)",
            padding: "14px 22px 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              fontSize: 15,
              background: `linear-gradient(135deg, #8B6914, #B78E3B, #D4A843)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontWeight: 700,
            }}
          >
            United
          </div>
          <div
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: 11,
              letterSpacing: 2,
              color: "#9A8060",
            }}
          >
            {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </div>
        </div>

        {/* ─── PROGRESS BAR ─── */}
        <div
          style={{
            height: 3,
            background: "rgba(183,142,59,0.12)",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progressPct}%`,
              background: `linear-gradient(90deg, #B78E3B, #D4A843)`,
              transition: "width 0.4s ease",
              borderRadius: "0 2px 2px 0",
            }}
          />
        </div>

        {/* ─── SLIDE AREA ─── */}
        <div
          style={{
            flex: 1,
            overflow: "hidden",
            position: "relative",
            background:
              slide.type === "hero"
                ? "linear-gradient(160deg, #FFF8EE 0%, #FDEFD2 60%, #FFF8EE 100%)"
                : slide.type === "prayer"
                ? "linear-gradient(160deg, #FFF8EE 0%, #FDF2DC 60%, #FFF8EE 100%)"
                : "#FFFBF3",
          }}
        >
          {/* Geometric decoration for non-hero slides */}
          {slide.type !== "hero" && slide.type !== "prayer" && (
            <div
              style={{
                position: "absolute",
                top: -60,
                right: -60,
                width: 200,
                height: 200,
                border: "1px solid rgba(183,142,59,0.07)",
                transform: "rotate(45deg)",
                pointerEvents: "none",
              }}
            />
          )}

          <div
            key={animKey}
            style={{
              height: "100%",
              opacity: transitioning ? 0 : 1,
              transform: transitioning
                ? direction === "next"
                  ? "translateY(12px)"
                  : "translateY(-12px)"
                : "translateY(0)",
              transition: "opacity 0.2s ease, transform 0.2s ease",
              overflowY: "auto",
            }}
          >
            <SlideContent slide={slide} animKey={animKey} />
          </div>
        </div>

        {/* ─── PREV / NEXT ARROWS ─── */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 22px",
            background: "#FFF8EE",
            borderTop: "1px solid rgba(183,142,59,0.1)",
            flexShrink: 0,
          }}
        >
          <button
            onClick={prev}
            disabled={current === 0}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              background: "none",
              border: "none",
              cursor: current === 0 ? "default" : "pointer",
              opacity: current === 0 ? 0.25 : 1,
              padding: "6px 0",
              transition: "opacity 0.2s",
            }}
          >
            <span
              style={{
                width: 30,
                height: 30,
                border: `1px solid ${hexToRgba(gold, 0.45)}`,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: gold,
                fontSize: 14,
              }}
            >
              ←
            </span>
            <span
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: 10,
                letterSpacing: 2,
                color: gold,
                textTransform: "uppercase",
              }}
            >
              Prev
            </span>
          </button>

          {/* Dot indicator */}
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            {Array.from({ length: Math.min(total, 20) }, (_, i) => (
              <div
                key={i}
                onClick={() => goTo(i)}
                style={{
                  width: i === current ? 20 : 5,
                  height: 5,
                  borderRadius: 3,
                  background: i === current ? gold : `${hexToRgba(gold, 0.25)}`,
                  transition: "width 0.3s ease, background 0.3s ease",
                  cursor: "pointer",
                  animation: i === current ? "dotPop 0.3s ease" : "none",
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            disabled={current === total - 1}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              background: "none",
              border: "none",
              cursor: current === total - 1 ? "default" : "pointer",
              opacity: current === total - 1 ? 0.25 : 1,
              padding: "6px 0",
              transition: "opacity 0.2s",
            }}
          >
            <span
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: 10,
                letterSpacing: 2,
                color: gold,
                textTransform: "uppercase",
              }}
            >
              Next
            </span>
            <span
              style={{
                width: 30,
                height: 30,
                border: `1px solid ${hexToRgba(gold, 0.45)}`,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: gold,
                fontSize: 14,
              }}
            >
              →
            </span>
          </button>
        </div>

        {/* ─── BOTTOM TAB BAR ─── */}
        <div
          style={{
            background: "#FFF8EE",
            borderTop: "1px solid rgba(183,142,59,0.18)",
            display: "flex",
            paddingBottom: "env(safe-area-inset-bottom, 0px)",
            flexShrink: 0,
          }}
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab)}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "10px 4px 12px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  position: "relative",
                  transition: "all 0.2s ease",
                }}
              >
                {/* Active indicator line */}
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "20%",
                      right: "20%",
                      height: 2,
                      background: `linear-gradient(90deg, transparent, #B78E3B, transparent)`,
                      borderRadius: "0 0 2px 2px",
                    }}
                  />
                )}

                <span
                  style={{
                    fontSize: isActive ? 16 : 14,
                    marginBottom: 4,
                    transition: "all 0.2s",
                    filter: isActive ? "none" : "grayscale(0.5) opacity(0.5)",
                  }}
                >
                  {tab.icon}
                </span>
                <span
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: 9,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: isActive ? "#8B6914" : "#B0997A",
                    fontWeight: isActive ? 700 : 400,
                    transition: "all 0.2s",
                  }}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* ─── FOOTER ─── */}
        <div
          style={{
            background: "#FFF4E0",
            borderTop: "1px solid rgba(183,142,59,0.12)",
            padding: "14px 22px",
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 12,
              color: "#9A7850",
              lineHeight: 1.7,
              fontStyle: "italic",
            }}
          >
            Texts composed by Ali Zaeteri
          </p>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 12,
              color: "#9A7850",
              lineHeight: 1.7,
              fontStyle: "italic",
            }}
          >
            Compiled and developed with ❤️ by{" "}
            <a
              href="mailto:Oyeyinka.azeez01@gmail.com"
              style={{
                color: "#B78E3B",
                textDecoration: "none",
                fontWeight: 600,
                borderBottom: "1px solid rgba(183,142,59,0.4)",
              }}
            >
              Akin
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
