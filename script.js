// Tautan media sosial dan nomor WhatsApp toko (format 62...)
const SOSMED = {
  instagram: "https://www.instagram.com/distras.store",
  tiktok: "https://www.tiktok.com/@distras.store",
  shopee: "https://shopee.co.id/distras.store"
};
const WA = "6288902907800";
// [file, nama, jenis, warna latar, harga]  -> isi harga, contoh "Rp150.000"
const P = [
 ["beatles","The Beatles Magical Mystery Tour","krem","#d8cfa6"],
 ["bonjovi","Bon Jovi Live","biru","#b4c9d8"],
 ["acdc","AC/DC Highway to Hell","biru","#c3c8d2"],
 ["gnr","Guns N' Roses World Tour '93","krem","#d9ceb2"],
 ["stones","Rolling Stones Urban Jungle","biru","#b9c6d6"],
 ["marley-pink","Bob Marley Pink","pink","#e3b0c0"],
 ["marley-biru","Bob Marley Biru","biru","#c0c9d8"],
 ["rhcp-1990","RHCP 1990","biru","#b7c8da"],
 ["bssm-merah","RHCP Blood Sugar Merah","pink","#e9b6aa"],
 ["bssm-biru","RHCP Blood Sugar Biru","biru","#c2c8d6"],
 ["metallica-biru","Metallica Ride the Lightning Biru","biru","#b9c5d8"],
 ["metallica-ungu","Metallica Ride the Lightning Ungu","pink","#c9b0c6"],
 ["utero-biru","Nirvana In Utero Biru","biru","#bfcbe0"],
 ["utero-kuning","Nirvana In Utero Kuning","krem","#ecd9a6"],
 ["utero-mauve","Nirvana In Utero Mauve","pink","#cfabc0"],
 ["utero-ungu","Nirvana In Utero Ungu","pink","#d0b4c8"],
 ["nirvana-star","Nirvana Star","biru","#bfc5c4"],
 ["harley-dallas","Harley-Davidson Dallas","hitam","#c9a58c"],
 ["harley-anaheim","Harley-Davidson Anaheim","hitam","#c6b4a4"],
 ["motorhead","Motörhead No Remorse","hitam","#c9a9a6"],
 ["gnr-bercak","Guns N' Roses Bleach","krem","#d5d3b0"],
 ["marley-krem","Bob Marley Krem","krem","#ded0b0"],
 ["sublime","Sublime Long Beach","krem","#e3cf8e"]
];

// Deskripsi: [cerita, grafis depan, grafis belakang]
const D = {
 "beatles":["Washed krem dengan grafis pesawat warna-warni.","Pesawat The Beatles, foto personel dan tulisan Hello, Good Bye","Magical Mystery Tour, pesawat dan Hello, Good Bye"],
 "bonjovi":["Washed biru dengan warna oranye khas rock 80-an.","Foto personel dalam bingkai dan tulisan Live","Tulisan Bon Jovi empat baris"],
 "acdc":["Washed abu kebiruan dengan grafis api.","Logo AC/DC dan foto personel berlatar api","Jadwal tur Oktober dan November"],
 "gnr":["Washed krem pudar dengan rangkaian mawar merah.","Tulisan Guns N' Roses dan foto dalam rangkaian mawar","Skin 'N Bones World Tour '93"],
 "stones":["Washed biru dengan bercak pudar bergaya MTV.","Emblem lidah kecil bertuliskan Urban Jungle","Logo lidah dan MTV ukuran besar, Europe 1990"],
 "marley-pink":["Washed pink yang berani.","Potret Bob Marley dan Catch A Fire","Babylon By Bus dan daftar kota tur"],
 "marley-biru":["Washed biru abu yang adem.","Potret Bob Marley dan Catch A Fire","Babylon By Bus dan daftar kota tur"],
 "rhcp-1990":["Washed biru dengan coretan warna cerah.","Foto personel dalam bingkai pink","Tulisan Red Hot Chili Peppers 1990"],
 "bssm-merah":["Washed merah bata tanpa lengan dengan motif kristik.","Emblem kecil di dada","Motif kristik besar Blood Sugar Sex Magik"],
 "bssm-biru":["Washed biru abu dengan motif kristik.","Emblem kecil di dada","Motif kristik besar Blood Sugar Sex Magik"],
 "metallica-biru":["Washed biru dengan logo pink dan toska.","Logo Metallica di dada","Logo dan jadwal U.S. Tour 1985"],
 "metallica-ungu":["Washed ungu dengan bercak pudar.","Logo Metallica di dada","Logo dan jadwal U.S. Tour 1985"],
 "utero-biru":["Washed putih ke biru dengan coretan tangan.","Malaikat In Utero dan coretan Nirvana","Logo Nirvana, malaikat dan daftar tur"],
 "utero-kuning":["Washed kuning hangat.","Malaikat In Utero dan coretan Nirvana","Logo Nirvana, malaikat dan daftar tur"],
 "utero-mauve":["Washed mauve dengan warna pudar.","Malaikat In Utero dan coretan Nirvana","Logo Nirvana, malaikat dan daftar tur"],
 "utero-ungu":["Washed ungu muda ke ungu tua.","Malaikat In Utero dan coretan Nirvana","Logo Nirvana, malaikat dan daftar tur"],
 "nirvana-star":["Washed abu kebiruan bergaya usang.","Bintang hitam berisi foto pemain gitar","Tulisan besar bertema lagu Nirvana, In Utero"],
 "harley-dallas":["Lengan panjang washed hitam dengan grafis api.","Tengkorak berapi dan logo Harley-Davidson","Sayap, dua tengkorak dan Dallas, Texas"],
 "harley-anaheim":["Lengan panjang washed abu gelap dengan api di lengan.","Tulisan Harley-Davidson berapi di dada","Logo besar Anaheim-Fullerton, California"],
 "motorhead":["Washed hitam dengan aksen merah dan kerah usang.","Maskot Motörhead dan tulisan No Remorse","Jadwal tur 1984 dan simbol sekop"],
 "gnr-bercak":["Washed krem dengan bercak pemutih yang lebih ramai.","Tulisan Guns N' Roses dan foto dalam rangkaian mawar","Skin 'N Bones World Tour '93"],
 "marley-krem":["Washed krem hangat dengan bercak pudar.","Potret Bob Marley dan Catch A Fire","Babylon By Bus dan daftar kota tur"],
 "sublime":["Washed kuning kecokelatan dengan grafis matahari.","Matahari Sublime dan tulisan Long Beach","Jadwal 1995 Summer Tour"]
};
// deskripsi bahasa Inggris
const DEN = {"beatles": ["Cream wash with a colourful plane graphic.", "The Beatles plane, band photo and Hello, Good Bye", "Magical Mystery Tour, plane and Hello, Good Bye"], "bonjovi": ["Blue wash with classic 80s rock orange.", "Framed band photo and Live lettering", "Bon Jovi lettering in four rows"], "acdc": ["Blue-grey wash with flame graphics.", "AC/DC logo and band photo in flames", "October and November tour dates"], "gnr": ["Faded cream wash with red roses.", "Guns N' Roses lettering and photos framed by roses", "Skin 'N Bones World Tour '93"], "stones": ["Blue wash with MTV-style faded splatter.", "Small tongue emblem with Urban Jungle", "Large tongue and MTV logo, Europe 1990"], "marley-pink": ["A bold pink wash.", "Bob Marley portrait and Catch A Fire", "Babylon By Bus and tour city list"], "marley-biru": ["A cool blue-grey wash.", "Bob Marley portrait and Catch A Fire", "Babylon By Bus and tour city list"], "rhcp-1990": ["Blue wash with bright doodles.", "Band photo in a pink frame", "Red Hot Chili Peppers 1990 lettering"], "bssm-merah": ["Sleeveless brick-red wash with cross-stitch art.", "Small chest emblem", "Large cross-stitch Blood Sugar Sex Magik art"], "bssm-biru": ["Blue-grey wash with cross-stitch art.", "Small chest emblem", "Large cross-stitch Blood Sugar Sex Magik art"], "metallica-biru": ["Blue wash with a pink and teal logo.", "Metallica chest logo", "Logo and U.S. Tour 1985 dates"], "metallica-ungu": ["Purple wash with faded splatter.", "Metallica chest logo", "Logo and U.S. Tour 1985 dates"], "nirvana-star": ["Vintage blue-grey wash.", "Black star with a guitarist photo", "Large Nirvana song-themed lettering, In Utero"], "utero-biru": ["White-to-blue wash with hand-drawn details.", "In Utero angel and Nirvana doodle", "Nirvana logo, angel and tour dates"], "utero-kuning": ["A warm yellow wash.", "In Utero angel and Nirvana doodle", "Nirvana logo, angel and tour dates"], "utero-mauve": ["A faded mauve wash.", "In Utero angel and Nirvana doodle", "Nirvana logo, angel and tour dates"], "utero-ungu": ["Light-to-deep purple wash.", "In Utero angel and Nirvana doodle", "Nirvana logo, angel and tour dates"], "harley-dallas": ["Washed black long sleeve with flame graphics.", "Flaming skull and Harley-Davidson logo", "Wings, twin skulls and Dallas, Texas"], "harley-anaheim": ["Washed charcoal long sleeve with flames on the arms.", "Flaming Harley-Davidson lettering on the chest", "Large Anaheim-Fullerton, California logo"], "motorhead": ["Washed black with red accents and a distressed collar.", "Motörhead mascot and No Remorse lettering", "1984 tour dates and ace of spades"], "gnr-bercak": ["Cream wash with heavier bleach splatter.", "Guns N' Roses lettering and photos framed by roses", "Skin 'N Bones World Tour '93"], "marley-krem": ["Warm cream wash with faded splatter.", "Bob Marley portrait and Catch A Fire", "Babylon By Bus and tour city list"], "sublime": ["Washed mustard with a sun graphic.", "Sublime sun and Long Beach lettering", "1995 Summer Tour dates"]};
const $ = id => document.getElementById(id);
// bahasa: teks Indonesia jadi kunci, terjemahan Inggris di bawah
const EN = {"distras.store — Kaos band vintage": "distras.store — Vintage band tees", "Koleksi": "Collection", "Kontak": "Contact", "Keranjang (": "Bag (", "Keranjang": "Bag", "Kaos band washed bergaya vintage.": "Washed vintage-style band tees.", "Lihat koleksi": "View collection", "Semua": "All", "Biru & abu": "Blue & grey", "Merah & ungu": "Red & purple", "Krem & kuning": "Cream & yellow", "Hitam": "Black", "Washed vintage": "Vintage wash", "Warna pudar bergaya lawas.": "Old-school faded colours.", "Dua sisi": "Two sides", "Grafis depan dan belakang.": "Front and back graphics.", "Potongan lebar dan santai.": "Wide, relaxed cut.", "Ketuk kaos untuk melihat detail.": "Tap a tee to see details.", "Kaos band bergaya vintage: warna washed, potongan boxy, grafis depan dan belakang.": "Vintage-style band tees: washed colours, boxy cut, front and back graphics.", "Semua kaos": "All tees", "Bantuan": "Help", "Ikuti kami": "Follow us", "Depan": "Front", "Belakang": "Back", "Tambah ke keranjang": "Add to bag", "Tanya via WhatsApp": "Ask on WhatsApp", "Tutup": "Close", "Toko kaos band bergaya vintage: warna washed, potongan boxy, dengan grafis di depan dan belakang. Ada pertanyaan soal ukuran, stok, atau pesanan? Hubungi kami lewat salah satu akun di bawah.": "A vintage-style band tee shop: washed colours, boxy cut, graphics front and back. Questions about sizes, stock or orders? Reach us through any account below.", "Nama": "Name", "Alamat": "Address", "Nama penerima": "Recipient name", "Jalan, nomor rumah, kecamatan, kota, kode pos": "Street, house number, district, city, postcode", "Pesan via WhatsApp": "Order via WhatsApp", "Sebelumnya": "Previous", "Berikutnya": "Next", "Tampak depan": "Front view", "Tampak belakang": "Back view", "Tanya harga": "Ask for price", "Lihat detail": "View details", "Detail": "Details", "Ukuran": "Size", "Hapus": "Remove", "Kurangi": "Decrease", "Tambah": "Increase", "Keranjang masih kosong.": "Your bag is empty.", "Alamat belum diisi": "Please fill in your address", "Halo distras.store": "Hello distras.store", "Halo distras.store, saya mau tanya": "Hello distras.store, I have a question about", "Halo distras.store, saya mau pesan:": "Hello distras.store, I would like to order:", "Ganti tema": "Toggle theme", "Ganti bahasa": "Switch language"};
let bahasa = "id";
try { if (localStorage.getItem("bahasa") === "en") bahasa = "en"; } catch (e) {}
const tr = s => bahasa === "en" && EN[s] || s;
const nama = p => bahasa === "en" ? p[1].replace(/Biru$/, "Blue").replace(/Merah$/, "Red").replace(/Ungu$/, "Purple").replace(/Kuning$/, "Yellow").replace(/Krem$/, "Cream") : p[1];
// kumpulkan teks tetap di halaman sebelum isinya dibuat oleh script
const teks = [];
const jalan = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
for (let n; (n = jalan.nextNode());) { const k = n.nodeValue.trim(); if (EN[k]) teks.push([v => n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), v), k]); }
document.querySelectorAll("[aria-label],[placeholder],[alt]").forEach(el => ["aria-label", "placeholder", "alt"].forEach(a => {
  const k = el.getAttribute(a); if (EN[k]) teks.push([v => el.setAttribute(a, v), k]);
}));

const wa = text => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
const find = id => P.find(p => p[0] === id);
const price = p => p[4] || tr("Tanya harga");
const num = s => Number(String(s || "").replace(/\D/g, ""));
const file = (id, s) => `img/${id}-${s}.webp`;
let cur = 0, timer, pilih, cart = [];
try { cart = (JSON.parse(localStorage.getItem("cart")) || []).filter(c => find(c.id)); } catch (e) {}

// goyangan kaos seperti digantung
const tenang = matchMedia("(prefers-reduced-motion:reduce)").matches;
function goyang(el, sudut = 7) {
  if (tenang) return;
  el.animate([0, 1, -.7, .45, -.25, .1, 0].map(k => ({rotate: k * sudut + "deg"})), {duration: 1500, easing: "ease-in-out"});
}

// banner
const slides = P.map((p, i) => {
  const im = new Image();
  im.src = `img/${p[0]}-f.webp`; im.alt = p[1];
  im.onclick = () => i === cur ? buka(p[0]) : go(i);
  $("stage").append(im);
  return im;
});
function go(i) {
  cur = (i + P.length) % P.length;
  const gap = innerWidth < 700 ? innerWidth * .36 : innerWidth * .14;
  slides.forEach((s, j) => {
    let d = (j - cur + P.length) % P.length;
    if (d > P.length / 2) d -= P.length;
    const a = Math.abs(d);
    s.style.setProperty("--x", d * gap + "px");
    s.style.setProperty("--s", a === 0 ? 1 : a === 1 ? .7 : .5);
    s.style.opacity = a > 2 ? 0 : a === 2 ? .7 : 1;
    s.style.zIndex = 10 - a;
    s.style.pointerEvents = a > 2 ? "none" : "auto";
  });
  $("hero").style.background = `radial-gradient(ellipse at 55% 45%,var(--pusat) 10%,color-mix(in srgb,${P[cur][3]} var(--kuat),#121112) 100%)`;
  $("nama").textContent = nama(P[cur]);
  clearInterval(timer);
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
    timer = setInterval(() => { if (!document.querySelector("dialog[open]")) go(cur + 1); }, 3500);
}
$("prev").onclick = () => go(cur - 1);
$("next").onclick = () => go(cur + 1);
addEventListener("resize", () => go(cur));

// pop up produk
let putaran = 0;
function sisi(s) {
  const belakang = Math.abs(putaran / 180) % 2 === 1;
  if ((s === "b") !== belakang) { putaran += 180; goyang($("goyang")); }
  $("putar").style.transform = `rotateY(${putaran}deg)`;
  document.querySelectorAll(".sisi button").forEach(b => b.classList.toggle("on", b.dataset.s === s));
}
const balik = () => sisi(Math.abs(putaran / 180) % 2 ? "f" : "b");
let x0 = null;
$("goyang").onpointerdown = e => { x0 = e.clientX; $("goyang").setPointerCapture(e.pointerId); };
$("goyang").onpointerup = () => { if (x0 !== null) balik(); x0 = null; };
$("goyang").onpointercancel = () => x0 = null;
function buka(id) {
  pilih = find(id);
  const [cerita, depan, belakang] = (bahasa === "en" ? DEN : D)[id];
  $("dnama").textContent = nama(pilih);
  $("dimg").src = file(id, "f"); $("dimg2").src = file(id, "b");
  putaran = 0; $("putar").style.transform = "";
  $("detail").style.setProperty("--c", pilih[3]);
  $("dharga").textContent = price(pilih);
  $("ddesk").textContent = cerita;
  $("dciri").innerHTML = `<dt>${tr("Depan")}</dt><dd>${depan}</dd><dt>${tr("Belakang")}</dt><dd>${belakang}</dd>`;
  $("dwa").href = wa(tr("Halo distras.store, saya mau tanya") + " " + nama(pilih));
  sisi("f");
  $("detail").showModal();
  document.querySelector(".teks").scrollTop = 0;
  goyang($("goyang"));
}
document.querySelectorAll(".sisi button").forEach(b => b.onclick = () => sisi(b.dataset.s));
[...$("sizes").children].forEach(b => b.onclick = () => {
  $("sizes").querySelector(".on").classList.remove("on"); b.classList.add("on");
});

// keranjang
function simpan() {
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
  $("n").textContent = cart.reduce((t, c) => t + c.qty, 0);
  $("n2").textContent = $("n").textContent;
  $("badge").textContent = $("n").textContent === "0" ? "" : $("n").textContent;
  $("items").innerHTML = cart.length ? cart.map((c, i) => {
    const p = find(c.id);
    return `<li><img src="img/${c.id}-f.webp" alt=""><div><b>${nama(p)}</b><br>${tr("Ukuran")} ${c.size} · ${price(p)}<br>
      <button data-i="${i}" data-q="-1" aria-label="${tr("Kurangi")}">−</button> ${c.qty}
      <button data-i="${i}" data-q="1" aria-label="${tr("Tambah")}">+</button>
      <button data-i="${i}" data-q="0">${tr("Hapus")}</button></div></li>`;
  }).join("") : `<p>${tr("Keranjang masih kosong.")}</p>`;
  // total hanya muncul kalau semua harga sudah diisi
  const lengkap = cart.length && cart.every(c => num(find(c.id)[4]));
  $("total").textContent = lengkap ? "Total: Rp" + cart.reduce((t, c) => t + num(find(c.id)[4]) * c.qty, 0).toLocaleString("id-ID") : "";
  $("order").hidden = !cart.length;
}
$("items").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  const i = +b.dataset.i, q = +b.dataset.q;
  cart[i].qty = q ? cart[i].qty + q : 0;
  if (cart[i].qty < 1) cart.splice(i, 1);
  simpan();
};
$("add").onclick = () => {
  const size = $("sizes").querySelector(".on").textContent;
  const ada = cart.find(c => c.id === pilih[0] && c.size === size);
  if (ada) ada.qty++; else cart.push({id: pilih[0], size, qty: 1});
  simpan(); $("detail").close(); $("cart").showModal();
};
$("bag").onclick = () => $("cart").showModal();
document.querySelectorAll("dialog").forEach(d => {
  d.querySelectorAll(".x, .tutup").forEach(b => b.onclick = () => d.close());
  d.addEventListener("click", e => { // klik area gelap untuk menutup
    const r = d.getBoundingClientRect();
    if (e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) d.close();
  });
});

// data pembeli (disimpan di perangkat pembeli sendiri)
try {
  const x = JSON.parse(localStorage.getItem("pembeli")) || {};
  $("pnama").value = x.nama || ""; $("palamat").value = x.alamat || "";
} catch (e) {}
$("order").oninput = () => {
  $("palamat").setCustomValidity("");
  try { localStorage.setItem("pembeli", JSON.stringify({nama: $("pnama").value, alamat: $("palamat").value})); } catch (e) {}
};
$("order").onsubmit = e => {
  e.preventDefault();
  const pembeli = $("pnama").value.trim(), alamat = $("palamat").value.trim();
  if (!alamat) { $("palamat").setCustomValidity(tr("Alamat belum diisi")); $("palamat").reportValidity(); return; }
  const daftar = cart.map(c => `- ${nama(find(c.id))} (${c.size}) x${c.qty}`).join("\n");
  open(wa(`${tr("Halo distras.store, saya mau pesan:")}\n${daftar}\n\n${tr("Nama")}: ${pembeli}\n${tr("Alamat")}: ${alamat}`), "_blank", "noopener");
};

// kontak
document.querySelector('nav a[href="#kontak"]').onclick = e => { e.preventDefault(); $("info").showModal(); };

// koleksi
function goyangKartu(e) {
  const b = e.target.closest(".card>button:first-child");
  if (!b || b.contains(e.relatedTarget)) return;
  b.querySelectorAll("img").forEach(im => goyang(im, 6));
}
$("grid").addEventListener("pointerover", goyangKartu);
function grid(f) {
  $("grid").innerHTML = P.filter(p => f === "all" || p[2] === f).map(p =>
    `<article class="card"><button data-id="${p[0]}" aria-label="${tr("Detail")} ${nama(p)}">
     <img src="img/${p[0]}-f.webp" alt="${nama(p)}"><img src="img/${p[0]}-b.webp" alt=""></button>
     <h3>${nama(p)}</h3><button class="lihat" data-id="${p[0]}">${price(p)} · ${tr("Lihat detail")}</button></article>`).join("");
}
$("grid").onclick = e => { const b = e.target.closest("[data-id]"); if (b) buka(b.dataset.id); };
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => {
  document.querySelector(".tabs .on").classList.remove("on");
  b.classList.add("on"); grid(b.dataset.f);
});
document.querySelectorAll(".social a").forEach(a => a.href = a.dataset.s === "whatsapp" ? wa(tr("Halo distras.store")) : SOSMED[a.dataset.s]);
grid("all"); go(0); simpan();

// tautan footer
document.querySelectorAll("[data-go]").forEach(a => a.onclick = () => document.querySelector(`.tabs [data-f="${a.dataset.go}"]`).click());
document.querySelectorAll("[data-buka]").forEach(b => b.onclick = () => $(b.dataset.buka).showModal());

// tombol tema dan bahasa
function terapkanBahasa() {
  document.documentElement.lang = bahasa;
  teks.forEach(([isi, k]) => isi(tr(k)));
  $("lang").textContent = bahasa === "id" ? "EN" : "ID";
  document.querySelectorAll(".social a[data-s=whatsapp]").forEach(a => a.href = wa(tr("Halo distras.store")));
  slides.forEach((s, i) => s.alt = nama(P[i]));
  grid(document.querySelector(".tabs .on").dataset.f); simpan();
  $("nama").textContent = nama(P[cur]);
}
$("lang").onclick = () => {
  bahasa = bahasa === "id" ? "en" : "id";
  try { localStorage.setItem("bahasa", bahasa); } catch (e) {}
  terapkanBahasa();
};
const akar = document.documentElement;
const ikon = () => $("tema").textContent = akar.dataset.theme === "dark" ? "☀" : "☾";
$("tema").onclick = () => {
  akar.dataset.theme = akar.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("tema", akar.dataset.theme); } catch (e) {}
  ikon();
};
ikon(); terapkanBahasa();

// menu strip tiga di HP
$("mkontak").onclick = () => $("info").showModal();
$("mbag").onclick = () => $("cart").showModal();
document.addEventListener("click", e => { if (!e.target.closest("#menu summary")) $("menu").open = false; });
