/* ==========================================================================
   2026 WRAP UP — Timeline Data, Illustrated Memory Placeholders & Customization
   ========================================================================== */

const MONTHS = [
  {
    id: "january",
    name: "January",
    copy: "This was the second time I brought you flowers. I was nervous, a little scared, but seeing you smile with those flowers in your hands made every bit of it worth it. You looked absolutely adorable.",
    palette: ["#f8d5dc", "#f3a8b8", "#6d4c41"]
  },
  {
    id: "february",
    name: "February",
    copy: "We look like two little puppies, wrapped in a world of sweetness. So ridiculously adorable, I could stare at us foreverrr. We look sooo cute together! 🥹❤️",
    palette: ["#fde2d2", "#f4978e", "#5d4037"]
  },
  {
    id: "march",
    name: "March",
    copy: "I could go to war and back just to protect this picture; it's that precious to me. And believe me, this colour was made for you. No one in this entire world could ever wear it quite as beautifully as you do.",
    palette: ["#e2ece9", "#8ecae6", "#3d5a80"]
  },
  {
    id: "april",
    name: "April",
    copy: "Okkk, I think I owe you a tiny apology for being a little too clingy that dayyy. But in my defence, you were just too squishy, too adorable, and impossibly huggableee! My heart simply forgot how to behave around all that cuteness. Can you really blame me for wanting to steal a few more moments with you?",
    palette: ["#e8dff5", "#b892ff", "#4a3f55"]
  },
  {
    id: "may",
    name: "May",
    copy: "Ahhhh, this pictureee… it might just steal the breath right out of me. Hawww, perhaps one day, one little glimpse of this face will be enough to make me melt completely. You really have no idea what you do to my heart.",
    palette: ["#fef1c7", "#f6bd60", "#6b4f35"]
  },
  {
    id: "june",
    name: "June",
    copy: "Our very first picture togetherrr, and perhaps one of my favourite little memories. I think I fell for your smile long before I ever realised it. The very first time you smiled in front of me, I swear, my heart forgot its rhythm and butterflies took over. Little did you know, that one smile had already made you someone I couldn't help but look forward to seeing. And even now, that smile has exactly the same effect on me.",
    palette: ["#d8f3dc", "#74c69d", "#2d6a4f"]
  },
  {
    id: "july",
    name: "July",
    copy: "Thank you for giving me this picture. I could spend an entire day just admiring you. There's something about this photograph that makes my heart skip a beat every single time I look at it.",
    palette: ["#d8e2dc", "#84a59d", "#3d405b"]
  },
  {
    id: "august",
    name: "August",
    copy: "Our little café-hunting adventures are going to be one of the sweetest chapters of my lifeee. You might think we're out there hunting for pretty cafés, but little do you know, the cafés are just an excuse for me to spend a little more time with you. To hold your hand, play with your hair, gently squish those adorable cheeks and get lost in your smile. I couldn't care less about how many cafés we visit, as long as I get to share those little moments with you. Because, honestly, the destination was never the café… it was always youuu. And I have a feeling these little adventures will become some of my favourite memories ever. ❤️✨",
    palette: ["#ffe5d9", "#ff9b85", "#6d597a"]
  },
  {
    id: "september",
    name: "September",
    copy: "How can someone be this pretty and full of sunshine? This picture is a little piece of happiness I'll forever keep close to my heart.",
    palette: ["#f2e9e4", "#c9ada7", "#4a4e69"]
  },
  {
    id: "october",
    name: "October",
    copy: "This picture takes me back to our last dayyy. You know, I wanted to hold you a little closer and steal a few more moments before we said goodbye. I just didn't want you to gooo, knowing who knows how many days would pass before I got to see you again. And that dayyy, your lips, your rosy cheeks and that beautiful smile of yours had me completely lost for words. I swear, time could have stood still for a little longer, and I wouldn't have complained. I just wanted a few more seconds with you, a few more smiles, and perhaps one more glimpse of that face I'm hopelessly fond of.",
    palette: ["#fae1dd", "#fec5bb", "#7f4f24"]
  },
  {
    id: "november",
    name: "November",
    copy: "Okayyy, someone call the fire brigade, because you're setting the whole world on fireee! You're looking dangerously gorgeous, and honestly, I don't think my heart was prepared for this much beauty. How am I supposed to act normal after seeing this?",
    palette: ["#eae4e9", "#b5838d", "#4a3b47"]
  },
  {
    id: "december",
    name: "December",
    copy: "Finally, this pictureee! After all those sleepless nights, endless planning and all the madness of our Rotaract Week, we finally made it happen. While we were busy bringing our little dream to life, I was quietly falling for you, a little more with every passing moment. You might remember those days for all the hard work, but I'll always remember them for the countless little moments when my heart chose you, all over again.",
    palette: ["#d6e6f2", "#769fcd", "#2b4162"]
  }
];

const STICKERS = [
  // Gold Star
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6l7.5 16 17.5 2.2-12.8 12.2 3.3 17.4L32 45.2l-15.5 8.6 3.3-17.4L7 24.2 24.5 22z" fill="#f0c76e" stroke="#9b7225" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
  // Strawberry
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 18c-8 4-10 18-3 28 5 7 11 12 13 12s8-5 13-12c7-10 5-24-3-28-6-3-14-3-20 0z" fill="#d93848" stroke="#8d1c28" stroke-width="2.5"/><path d="M20 18c3-6 9-9 12-9s9 3 12 9c-4 2-8 2-12 0-4 2-8 2-12 0z" fill="#5da657" stroke="#366c31" stroke-width="2"/><circle cx="25" cy="31" r="1.6" fill="#ffd9a0"/><circle cx="35" cy="29" r="1.6" fill="#ffd9a0"/><circle cx="31" cy="40" r="1.6" fill="#ffd9a0"/></svg>`,
  // Pink Heart
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54s-20-12.5-20-27c0-7.5 5.8-13 12.5-13 4.2 0 6.5 2 7.5 4.2 1-2.2 3.3-4.2 7.5-4.2C46.2 14 52 19.5 52 27c0 14.5-20 27-20 27z" fill="#f27a96" stroke="#b83b58" stroke-width="2.5"/></svg>`,
  // Cute Sun / Sparkle
  `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="14" fill="#ffd966" stroke="#b58322" stroke-width="2.5"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M14 14l6 6M44 44l6 6M50 14l-6 6M20 44l-6 6" stroke="#b58322" stroke-width="2.5" stroke-linecap="round"/></svg>`
];

/**
 * Generates a warm, illustrated romantic couple SVG data URI so every polaroid
 * and collage circle renders beautifully offline without broken URLs.
 */
function makeCouplePlaceholderSVG(label, bg, accent, dark) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 340">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg}"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0.45"/>
        </linearGradient>
      </defs>
      <rect width="320" height="340" fill="url(#g)"/>
      <circle cx="258" cy="64" r="34" fill="#ffffff" fill-opacity="0.45"/>
      <circle cx="64" cy="272" r="46" fill="#ffffff" fill-opacity="0.28"/>
      <!-- Couple Silhouette / Warm Illustration -->
      <g transform="translate(56, 86)">
        <!-- Left person -->
        <circle cx="68" cy="68" r="32" fill="#f6d5be"/>
        <path d="M36 66 C36 32, 100 32, 100 66 C94 48, 44 48, 36 66Z" fill="${dark}"/>
        <path d="M22 186 C22 132, 114 132, 114 186 Z" fill="${dark}" opacity="0.88"/>
        <!-- Right person -->
        <circle cx="136" cy="76" r="30" fill="#f9decb"/>
        <path d="M106 72 C106 34, 168 34, 168 88 C164 62, 112 58, 106 72Z" fill="#4a312c"/>
        <path d="M92 186 C92 136, 180 136, 180 186 Z" fill="${accent}"/>
        <!-- Little Heart -->
        <path d="M103 42 c-4-7-14-5-15 3 0 7 15 16 15 16s15-9 15-16c-1-8-11-10-15-3z" fill="#e6536c"/>
      </g>
      <text x="160" y="314" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" fill="${dark}" opacity="0.75">${label}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const STORAGE_KEY_PHOTOS = "wrapup_2026_photos_v1";

function loadSavedPhotos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_PHOTOS) || "{}");
  } catch {
    return {};
  }
}

function savePhoto(photoId, dataUrl) {
  const photos = loadSavedPhotos();
  photos[photoId] = dataUrl;
  localStorage.setItem(STORAGE_KEY_PHOTOS, JSON.stringify(photos));
}

function renderTimeline() {
  const timeline = document.getElementById("timeline");
  timeline.innerHTML = MONTHS.map((m, idx) => {
    const isEven = idx % 2 === 1;
    const stickerA = STICKERS[idx % STICKERS.length];
    const stickerB = STICKERS[(idx + 2) % STICKERS.length];

    return `
      <article class="month-row ${isEven ? "month-row--reverse" : ""}">
        <div class="month-photo-col">
          <div class="polaroid month-polaroid">
            <div class="washi-tape" aria-hidden="true"></div>
            <div class="photo-frame">
              <img id="img-month-${m.id}" loading="lazy" decoding="async" alt="Memory photo" />
            </div>
          </div>
          <div class="sticker month-sticker-b">${stickerB}</div>
        </div>
        <div class="month-text-col">
          <div class="sticker month-sticker-a">${stickerA}</div>
          <p class="month-copy">${m.copy}</p>
        </div>
      </article>
    `;
  }).join("");
}

function hydratePhotos() {
  const saved = loadSavedPhotos();

  // Cover photos are fixed and cannot be changed
  for (let i = 1; i <= 7; i++) {
    const img = document.getElementById(`img-cover-${i}`);
    if (img) img.src = `photos/cover-${i}.jpg`;
  }

  // Hero photo 1 is fixed to photos/hero-1.jpg
  const hero1 = document.getElementById("img-hero-1");
  if (hero1) hero1.src = "photos/hero-1.jpg";

  // Hero photo 2 is fixed to photos/hero-2.jpg
  const hero2 = document.getElementById("img-hero-2");
  if (hero2) hero2.src = "photos/hero-2.jpg?v=32";

  // Monthly photos
  MONTHS.forEach((m) => {
    const id = `month-${m.id}`;
    const img = document.getElementById(`img-${id}`);
    if (img) {
      img.src = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"].includes(m.id)
        ? `photos/${m.id}.jpg`
        : (saved[id] || makeCouplePlaceholderSVG(m.name, m.palette[0], m.palette[1], m.palette[2]));
    }
  });

  // Finale 8-photo ring
  const ringPalettes = [
    ["#f8d5dc", "#f3a8b8", "#5d4037"],
    ["#d6e6f2", "#769fcd", "#2b4162"],
    ["#fef1c7", "#f6bd60", "#6b4f35"],
    ["#d8f3dc", "#74c69d", "#2d6a4f"],
    ["#e8dff5", "#b892ff", "#4a3f55"],
    ["#ffe5d9", "#ff9b85", "#6d597a"],
    ["#e2ece9", "#8ecae6", "#3d5a80"],
    ["#fae1dd", "#fec5bb", "#7f4f24"]
  ];

  for (let i = 1; i <= 8; i++) {
    const img = document.getElementById(`img-ring-${i}`);
    if (img) img.src = `photos/ring-${i}.jpg?v=31`;
  }
}

function setupInteractions() {
  // Page 1 <-> Page 2 navigation
  const coverPage = document.getElementById("coverPage");
  const surprisePage = document.getElementById("surprisePage");
  const openBtn = document.getElementById("openSurpriseBtn");
  const backBtn = document.getElementById("backToCoverBtn");

  const showSurprise = () => {
    coverPage.classList.add("is-hidden");
    surprisePage.classList.remove("is-hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const showCover = () => {
    surprisePage.classList.add("is-hidden");
    coverPage.classList.remove("is-hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (openBtn) openBtn.addEventListener("click", showSurprise);
  if (backBtn) backBtn.addEventListener("click", showCover);
}

document.addEventListener("DOMContentLoaded", () => {
  renderTimeline();
  hydratePhotos();
  setupInteractions();
});
