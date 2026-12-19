// 散歩メモ 紹介ページ
// 言語切替 (ja / en) ／ scroll ヘッダ ／ fade-in
//
// 日本語は index.html に書いたものをそのまま使い、ここには英語だけを置く。
// 英語の呼び名は、アプリの en.lproj/Localizable.strings に合わせている（Start / Save Spot / Places to Go / Journal など）。

const en = {
  page_title: "Walk Memo - Keep your walks and what you find",
  meta_description:
    "Walk Memo is an iPhone app that keeps your walking routes and the things you find along the way on a map. Collect places to go, follow a route around them, and write a short journal when you get home. No login. Your walks are saved on your iPhone.",
  app_name: "Walk Memo",

  nav_flow: "How It Works",
  nav_features: "Features",
  nav_download: "Download",
  nav_privacy: "Privacy",
  nav_contact: "Contact",

  hero_title_line1: "Keep your walks",
  hero_title_line2: "and what you find.",
  hero_description:
    "A cat in the sun, a bakery you never noticed, a beautiful sunset. Walk Memo keeps what you find on a map, together with the route you walked. Collect places to go, and it shows you a route around them, too.",
  hero_cta_download: "Download",
  hero_cta_flow: "See How It Works",

  flow_title: "How a walk goes",
  flow_lead: "Just tap Start and walk, and your route is kept. Everything else is up to you.",
  flow_plan_title: "Pick places to go",
  flow_plan_text: "Show nearby cafes and bakeries on the map, and add the ones you like to Places to Go.",
  flow_walk_title: "Tap Start and walk",
  flow_walk_text: "Your route is drawn on the map. It keeps recording while your iPhone is in your pocket.",
  flow_find_title: "Found something? Save Spot",
  flow_find_text: "A cat, a flower, a view, a bench. Keep it right there, with photos or a short note.",
  flow_diary_title: "Write a journal at home",
  flow_diary_text: "Add your mood, a few words, and photos. You can also write it later.",

  features_title: "Features",
  feature_nearby_title: "Nearby places, all on the map",
  feature_nearby_text:
    "Cafes, bakeries, parks, museums, and scenic spots. Tap a type to see those places on the map. Move the map to search somewhere else.",
  feature_route_title: "A route around your places",
  feature_route_text:
    "Links the places you want to visit in an order that keeps the walk short. You can also show the route to just one place.",
  feature_spot_title: "Your finds stay on the map",
  feature_spot_text:
    "Saved spots are still on the map on your next walk. If you only want one for that day, you can hide it afterwards.",
  feature_lock_title: "Check from the Lock Screen",
  feature_lock_text:
    "See your time, distance, and next place without opening the app. You can pause and resume there, too.",
  feature_record_title: "Look back on your walks",
  feature_record_text:
    "Route, distance, time, estimated steps, and the places you stopped. Each walk is listed with its journal.",
  feature_icloud_title: "Back up to iCloud",
  feature_icloud_text:
    "Turn it on to get your walks back after switching phones. Photos are not backed up and stay on your iPhone.",

  download_title: "Download",
  download_heading: "Start with your next walk",
  download_subheading: "No sign-up and no login. Free to use.",
  download_button: "Download on the App Store",
  download_requirements_title: "Requirements",
  download_requirements_ios: "iOS 27.0 or later",
  download_requirements_devices: "iPhone, portrait",
  download_requirements_language: "Japanese and English",
  download_requirements_price: "Free, with ads",
  download_requirements_iap: "No in-app purchases",

  privacy_title: "Privacy Policy",
  privacy_handling_heading: "How we handle your information",
  privacy_handling_text:
    "Walk Memo (“the app”) respects your privacy and works to protect your personal information. The app does not require an account, and the developer does not operate a server. The developer cannot see your routes or journal.",
  privacy_collect_heading: "Information the app handles",
  privacy_collect_text:
    "The app records your walks (route, date, time, and distance), saved spots with their type and notes, places to go, your mood and journal, photos you choose, and your settings. These are saved on your device and are not sent to the developer. The developer does not use analytics. However, Google AdMob may collect information to deliver ads, as described below.",
  privacy_location_heading: "Location",
  privacy_location_text:
    "Your location is used to show where you are, to record your walking route, and to find nearby places and routes. From the time you start a walk until you end or pause it, recording continues while you use other apps or your screen is off. Only if you turn on Start Walks Automatically in Settings, the app also gets your location while it is closed and no walk is being recorded. This lets it tell, when you leave the place you were last at, whether you have gone out on foot. If you allow it, Motion & Fitness data (such as walking or riding in a vehicle, and distance walked) is also used for this, on your device. The information used for this is never sent to the developer. When Start Walks Automatically is off, the app does not get your location while it is closed, except during a walk. You can change location access at any time in iPhone Settings > Privacy & Security > Location Services.",
  privacy_map_heading: "Maps and place search",
  privacy_map_text:
    "The app uses Apple’s map services to show maps, search for places, and look up place names and routes. When it does, information such as your search words, your current location, and the map position is sent to Apple. Apple handles this information under its own privacy policy.",
  privacy_photo_heading: "Photos",
  privacy_photo_text:
    "The app only reads the photos you choose. They are copied into the app and are not sent anywhere.",
  privacy_icloud_heading: "iCloud",
  privacy_icloud_text:
    "Only if you turn on “Back Up to iCloud” in Settings, your walks (routes and journals), places to go, and saved spots are stored in your iCloud and synced between devices using the same Apple Account. The developer cannot see them. Photos are not stored in iCloud.",
  privacy_ads_heading: "Ads",
  privacy_ads_text:
    "The app shows ads using Google AdMob. To deliver ads and measure their performance, AdMob may collect information such as the advertising identifier (IDFA), an approximate area estimated from your IP address, your device type, and how you view or interact with ads. The app never gives your routes, saved spots, or journal to Google for ads. If you do not allow tracking, the IDFA is not used (ads are still shown). You can change this at any time in iPhone Settings > Privacy & Security > Tracking. In some regions, you will be asked for consent about ads, and you can change your choice in the app’s Settings.",
  privacy_ads_link: "How Google uses information",
  privacy_delete_heading: "Deleting your data",
  privacy_delete_text:
    "“Erase All Data” in the app’s Settings removes your walks, places to go, saved spots, and photos. If backup is on, the data in iCloud and on your other devices is removed too. Deleting the app removes the data on your device, but data backed up to iCloud remains. It also remains if you only turn backup off. To remove it from iCloud as well, use “Erase All Data” while backup is on, and then delete the app.",
  privacy_children_heading: "Children",
  privacy_children_text:
    "The app is not mainly intended for children. It has no in-app purchases, but it does show ads.",
  privacy_change_heading: "Changes to this policy",
  privacy_change_text: "If this policy changes, we will post the update on this page.",
  privacy_contact_heading: "Contact",
  privacy_contact_text_before: "If you have questions about this policy, please ",
  privacy_contact_link: "contact us",
  privacy_contact_text_after: ".",
  privacy_update: "Last updated: December 18, 2026",

  contact_title: "Contact",
  contact_intro: "Questions, bug reports, and feature ideas are all welcome by email.",
  contact_note:
    "For bug reports, it helps to include your iPhone model, iOS version, and the screen you were on.",

  footer_copyright: "© 2026 Walk Memo",
};

// ── Language ─────────────────────────────────────────────────────────────────

const metaDescription = document.querySelector('meta[name="description"]');
const ja = { meta_description: metaDescription.content };
document.querySelectorAll("[data-i18n-key]").forEach((el) => {
  ja[el.dataset.i18nKey] = el.textContent.trim();
});

// 保存が使えない設定のブラウザでも、ページは動くようにする
const saved = {
  get: () => { try { return localStorage.getItem("lang"); } catch { return null; } },
  set: (v) => { try { localStorage.setItem("lang", v); } catch { /* 覚えないだけ */ } },
};

// ?lang=en のリンク → 前に選んだ言語 → ブラウザの言語、の順
function detectLanguage() {
  const asked = [new URLSearchParams(location.search).get("lang"), saved.get()].find((l) => l === "ja" || l === "en");
  return asked ?? ((navigator.language || "ja").startsWith("ja") ? "ja" : "en");
}

function applyLanguage(lang) {
  const t = lang === "en" ? en : ja;
  document.documentElement.lang = lang;
  metaDescription.content = t.meta_description;
  document.querySelectorAll("[data-i18n-key]").forEach((el) => {
    el.textContent = t[el.dataset.i18nKey] ?? ja[el.dataset.i18nKey];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isOn = btn.dataset.lang === lang;
    btn.classList.toggle("active", isOn);
    btn.setAttribute("aria-pressed", isOn);
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.lang);
    saved.set(btn.dataset.lang);
  });
});
applyLanguage(detectLanguage());

// ── Header（下に送ると隠れ、戻すと出る） ─────────────────────────────────────

const header = document.querySelector(".header");
let lastScrollY = window.scrollY;
window.addEventListener(
  "scroll",
  () => {
    header.classList.toggle("is-hidden", window.scrollY > lastScrollY && window.scrollY > 100);
    lastScrollY = window.scrollY;
  },
  { passive: true },
);
header.addEventListener("focusin", () => header.classList.remove("is-hidden"));

// ── Fade-in ──────────────────────────────────────────────────────────────────

// はじめから見えているものは隠さない。監視が使えない環境では何もしない（＝全部見える）
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
      e.target.classList.remove("is-waiting");
      observer.unobserve(e.target);
    });
  });
  document.querySelectorAll(".flow-step, .feature-card, .download-info, .download-requirements").forEach((el) => {
    if (el.getBoundingClientRect().top <= window.innerHeight) return;
    el.classList.add("is-waiting");
    observer.observe(el);
  });
}
