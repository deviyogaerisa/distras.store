// Animasi GSAP. Banner tidak diberi goyangan, hanya muncul dan bergeser halus.
(() => {
  if (!window.gsap || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const $$ = s => gsap.utils.toArray(s);
  const bersih = "transform,opacity,visibility";

  // 1. pembuka halaman
  gsap.timeline({defaults: {ease: "power3.out", duration: .8, clearProps: bersih}})
    .from("header", {y: -30, autoAlpha: 0})
    .from(".title h1, .title p", {y: 40, autoAlpha: 0, stagger: .12}, "-=.5")
    .from(".title .btn", {autoAlpha: 0}, "-=.4")
    .from("#stage", {y: 60, autoAlpha: 0, duration: 1}, "-=.8")
    .from("#prev, #next, #nama", {autoAlpha: 0, duration: .5}, "-=.4");

  // 2. nama kaos di banner berganti halus
  new MutationObserver(() => gsap.fromTo("#nama", {y: 10, autoAlpha: 0}, {y: 0, autoAlpha: 1, duration: .4, overwrite: true}))
    .observe(document.getElementById("nama"), {childList: true});

  // 3. muncul saat digulir
  const muncul = (target, start = "top 90%") => {
    const els = $$(target);
    gsap.set(els, {y: 40, autoAlpha: 0});
    return ScrollTrigger.batch(els, {start, once: true, onEnter: b =>
      gsap.to(b, {y: 0, autoAlpha: 1, duration: .7, ease: "power3.out", stagger: .09, overwrite: true, clearProps: bersih})});
  };
  muncul(".tabs, .info p, section h2, .hint");
  muncul("footer .kolom > div, footer > small", "top bottom");

  let kartu = muncul(".card");
  // koleksi dirender ulang saat filter diganti
  new MutationObserver(() => {
    kartu.forEach(t => t.kill());
    kartu = muncul(".card");
    ScrollTrigger.refresh();
  }).observe(document.getElementById("grid"), {childList: true});

  // 4. pop up
  const masuk = {
    detail: d => gsap.timeline({defaults: {ease: "power3.out", clearProps: bersih}})
      .from(d, {y: 40, scale: .94, autoAlpha: 0, duration: .45})
      .from(d.querySelectorAll(".teks > :not(#sizes)"), {x: 24, autoAlpha: 0, duration: .4, stagger: .06}, "-=.25"),
    cart: d => gsap.timeline({defaults: {ease: "power3.out", clearProps: bersih}})
      .from(d, {xPercent: 100, duration: .4})
      .from(d.querySelectorAll("#items li, #order label"), {x: 30, autoAlpha: 0, duration: .35, stagger: .06}, "-=.15"),
    info: d => gsap.timeline({defaults: {clearProps: bersih}})
      .from(d, {scale: .85, autoAlpha: 0, duration: .4, ease: "back.out(1.6)"})
      .from(d.querySelectorAll(".social a"), {y: 16, autoAlpha: 0, duration: .3, stagger: .07}, "-=.15")
  };
  $$("dialog").forEach(d => new MutationObserver(() => { if (d.open) masuk[d.id](d); })
    .observe(d, {attributes: true, attributeFilter: ["open"]}));

  // 5. angka keranjang berdenyut saat bertambah
  new MutationObserver(() => gsap.fromTo("#bag", {scale: 1.18}, {scale: 1, duration: .5, ease: "elastic.out(1,.5)", clearProps: "transform"}))
    .observe(document.getElementById("n"), {childList: true});

  addEventListener("load", () => ScrollTrigger.refresh());
})();
