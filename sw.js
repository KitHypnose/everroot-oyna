const PREFIX = "everroot-";
const CACHE = PREFIX + "20261224164957-e8f1507b";
const FILES = ["assets/autumn-BbmOmzY4.webp","assets/bigWorld-lUe-BsSX.js","assets/boot-CY4m1gKY.js","assets/boot-Fdms-hR1.css","assets/cards-BPJSSCkd.webp","assets/cards-Cx_9Ymk4.webp","assets/cards-D7QFbDKk.webp","assets/far-DUNMHPoG.webp","assets/fu_armchair-DDz-wtcr.webp","assets/fu_bed-CNl2n2-b.webp","assets/fu_bookshelf-Dvteakdr.webp","assets/fu_cabinet-BYsFNfSF.webp","assets/fu_chest-BGwWEKxh.webp","assets/fu_desk-DKF6uXUF.webp","assets/fu_kilim_stand-BIH6kvTW.webp","assets/fu_rug-BxQvssVe.webp","assets/fu_stove-BeCHBz-m.webp","assets/fu_tea_cabinet-CvEZGVnP.webp","assets/fu_tool_rack-DklZ6iWT.webp","assets/fu_wardrobe-B3sd1QWg.webp","assets/guests-CWVg8eo1.webp","assets/hut_inside-AGjeNpNS.webp","assets/ice-VYp4hImQ.webp","assets/icons-CjPyadAY.webp","assets/index-DdL5hzRj.js","assets/keeps-CvSWpkgY.js","assets/plants-CO6UjtWW.webp","assets/preview-DHhj64st.js","assets/review-80JPIkmi.js","assets/room_floor_stone-VJI9VzeS.webp","assets/room_floor_tile-36BO6RTm.webp","assets/room_floor_wood-BOltvC37.webp","assets/room_wall_board-CkwyVGWG.webp","assets/room_wall_leaf-BCyDtDh7.webp","assets/room_wall_plaster-BTZVXl-m.webp","assets/save-STL4deby.js","assets/things-DwWobJvE.webp","assets/tree_1-BM_9MboO.webp","assets/tree_10-B1LTN0Xt.webp","assets/tree_2-PXOHhJxp.webp","assets/tree_3-Bh6pgyhL.webp","assets/tree_4-BF3R_Xl9.webp","assets/tree_5-CljuRqLB.webp","assets/tree_6-C7KlZEPn.webp","assets/tree_7-Csayrn0P.webp","assets/tree_8-D0G95fr9.webp","assets/tree_9-C85XFzSj.webp","assets/tree_slice-CqJA9lDd.webp","assets/winter-DQphyP8f.webp","assets/world_0-D6hdsSXg.webp","assets/world_1-ZjYyU18e.webp","assets/world_2-BvgHTk4A.webp","assets/world_3-C2G6tHEG.webp","assets/world_4-B26CIE8I.webp","assets/world_5-Bjktf5a8.webp","assets/world_6-DFkVdYEL.webp","assets/world_7-_KghSZH9.webp","assets/world_8-MVfx0uK9.webp","assets/world_9-D-s61BcB.webp","assets/yt_10_age1-CI8upDE_.webp","assets/yt_10_age2-P4mnOUro.webp","assets/yt_10_age3-CiuKAUP4.webp","assets/yt_10_age4-e_IZZQca.webp","assets/yt_10_autumn-BPMuJwLh.webp","assets/yt_10_spring-RsP8f5yJ.webp","assets/yt_10_summer-cX6BGiAj.webp","assets/yt_10_winter-CGnWkRBA.webp","assets/yt_4_age1-fhwfXE_0.webp","assets/yt_4_age2-BIuN8SFv.webp","assets/yt_4_age3-BH5ehk31.webp","assets/yt_4_age4-BljaTxDd.webp","assets/yt_4_autumn-DWMoCFbl.webp","assets/yt_4_spring-4DzTdImZ.webp","assets/yt_4_summer-CwxSJWAT.webp","assets/yt_4_winter-BlvpQV6s.webp","assets/yt_5_age1-DJ-tuL4b.webp","assets/yt_5_age2-DT2utKQy.webp","assets/yt_5_age3-qIeq26Qj.webp","assets/yt_5_age4-8uax9zjJ.webp","assets/yt_5_autumn-DIERRQT8.webp","assets/yt_5_spring-wx8OMT-x.webp","assets/yt_5_summer-D03YzWJq.webp","assets/yt_5_winter-mIGh77GV.webp","assets/yt_6_age1-Ch83pmyf.webp","assets/yt_6_age2-C2atW8Bb.webp","assets/yt_6_age3-DZb4QGAp.webp","assets/yt_6_age4-C_gYBFLX.webp","assets/yt_6_autumn-LvmfsLnf.webp","assets/yt_6_spring-e1bDPhpN.webp","assets/yt_6_summer-BkvyDu_N.webp","assets/yt_6_winter-DVUyLCwd.webp","assets/yt_7_age1-COwXRmIB.webp","assets/yt_7_age2-BZckyley.webp","assets/yt_7_age3-Dm6OC-pu.webp","assets/yt_7_age4-DwAyeaTN.webp","assets/yt_7_autumn-D2mQ3Kpg.webp","assets/yt_7_spring-B9w0iepB.webp","assets/yt_7_summer-CE4hSAxA.webp","assets/yt_7_winter-X8Cg7Hmg.webp","assets/yt_8_age1-C7wrtJa7.webp","assets/yt_8_age2-DxO-t6om.webp","assets/yt_8_age3-DGLKbstE.webp","assets/yt_8_age4-FcQwZSyr.webp","assets/yt_8_autumn-VlSsvUv-.webp","assets/yt_8_spring-PWdLgCfT.webp","assets/yt_8_summer-DFJoja_B.webp","assets/yt_8_winter-DFIB07VR.webp","assets/yt_9_age1-Cc8DrcHV.webp","assets/yt_9_age2-bZAVoXok.webp","assets/yt_9_age3-DTrXBhu3.webp","assets/yt_9_age4-MvsY3Si4.webp","assets/yt_9_autumn-CwxSC07h.webp","assets/yt_9_spring-NASossXb.webp","assets/yt_9_summer-DrWouTZj.webp","assets/yt_9_winter-Pvr9OU_1.webp","icon-180.png","icon-512.png","manifest.webmanifest","ornek.json","ornek2.json","ornek3.json","ornek4.json","ornek5.json","ornek6.json","ornek7.json","ornek8.json","ornek9.json","./"];
const HOME = new URL("./", self.location).pathname;

const mine = async () => (await caches.keys()).filter(name => name.startsWith(PREFIX)).sort();
const hashed = file => file.startsWith("assets/");

async function bring(cache, older, file) {
  if (hashed(file)) {
    if (await cache.match(file)) return;
    for (const c of older) { const kept = await c.match(file); if (kept) return cache.put(file, kept); }
  }
  const answer = await fetch(new Request(file, { cache: hashed(file) ? "default" : "reload" }));
  const page = (answer.headers.get("content-type") ?? "").includes("text/html");
  if (!answer.ok || answer.redirected || page !== (file === "./")) throw new Error(`${file}: ${answer.status}`);
  if (page) {
    const html = await answer.clone().text();
    if (!FILES.filter(f => /^assets\/index-.*\.js$/.test(f)).every(f => html.includes(f))) throw new Error("the page belongs to another version");
  }
  await cache.put(file, answer);
}

async function install() {
  const cache = await caches.open(CACHE), older = await Promise.all((await mine()).filter(n => n !== CACHE).map(n => caches.open(n)));
  const rest = FILES.filter(f => f !== "./");
  await Promise.all([0, 1, 2, 3].map(async () => { for (let f; (f = rest.shift());) await bring(cache, older, f); }));
  await bring(cache, older, "./");
  await self.skipWaiting();
}

async function activate() {
  const before = (await mine()).filter(n => n < CACHE), complete = [];
  for (const n of before) if (await (await caches.open(n)).match(HOME)) complete.push(n);
  await Promise.all(before.filter(n => n !== complete.at(-1)).map(n => caches.delete(n)));
  await self.clients.claim();
}

async function answer(request, isPage) {
  try {
    for (const name of [CACHE, ...(await mine()).filter(n => n < CACHE).reverse()]) {
      const found = await (await caches.open(name)).match(isPage ? HOME : request, { ignoreSearch: true });
      if (found) return found;
    }
  } catch { }
  return fetch(request);
}

self.addEventListener("install", event => event.waitUntil(install()));
self.addEventListener("activate", event => event.waitUntil(activate()));
self.addEventListener("fetch", event => {
  const { request } = event, url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(HOME)) return;
  if (request.mode === "navigate" && url.pathname !== HOME && url.pathname !== `${HOME}index.html`) return;
  event.respondWith(answer(request, request.mode === "navigate"));
});
