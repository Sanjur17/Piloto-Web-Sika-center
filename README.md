<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#f7f6f2">
    <meta name="description" content="Soluciones Grupo LyL para construir, reparar y proteger. Encuentra productos y asesoría experta en Grupo LyL.">
    <title>Grupo LyL | Construimos confianza</title>
    <link rel="icon" type="image/webp" href="Sika_NoClaim_pos_rgb_mobile.webp">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
:root {
    --ink: #1b1b1b;
    --muted: #626262;
    --paper: #fff;
    --white: #fff;
    --red: #e32932;
    --red-dark: #c91e29;
    --yellow: #ffc510;
    --yellow-dark: #987100;
    --line: #e5e5e5;
    --green: #697b58;
    --display: "Manrope", sans-serif;
    --body: "DM Sans", sans-serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 96px; }
body { margin: 0; background: var(--paper); color: var(--ink); font-family: var(--body); -webkit-font-smoothing: antialiased; }
body.drawer-open { overflow: hidden; }
a { color: inherit; text-decoration: none; }
button, input, select { font: inherit; }
button { color: inherit; }
img { display: block; max-width: 100%; }
.container { width: min(1200px, calc(100% - 64px)); margin-inline: auto; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }

.announcement { min-height: 36px; display: flex; align-items: center; justify-content: center; gap: 9px; padding: 7px 20px; background: var(--yellow); color: var(--ink); font-size: 10px; letter-spacing: .025em; }
.announcement__dot { width: 6px; height: 6px; border-radius: 50%; background: var(--ink); }
.announcement a { margin-left: 8px; color: var(--ink); font-weight: 700; }
.announcement a span { color: var(--ink); margin-left: 4px; }
.site-header { position: sticky; z-index: 20; top: 0; background: rgba(255,197,16,.96); border-bottom: 1px solid rgba(27,27,27,.1); backdrop-filter: blur(16px); }
.header-inner { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 28px; }
.brand { display: inline-flex; align-items: center; gap: 10px; flex-shrink: 0; }
.brand img { width: 55px; height: 55px; object-fit: contain; mix-blend-mode: multiply; }
.brand__text { display: grid; gap: 1px; font-family: var(--display); font-size: 20px; font-weight: 800; letter-spacing: .18em; line-height: 1.4; }
.brand__text strong { color: var(--red); font-size: 9px; letter-spacing: .19em; }
.main-nav { display: flex; align-items: center; gap: 4px; margin-left: auto; padding: 5px; border: 1px solid rgba(27,27,27,.1); border-radius: 999px; background: rgba(255,255,255,.32); }
.main-nav a { position: relative; padding: 11px 15px; border-radius: 999px; color: #565751; font-size: 12px; font-weight: 600; transition: color .2s ease, background .2s ease; }
.main-nav a::after { position: absolute; right: 15px; bottom: 6px; left: 15px; height: 2px; border-radius: 2px; background: var(--red); content: ""; transform: scaleX(0); transform-origin: left; transition: transform .25s ease; }
.main-nav a:hover, .main-nav a.is-active { background: rgba(255,255,255,.64); color: var(--ink); }
.main-nav a:hover::after, .main-nav a.is-active::after { transform: scaleX(1); }
.quote-button { min-height: 42px; display: inline-flex; align-items: center; gap: 9px; padding: 0 14px; border: 1px solid #dcdad3; border-radius: 3px; background: transparent; cursor: pointer; font-size: 11px; font-weight: 700; transition: border-color .2s, background .2s; }
.quote-button:hover { border-color: var(--ink); background: rgba(255,255,255,.65); }
.quote-button__icon { font-size: 18px; font-weight: 400; }
.quote-count { width: 20px; height: 20px; display: inline-grid; place-items: center; border-radius: 50%; background: var(--ink); color: var(--yellow); font-size: 10px; }
.menu-toggle { display: none; }

.hero { position: relative; min-height: min(690px, calc(100svh - 118px)); min-height: clamp(590px, 68vw, 700px); overflow: hidden; background: #333; color: white; }
.hero__image, .hero__shade { position: absolute; inset: 0; }
.hero__image { background-image: url("https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2200&q=85"); background-position: center 48%; background-size: cover; transform: scale(1.015); animation: hero-zoom 12s ease-out both; }
.hero__shade { background: linear-gradient(90deg, rgba(0,0,0,.78) 0%, rgba(0,0,0,.58) 43%, rgba(0,0,0,.1) 100%), linear-gradient(0deg, rgba(0,0,0,.36), transparent 38%); }
.hero__content { position: relative; z-index: 1; min-height: inherit; display: flex; align-items: center; justify-content: space-between; padding-top: 30px; padding-bottom: 55px; }
.hero__copy { width: min(590px, 64%); padding-top: 9px; animation: rise-in .8s .08s both; }
.eyebrow { display: flex; align-items: center; gap: 9px; margin: 0 0 20px; color: #77786f; font-size: 9px; font-weight: 700; letter-spacing: .16em; }
.eyebrow > span { width: 19px; height: 1px; display: inline-block; background: var(--yellow); }
.eyebrow--light { color: rgba(255,255,255,.72); }
.hero h1, .section-heading h2, .solution-copy h2, .about-copy h2, .advice-inner h2, .contact-copy h2 { margin: 0; font-family: var(--display); font-size: clamp(46px, 6.1vw, 78px); font-weight: 600; letter-spacing: -.075em; line-height: .99; }
.hero h1 em, .solution-copy h2 em, .advice-inner h2 em { color: var(--yellow); font-weight: 500; }
.section-heading h2 em, .about-copy h2 em, .contact-copy h2 em { color: var(--ink); font-weight: 500; text-decoration: underline; text-decoration-color: var(--yellow); text-decoration-thickness: .12em; text-underline-offset: .1em; }
.hero__description { max-width: 475px; margin: 25px 0 0; color: rgba(255,255,255,.78); font-size: 14px; line-height: 1.8; }
.hero__actions { display: flex; align-items: center; gap: 25px; margin-top: 31px; }
.button { min-height: 51px; display: inline-flex; align-items: center; justify-content: center; gap: 22px; padding: 0 20px; border: 0; border-radius: 2px; cursor: pointer; font-size: 11px; font-weight: 700; transition: background .2s, color .2s, transform .2s; }
.button:hover { transform: translateY(-2px); }
.button span { font-size: 17px; font-weight: 400; }
.button--primary { background: var(--yellow); color: var(--ink); }
.button--primary:hover { background: #e6b400; }
.button--dark { background: var(--ink); color: white; }
.button--dark:hover { background: #40413e; }
.button--light { background: white; color: var(--ink); }
.button--light:hover { background: #f1efea; }
.text-link { display: inline-flex; align-items: center; gap: 13px; color: var(--ink); font-size: 11px; font-weight: 700; }
.text-link span { color: var(--yellow-dark); font-size: 17px; transition: transform .2s; }
.text-link:hover span { transform: translateX(4px); }
.text-link--light { color: white; }
.hero__proof { display: flex; align-items: center; gap: 13px; margin-top: 40px; }
.proof-avatars { display: flex; padding-left: 4px; }
.proof-avatars span { width: 31px; height: 31px; display: grid; place-items: center; margin-left: -4px; border: 2px solid rgba(255,255,255,.72); border-radius: 50%; background: #b28b6b; color: white; font-size: 8px; font-weight: 700; }
.proof-avatars span:nth-child(2) { background: #879283; }
.proof-avatars span:nth-child(3) { background: #c17a68; }
.hero__proof p { margin: 0; color: rgba(255,255,255,.68); font-size: 9px; line-height: 1.6; }
.hero__proof strong { color: white; font-size: 10px; }
.hero-note { position: absolute; right: 5%; bottom: 22%; width: 181px; min-height: 181px; display: flex; flex-direction: column; justify-content: center; padding: 23px; border: 1px solid rgba(255,255,255,.45); background: rgba(255,255,255,.12); backdrop-filter: blur(13px); color: white; font-family: var(--display); font-size: 14px; line-height: 1.4; }
.hero-note__mark { position: absolute; top: 11px; right: 14px; color: rgba(255,255,255,.76); font-size: 18px; font-weight: 800; }
.hero-note strong { font-size: 18px; }
.hero-note__line { width: 27px; height: 1px; margin: 14px 0 9px; background: var(--yellow); }
.hero-note__small { color: rgba(255,255,255,.74); font-family: var(--body); font-size: 9px; line-height: 1.7; }
.hero-scroll { position: absolute; bottom: 25px; left: max(32px, calc((100% - 1200px)/2)); display: flex; align-items: center; gap: 9px; color: rgba(255,255,255,.64); font-size: 8px; letter-spacing: .1em; text-transform: uppercase; }
.hero-scroll span { width: 24px; height: 1px; background: var(--yellow); }
.hero-index { position: absolute; right: max(32px, calc((100% - 1200px)/2)); bottom: 25px; display: flex; align-items: center; gap: 10px; color: rgba(255,255,255,.58); font-size: 9px; }
.hero-index strong { color: white; font-size: 12px; }
.hero-index span { width: 40px; height: 1px; background: rgba(255,255,255,.48); }
@keyframes hero-zoom { from { transform: scale(1.08); } to { transform: scale(1.015); } }
@keyframes rise-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }

.trust-strip { border-bottom: 1px solid var(--line); background: #fff; }
.trust-strip__inner { min-height: 120px; display: grid; grid-template-columns: 1.15fr 1fr 1fr 1fr; align-items: center; gap: 35px; }
.trust-intro { margin: 0; color: #777972; font-size: 12px; line-height: 1.65; }
.trust-intro strong { color: var(--ink); font-family: var(--display); font-size: 14px; }
.trust-item { display: flex; align-items: center; gap: 13px; }
.trust-icon { width: 37px; height: 37px; display: grid; place-items: center; border: 1px solid var(--yellow); border-radius: 50%; background: var(--yellow); color: var(--ink); font-size: 17px; }
.trust-item div { display: grid; gap: 4px; }
.trust-item strong { font-size: 11px; }
.trust-item small { color: var(--muted); font-size: 9px; }

.section { padding: 110px 0; }
.products-section { padding-bottom: 90px; }
.section-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 35px; margin-bottom: 42px; }
.section-heading .eyebrow { margin-bottom: 18px; }
.section-heading h2, .about-copy h2, .contact-copy h2 { font-size: clamp(38px, 4.3vw, 55px); line-height: 1.05; }
.section-heading__aside { max-width: 315px; margin: 0 0 4px; color: var(--muted); font-size: 12px; line-height: 1.8; }
.catalog-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 1px solid var(--line); }
.filter-list { display: flex; flex-wrap: wrap; gap: 5px; }
.filter-chip { min-height: 34px; padding: 0 13px; border: 1px solid transparent; border-radius: 2px; background: transparent; color: #6f706a; cursor: pointer; font-size: 10px; transition: all .2s; }
.filter-chip:hover { border-color: #dedbd4; color: var(--ink); }
.filter-chip.is-active { border-color: var(--yellow); background: var(--yellow); color: var(--ink); }
.filter-chip span { margin-left: 4px; color: #c6c7c1; font-size: 8px; }
.search-box { width: 218px; min-height: 36px; display: flex; align-items: center; gap: 8px; padding: 0 10px; border: 1px solid #e1dfd8; background: rgba(255,255,255,.56); color: #777972; }
.search-box > span { font-size: 19px; line-height: 1; }
.search-box input { width: 100%; border: 0; outline: 0; background: transparent; color: var(--ink); font-size: 10px; }
.search-box input::placeholder { color: #9c9b95; }
.results-message { min-height: 0; margin: 0; color: var(--muted); font-size: 10px; }
.product-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 34px 20px; }
.product-card { min-width: 0; animation: rise-in .4s both; }
.product-card[hidden] { display: none; }
.product-card__visual { position: relative; height: 245px; display: grid; place-items: center; overflow: hidden; isolation: isolate; background: #e8e5dc; }
.product-card__visual::before, .product-card__visual::after { position: absolute; z-index: -1; border-radius: 50%; content: ""; }
.product-card__visual::before { width: 210px; height: 210px; right: -40px; bottom: -106px; background: rgba(255,255,255,.32); }
.product-card__visual::after { width: 140px; height: 140px; top: -76px; left: -40px; border: 1px solid rgba(255,255,255,.46); }
.product-card__visual--water { background: linear-gradient(145deg, #dce5e0, #9fb3ab); }
.product-card__visual--tile { background: linear-gradient(145deg, #dedbd4, #c0b9ab); }
.product-card__visual--seal { background: linear-gradient(145deg, #e9d8c6, #c4a98f); }
.product-card__visual--repair { background: linear-gradient(145deg, #d8d8d1, #a9aaa2); }
.product-card__visual--roof { background: linear-gradient(145deg, #e7d0c4, #c58f80); }
.product-card__visual--foam { background: linear-gradient(145deg, #d4dfd9, #9fb4a6); }
.product-label { position: absolute; top: 15px; left: 15px; padding: 7px 9px; background: rgba(255,255,255,.78); color: #4a4b46; font-size: 8px; font-weight: 700; letter-spacing: .11em; }
.product-number { position: absolute; right: 14px; bottom: 14px; color: rgba(32,33,31,.56); font-size: 8px; letter-spacing: .1em; }
.save-product { position: absolute; z-index: 2; top: 13px; right: 13px; width: 31px; height: 31px; display: grid; place-items: center; border: 1px solid rgba(32,33,31,.2); border-radius: 50%; background: rgba(255,255,255,.76); cursor: pointer; font-size: 18px; font-weight: 300; transition: all .2s; }
.save-product:hover, .save-product.is-added { border-color: var(--yellow); background: var(--yellow); color: var(--ink); transform: rotate(90deg); }
.product-art { position: relative; z-index: 1; display: grid; place-items: center; width: 90px; height: 129px; border: 1px solid rgba(0,0,0,.1); background: linear-gradient(105deg, #fff 0%, #e9e9e4 15%, #fff 42%, #d7d8d2 100%); box-shadow: 13px 15px 20px rgba(34,37,32,.2), inset -6px 0 8px rgba(0,0,0,.08); color: #30332e; text-align: center; transform: perspective(350px) rotateY(-7deg); transition: transform .35s ease; }
.product-card:hover .product-art { transform: perspective(350px) rotateY(0) translateY(-6px); }
.product-art::after { position: absolute; top: 0; left: -8px; width: 8px; height: 100%; background: linear-gradient(90deg, #d0d1cb, #f8f8f4); content: ""; transform: skewY(-8deg); transform-origin: right; }
.product-art span { display: grid; gap: 3px; color: var(--red); font-family: var(--display); font-size: 14px; font-weight: 800; letter-spacing: -.07em; line-height: .95; }
.product-art b { color: #383b36; font-size: 19px; }
.product-art small { padding-top: 5px; color: #77796f; font-family: var(--body); font-size: 6px; font-weight: 700; letter-spacing: .12em; }
.product-art--bucket { width: 120px; height: 122px; border: 0; border-radius: 9px 9px 20px 20px; background: linear-gradient(100deg, #d5d7d0 0%, #fff 18%, #f9f9f5 61%, #d0d2cb 100%); clip-path: polygon(8% 8%, 92% 8%, 100% 100%, 0 100%); }
.product-art--bucket::before { position: absolute; top: -6px; left: 8px; width: 104px; height: 13px; border: 2px solid #777a72; border-radius: 50%; content: ""; }
.product-art--bucket span { margin-top: 8px; }
.product-art--fill span, .product-art--fill b { color: #377c9c; }
.product-art--bag { width: 104px; height: 138px; background: linear-gradient(100deg, #d7d7d1 0%, #fff 17%, #f7f7f2 65%, #d2d2cc 100%); clip-path: polygon(8% 0, 92% 0, 100% 100%, 0 100%); }
.product-art--repair { background: linear-gradient(100deg, #d6d7d2 0%, #f9f9f5 20%, #ecece7 70%, #c3c4bd 100%); }
.product-art--repair span, .product-art--repair b { color: #648253; }
.product-art--tube { width: 66px; height: 143px; border-radius: 8px 8px 15px 15px; background: linear-gradient(90deg, #e5dfd6, #fff 25%, #f7f4ed 70%, #cfc8bc); transform: perspective(350px) rotateY(-7deg) rotate(7deg); }
.product-art--tube::before { position: absolute; bottom: -13px; width: 22px; height: 15px; background: #dddcd6; content: ""; clip-path: polygon(0 0,100% 0,70% 100%,30% 100%); }
.product-art--tube span { font-size: 12px; }
.product-art--tube b { font-size: 17px; }
.product-art--can { width: 78px; height: 143px; border-radius: 8px 8px 12px 12px; background: linear-gradient(90deg, #c7c7c1, #fff 20%, #f7f7f3 66%, #b8bab2); }
.product-art--can::before { position: absolute; top: -7px; left: 0; width: 100%; height: 12px; border: 2px solid #777a72; border-radius: 50%; content: ""; }
.product-art--can span, .product-art--can b { color: #668258; }
.product-card__body { padding: 17px 2px 0; }
.product-category { margin: 0 0 9px; color: #8b8b83; font-size: 8px; font-weight: 700; letter-spacing: .14em; }
.product-card h3 { margin: 0; font-family: var(--display); font-size: 17px; font-weight: 700; letter-spacing: -.04em; }
.product-card__body > p:not(.product-category) { min-height: 37px; margin: 8px 0 13px; color: var(--muted); font-size: 10px; line-height: 1.7; }
.product-link { display: inline-flex; align-items: center; gap: 13px; padding: 0; border: 0; background: transparent; cursor: pointer; font-size: 10px; font-weight: 700; }
.product-link span { color: var(--yellow-dark); font-size: 16px; transition: transform .2s; }
.product-link:hover span { transform: translate(3px,-2px); }
.catalog-footer { display: flex; align-items: center; justify-content: center; gap: 18px; margin-top: 47px; padding-top: 25px; border-top: 1px solid var(--line); color: var(--muted); font-size: 10px; }
.empty-state { padding: 65px 20px; text-align: center; }
.empty-state > span { color: var(--yellow-dark); font-size: 35px; }
.empty-state h3 { margin: 10px 0 5px; font-family: var(--display); font-size: 20px; }
.empty-state p { margin: 0 0 20px; color: var(--muted); font-size: 12px; }

.solution-section { padding: 93px 0 100px; overflow: hidden; background: #1b1b1b; color: white; }
.solution-layout { display: grid; grid-template-columns: .85fr 1.15fr; align-items: center; gap: 65px; }
.solution-copy h2 { font-size: clamp(39px, 4.4vw, 56px); }
.solution-copy > p:not(.eyebrow) { max-width: 390px; margin: 22px 0 25px; color: rgba(255,255,255,.64); font-size: 12px; line-height: 1.9; }
.solution-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 11px; }
.solution-card { position: relative; min-height: 210px; display: flex; flex-direction: column; justify-content: space-between; padding: 18px; overflow: hidden; background-position: center; background-size: cover; isolation: isolate; transition: transform .3s ease; }
.solution-card:hover { transform: translateY(-4px); }
.solution-card::before { position: absolute; z-index: -1; inset: 0; background: linear-gradient(180deg,rgba(0,0,0,.13),rgba(0,0,0,.68)); content: ""; transition: background .3s; }
.solution-card:hover::before { background: linear-gradient(180deg,rgba(0,0,0,.06),rgba(0,0,0,.76)); }
.solution-card--one { grid-row: span 2; min-height: 431px; background-image: url("https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80"); }
.solution-card--two { background-image: url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"); }
.solution-card--three { background-image: url("https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80"); }
.solution-card__number { color: rgba(255,255,255,.78); font-size: 8px; font-weight: 700; letter-spacing: .12em; }
.solution-card__arrow { position: absolute; top: 15px; right: 17px; font-size: 17px; }
.solution-card small { color: rgba(255,255,255,.75); font-size: 7px; font-weight: 700; letter-spacing: .1em; }
.solution-card h3 { margin: 7px 0 0; font-family: var(--display); font-size: 21px; font-weight: 600; letter-spacing: -.05em; line-height: 1.15; }
.solution-pagination { display: flex; align-items: center; gap: 10px; margin-top: 48px; color: rgba(255,255,255,.42); font-size: 9px; }
.solution-pagination .is-current { color: white; }
.solution-pagination i { width: 36px; height: 1px; background: var(--yellow); }

.about-section { padding-block: 117px; }
.about-layout { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: clamp(50px, 9vw, 120px); }
.about-visual { position: relative; min-height: 490px; padding: 0 31px 28px 0; }
.about-photo { width: 100%; height: 456px; background: linear-gradient(0deg,rgba(34,35,31,.1),rgba(34,35,31,.02)), url("https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85") center/cover; }
.about-stamp { position: absolute; right: 0; bottom: 0; width: 195px; min-height: 186px; display: flex; flex-direction: column; justify-content: center; padding: 24px; background: var(--yellow); color: var(--ink); }
.about-stamp > span { margin-bottom: 10px; font-size: 9px; font-weight: 800; letter-spacing: .17em; }
.about-stamp strong { font-family: var(--display); font-size: 20px; font-weight: 600; letter-spacing: -.04em; line-height: 1.2; }
.about-stamp i { position: absolute; right: 17px; bottom: 12px; font-size: 22px; font-style: normal; opacity: .8; }
.about-caption { position: absolute; bottom: 8px; left: 0; color: #787970; font-size: 7px; font-weight: 700; letter-spacing: .12em; }
.about-caption b { padding: 0 7px; color: var(--yellow-dark); }
.about-copy h2 { max-width: 490px; font-size: clamp(37px, 4vw, 50px); }
.about-copy > p:not(.eyebrow) { max-width: 470px; margin: 18px 0 27px; color: var(--muted); font-size: 11px; line-height: 1.9; }
.about-points { margin-bottom: 22px; border-top: 1px solid var(--line); }
.about-points > div { display: flex; align-items: center; gap: 15px; padding: 12px 0; border-bottom: 1px solid var(--line); }
.about-points > div > span { color: var(--yellow-dark); font-size: 9px; font-weight: 700; }
.about-points p { display: grid; gap: 4px; margin: 0; }
.about-points strong { font-size: 10px; }
.about-points small { color: var(--muted); font-size: 9px; }

.advice-section { padding: 61px 0; background: var(--yellow); color: var(--ink); }
.advice-section .eyebrow--light { color: rgba(27,27,27,.72); }
.advice-section .button--primary { background: var(--ink); color: white; }
.advice-section .button--primary:hover { background: #3c3c3c; }
.advice-inner { display: flex; align-items: center; justify-content: space-between; gap: 30px; }
.advice-icon { width: 59px; height: 59px; display: grid; place-items: center; flex-shrink: 0; border: 1px solid rgba(27,27,27,.35); border-radius: 50%; font-size: 26px; }
.advice-inner > div:nth-child(2) { margin-right: auto; }
.advice-inner .eyebrow { margin-bottom: 11px; }
.advice-inner h2 { font-size: clamp(25px, 3.2vw, 39px); line-height: 1.12; }
.advice-inner h2 em { color: var(--ink); }
.advice-inner .button { flex-shrink: 0; }

.contact-section { padding-block: 105px 112px; }
.contact-layout { display: grid; grid-template-columns: .8fr 1.2fr; gap: clamp(55px, 10vw, 130px); }
.contact-copy h2 { font-size: clamp(42px, 5vw, 62px); }
.contact-copy > p:not(.eyebrow) { max-width: 300px; margin: 20px 0 27px; color: var(--muted); font-size: 12px; line-height: 1.8; }
.contact-note { display: flex; align-items: center; gap: 13px; }
.contact-note > span { width: 34px; height: 34px; display: grid; place-items: center; border: 1px solid var(--yellow); background: var(--yellow); border-radius: 50%; color: var(--ink); }
.contact-note p { display: grid; gap: 4px; margin: 0; }
.contact-note strong { font-size: 10px; }
.contact-note small { color: var(--muted); font-size: 9px; }
.contact-form { display: grid; gap: 17px; padding-top: 7px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.contact-form label { display: grid; gap: 8px; font-size: 10px; font-weight: 700; }
.contact-form label > span { display: inline; color: #96968f; font-size: 9px; font-weight: 400; }
.contact-form input, .contact-form select, .contact-form textarea { width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid #e2e0d9; border-radius: 0; outline: none; background: rgba(255,255,255,.58); color: var(--ink); font-size: 10px; transition: border-color .2s, box-shadow .2s; }
.contact-form textarea { min-height: 83px; padding-block: 11px; resize: vertical; line-height: 1.6; }
.contact-form input:focus, .contact-form select:focus, .contact-form textarea:focus { border-color: var(--yellow-dark); box-shadow: 0 0 0 3px rgba(255,197,16,.2); }
.contact-form input::placeholder, .contact-form textarea::placeholder { color: #a4a39c; }
.form-submit { width: fit-content; min-width: 186px; margin-top: 2px; }
.form-privacy, .form-feedback { margin: -7px 0 0; color: #8b8b83; font-size: 8px; line-height: 1.6; }
.form-feedback { color: #3e7048; font-size: 10px; }

.site-footer { padding: 53px 0 0; background: #1b1b1b; color: white; }
.footer-main { display: grid; grid-template-columns: 1.5fr 1fr 1fr .65fr; gap: 35px; padding-bottom: 45px; }
.brand--footer img { width: 51px; height: 51px; }
.brand--footer .brand__text { color: white; }
.footer-brand > p { margin: 17px 0 0; color: rgba(255,255,255,.55); font-size: 10px; line-height: 1.8; }
.footer-column, .footer-social { display: grid; align-content: start; gap: 13px; }
.footer-column strong, .footer-social > strong { margin-bottom: 5px; color: rgba(255,255,255,.43); font-size: 8px; letter-spacing: .13em; }
.footer-column a { width: fit-content; color: rgba(255,255,255,.83); font-size: 10px; transition: color .2s; }
.footer-column a:hover { color: var(--yellow); }
.footer-social a { display: flex; justify-content: space-between; width: 85px; color: white; font-family: var(--display); font-size: 15px; font-weight: 700; }
.footer-social a span { color: var(--yellow); font-size: 12px; }
.footer-bottom { min-height: 51px; display: flex; align-items: center; justify-content: space-between; gap: 20px; border-top: 1px solid rgba(255,255,255,.13); color: rgba(255,255,255,.44); font-size: 8px; }
.footer-bottom b { margin-left: 5px; color: var(--yellow); font-size: 12px; }

.quote-backdrop { position: fixed; z-index: 39; inset: 0; visibility: hidden; background: rgba(17,18,17,.42); opacity: 0; transition: opacity .25s, visibility .25s; }
.quote-drawer { position: fixed; z-index: 40; top: 0; right: 0; bottom: 0; width: min(420px, 100%); display: flex; flex-direction: column; padding: 35px; background: var(--paper); box-shadow: -15px 0 45px rgba(0,0,0,.12); transform: translateX(105%); transition: transform .32s cubic-bezier(.2,.8,.2,1); }
.quote-drawer.is-open { transform: translateX(0); }
.quote-backdrop.is-open { visibility: visible; opacity: 1; }
.quote-drawer__header { display: flex; align-items: flex-start; justify-content: space-between; }
.quote-drawer__header .eyebrow { margin-bottom: 9px; }
.quote-drawer h2 { display: flex; align-items: center; gap: 10px; margin: 0; font-family: var(--display); font-size: 25px; letter-spacing: -.05em; }
.quote-drawer h2 .quote-count { font-family: var(--body); font-size: 10px; }
.drawer-close { width: 36px; height: 36px; display: grid; place-items: center; border: 1px solid #e0ddd6; border-radius: 50%; background: transparent; cursor: pointer; font-size: 24px; font-weight: 300; transition: background .2s; }
.drawer-close:hover { background: white; }
.drawer-intro { margin: 15px 0 22px; color: var(--muted); font-size: 11px; line-height: 1.7; }
.quote-items { display: grid; gap: 10px; margin: 0; padding: 0; overflow-y: auto; list-style: none; }
.quote-item { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 13px; border: 1px solid var(--line); background: white; }
.quote-item strong { font-family: var(--display); font-size: 12px; }
.quote-item button { padding: 6px; border: 0; background: transparent; color: #888; cursor: pointer; font-size: 10px; }
.quote-item button:hover { color: var(--yellow-dark); }
.quote-empty { margin: auto 0; color: #92928b; font-size: 12px; line-height: 1.8; text-align: center; }
.quote-drawer__footer { display: grid; gap: 11px; margin-top: auto; }
.quote-drawer__footer .button { width: 100%; }
.quote-drawer__footer .button:disabled { background: #c8c7c0; cursor: not-allowed; transform: none; }
.quote-drawer__footer small { color: var(--muted); font-size: 9px; text-align: center; }
.toast { position: fixed; z-index: 60; right: 24px; bottom: 24px; max-width: min(360px, calc(100% - 48px)); padding: 13px 17px; background: var(--ink); color: white; font-size: 11px; opacity: 0; pointer-events: none; transform: translateY(9px); transition: all .22s; }
.toast.is-visible { opacity: 1; transform: translateY(0); }
.product-dialog { width: min(460px, calc(100% - 32px)); padding: 40px; border: 0; background: var(--paper); color: var(--ink); box-shadow: 0 24px 80px rgba(0,0,0,.25); }
.product-dialog::backdrop { background: rgba(17,18,17,.55); backdrop-filter: blur(3px); }
.product-dialog__close { position: absolute; top: 17px; right: 17px; }
.product-dialog .eyebrow { margin-bottom: 15px; }
.product-dialog h2 { margin: 0 0 12px; font-family: var(--display); font-size: 27px; letter-spacing: -.05em; }
.product-dialog > p:not(.eyebrow) { color: var(--muted); font-size: 12px; line-height: 1.8; }
.product-dialog .dialog-note { margin: 20px 0 23px; padding-top: 15px; border-top: 1px solid var(--line); font-size: 10px !important; }

@media (max-width: 900px) {
    .container { width: min(100% - 44px, 720px); }
    .header-inner { min-height: 72px; gap: 14px; }
    .menu-toggle { width: 38px; height: 38px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; margin-left: auto; border: 0; background: transparent; cursor: pointer; }
    .menu-toggle span { width: 20px; height: 1px; background: var(--ink); transition: transform .2s; }
    .menu-toggle[aria-expanded="true"] span:first-child { transform: translateY(3.5px) rotate(45deg); }
    .menu-toggle[aria-expanded="true"] span:last-child { transform: translateY(-3.5px) rotate(-45deg); }
    .main-nav { position: absolute; top: calc(100% + 8px); right: 22px; left: 22px; display: grid; gap: 3px; margin: 0; padding: 0 10px; overflow: hidden; border: 0; border-radius: 14px; background: var(--paper); box-shadow: 0 14px 35px rgba(27,27,27,.16); visibility: hidden; opacity: 0; transform: translateY(-6px); transition: .2s; }
    .main-nav.is-open { padding-block: 9px; visibility: visible; opacity: 1; transform: translateY(0); }
    .main-nav a { padding: 13px 12px; border-radius: 8px; font-size: 12px; }
    .main-nav a::after { display: none; }
    .brand img { width: 48px; height: 48px; }
    .hero-note { right: 4%; width: 150px; min-height: 155px; padding: 18px; }
    .hero__copy { width: 68%; }
    .trust-strip__inner { grid-template-columns: 1fr 1fr; gap: 25px; padding-block: 25px; }
    .trust-intro { grid-row: span 1; }
    .section { padding-block: 85px; }
    .product-card__visual { height: 215px; }
    .solution-layout { grid-template-columns: .8fr 1.2fr; gap: 30px; }
    .solution-card { min-height: 180px; }
    .solution-card--one { min-height: 371px; }
    .about-layout { gap: 45px; }
    .about-visual { min-height: 430px; }
    .about-photo { height: 400px; }
    .about-stamp { width: 160px; min-height: 155px; padding: 20px; }
    .about-stamp strong { font-size: 17px; }
    .contact-layout { gap: 50px; }
}

@media (max-width: 1100px) {
    .header-inner > .brand:nth-of-type(n+2) { display: none; }
}

@media (max-width: 650px) {
    html { scroll-padding-top: 72px; }
    .container { width: calc(100% - 38px); }
    .announcement { min-height: 32px; gap: 6px; font-size: 8px; }
    .announcement a { margin-left: 3px; }
    .header-inner { min-height: 68px; }
    .brand { gap: 7px; }
    .brand img { width: 43px; height: 43px; }
    .brand__text { font-size: 9px; }
    .brand__text strong { font-size: 8px; }
    .menu-toggle { width: 38px; height: 38px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; margin-left: auto; border: 0; background: transparent; cursor: pointer; }
    .menu-toggle span { width: 20px; height: 1px; background: var(--ink); transition: transform .2s; }
    .menu-toggle[aria-expanded="true"] span:first-child { transform: translateY(3.5px) rotate(45deg); }
    .menu-toggle[aria-expanded="true"] span:last-child { transform: translateY(-3.5px) rotate(-45deg); }
    .main-nav { position: absolute; top: calc(100% + 8px); right: 19px; left: 19px; display: grid; gap: 3px; margin: 0; padding: 0 10px; overflow: hidden; border: 0; border-radius: 14px; background: var(--paper); box-shadow: 0 14px 35px rgba(27,27,27,.16); visibility: hidden; opacity: 0; transform: translateY(-6px); transition: .2s; }
    .main-nav.is-open { padding-block: 9px; visibility: visible; opacity: 1; transform: translateY(0); }
    .main-nav a { padding: 13px 12px; border-radius: 8px; font-size: 12px; }
    .main-nav a::after { display: none; }
    .quote-button__icon { font-size: 15px; }
    .quote-count { width: 17px; height: 17px; font-size: 8px; }
    .hero { min-height: 690px; }
    .hero__image { background-position: 58% center; }
    .hero__shade { background: linear-gradient(90deg, rgba(0,0,0,.76), rgba(0,0,0,.31)), linear-gradient(0deg,rgba(0,0,0,.46),transparent 40%); }
    .hero__content { align-items: flex-start; padding-top: 104px; padding-bottom: 80px; }
    .hero__copy { width: 100%; }
    .hero h1 { font-size: clamp(49px, 13vw, 68px); }
    .hero__description { max-width: 390px; margin-top: 20px; font-size: 12px; }
    .hero__actions { align-items: flex-start; flex-direction: column; gap: 17px; margin-top: 24px; }
    .button { min-height: 47px; }
    .hero__proof { margin-top: 28px; }
    .hero-note { top: 18px; right: 19px; bottom: auto; width: auto; min-height: auto; flex-direction: row; align-items: center; gap: 8px; padding: 9px 13px; border: 1px solid rgba(255,255,255,.35); font-size: 9px; }
    .hero-note__mark { position: static; font-size: 14px; }
    .hero-note strong { font-size: 11px; }
    .hero-note__line, .hero-note__small { display: none; }
    .hero-scroll { left: 19px; bottom: 19px; font-size: 7px; }
    .hero-index { right: 19px; bottom: 19px; }
    .trust-strip__inner { grid-template-columns: 1fr 1fr; gap: 21px 12px; padding-block: 23px; }
    .trust-intro { font-size: 10px; }
    .trust-intro strong { font-size: 12px; }
    .trust-item { gap: 8px; }
    .trust-icon { width: 31px; height: 31px; flex-shrink: 0; font-size: 14px; }
    .trust-item strong { font-size: 9px; }
    .trust-item small { font-size: 8px; }
    .section { padding-block: 69px; }
    .products-section { padding-bottom: 65px; }
    .section-heading { display: block; margin-bottom: 25px; }
    .section-heading h2, .about-copy h2 { font-size: 41px; }
    .section-heading__aside { margin-top: 16px; font-size: 11px; }
    .catalog-toolbar { align-items: stretch; flex-direction: column-reverse; gap: 13px; margin-bottom: 14px; }
    .search-box { width: 100%; }
    .filter-list { flex-wrap: nowrap; gap: 4px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: none; }
    .filter-list::-webkit-scrollbar { display: none; }
    .filter-chip { min-height: 31px; flex-shrink: 0; padding-inline: 10px; font-size: 9px; }
    .product-grid { grid-template-columns: 1fr 1fr; gap: 27px 12px; }
    .product-card__visual { height: clamp(155px, 46vw, 220px); }
    .product-label { top: 9px; left: 8px; padding: 6px; font-size: 6px; }
    .save-product { top: 8px; right: 8px; width: 27px; height: 27px; }
    .product-number { right: 8px; bottom: 8px; font-size: 7px; }
    .product-art { transform: scale(.8) perspective(350px) rotateY(-7deg); }
    .product-card:hover .product-art { transform: scale(.8) perspective(350px) rotateY(0) translateY(-4px); }
    .product-card__body { padding-top: 12px; }
    .product-category { font-size: 7px; }
    .product-card h3 { font-size: 14px; }
    .product-card__body > p:not(.product-category) { min-height: 50px; margin: 6px 0 9px; font-size: 9px; line-height: 1.55; }
    .product-link { gap: 8px; font-size: 9px; }
    .catalog-footer { flex-direction: column; gap: 9px; margin-top: 30px; text-align: center; }
    .solution-section { padding-block: 67px; }
    .solution-layout { grid-template-columns: 1fr; gap: 31px; }
    .solution-copy h2 { font-size: 42px; }
    .solution-copy > p:not(.eyebrow) { margin-block: 17px 20px; font-size: 11px; }
    .solution-pagination { display: none; }
    .solution-cards { gap: 8px; }
    .solution-card { min-height: 166px; padding: 12px; }
    .solution-card--one { min-height: 340px; }
    .solution-card h3 { font-size: 17px; }
    .solution-card small { font-size: 6px; }
    .solution-card__number { font-size: 7px; }
    .about-section { padding-block: 73px; }
    .about-layout { grid-template-columns: 1fr; gap: 35px; }
    .about-visual { min-height: 360px; padding: 0 24px 25px 0; }
    .about-photo { height: 335px; }
    .about-stamp { width: 143px; min-height: 137px; padding: 17px; }
    .about-stamp strong { font-size: 16px; }
    .about-stamp > span { font-size: 8px; }
    .about-caption { bottom: 6px; font-size: 6px; }
    .about-copy h2 { font-size: 39px; }
    .about-copy > p:not(.eyebrow) { font-size: 10px; }
    .advice-section { padding-block: 37px; }
    .advice-inner { display: grid; grid-template-columns: 43px 1fr; gap: 17px 13px; }
    .advice-icon { width: 41px; height: 41px; font-size: 19px; }
    .advice-inner .eyebrow { margin-bottom: 8px; font-size: 7px; }
    .advice-inner h2 { font-size: 24px; }
    .advice-inner .button { grid-column: 2; justify-self: start; min-height: 42px; padding-inline: 14px; }
    .contact-section { padding-block: 72px; }
    .contact-layout { grid-template-columns: 1fr; gap: 28px; }
    .contact-copy h2 { font-size: 48px; }
    .contact-copy > p:not(.eyebrow) { margin-block: 14px 17px; }
    .contact-note { display: none; }
    .contact-form { gap: 14px; }
    .form-row { grid-template-columns: 1fr; gap: 14px; }
    .contact-form label { font-size: 9px; }
    .contact-form input, .contact-form select { min-height: 43px; }
    .site-footer { padding-top: 40px; }
    .footer-main { grid-template-columns: 1fr 1fr; gap: 31px 20px; padding-bottom: 30px; }
    .footer-brand { grid-column: span 2; }
    .footer-brand > p { margin-top: 10px; }
    .footer-bottom { align-items: flex-start; flex-direction: column; justify-content: center; gap: 6px; padding-block: 13px; font-size: 7px; }
    .quote-drawer { padding: 25px 21px; }
    .product-dialog { padding: 34px 25px 26px; }
    .sucursal { font-size: 14px; }
}

@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}

    </style>
    <script>
const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const resultMessage = document.querySelector("#results-message");
const emptyState = document.querySelector("#empty-state");
const quoteDrawer = document.querySelector("#quote-drawer");
const quoteBackdrop = document.querySelector(".quote-backdrop");
const quoteItems = document.querySelector("#quote-items");
const quoteEmpty = document.querySelector("#quote-empty");
const sendQuoteButton = document.querySelector("#send-quote");
const toast = document.querySelector("#toast");
const productDialog = document.querySelector("#product-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogAddButton = document.querySelector("#dialog-add");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const quoteStorageKey = "sika-center-quote";

const products = [...document.querySelectorAll(".product-card")];
const categoryButtons = [...document.querySelectorAll(".filter-chip")];
const validCategories = new Set(["todos", ...products.map((product) => product.dataset.category)]);
let activeCategory = "todos";
let quote = loadQuote();
let activeDialogProduct = "";
let toastTimeout;

function loadQuote() {
    try {
        const saved = JSON.parse(localStorage.getItem(quoteStorageKey) || "[]");
        return Array.isArray(saved) ? saved.filter((name) => products.some((product) => product.dataset.name.includes(name.toLowerCase()))) : [];
    } catch (error) {
        console.warn("No se pudo recuperar la cotización guardada.", error);
        return [];
    }
}

function saveQuote() {
    try {
        localStorage.setItem(quoteStorageKey, JSON.stringify(quote));
    } catch (error) {
        console.warn("No se pudo guardar la cotización en este navegador.", error);
    }
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function renderQuote() {
    document.querySelectorAll(".quote-count").forEach((count) => {
        count.textContent = String(quote.length);
    });
    quoteItems.replaceChildren();

    quote.forEach((name) => {
        const item = document.createElement("li");
        item.className = "quote-item";
        const productName = document.createElement("strong");
        productName.textContent = name;
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Quitar";
        removeButton.setAttribute("aria-label", `Quitar ${name} de la cotización`);
        removeButton.addEventListener("click", () => {
            quote = quote.filter((product) => product !== name);
            saveQuote();
            renderQuote();
            syncProductButtons();
        });
        item.append(productName, removeButton);
        quoteItems.append(item);
    });

    quoteEmpty.hidden = quote.length > 0;
    quoteItems.hidden = quote.length === 0;
    sendQuoteButton.disabled = quote.length === 0;
}

function syncProductButtons() {
    document.querySelectorAll("[data-add-product]").forEach((button) => {
        const isAdded = quote.includes(button.dataset.addProduct);
        button.classList.toggle("is-added", isAdded);
        button.textContent = isAdded ? "✓" : "＋";
        button.setAttribute(
            "aria-label",
            `${isAdded ? "Quitar" : "Agregar"} ${button.dataset.addProduct} ${isAdded ? "de" : "a"} mi cotización`
        );
    });
}

function updateProducts() {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase("es");
    let visibleCount = 0;

    products.forEach((product) => {
        const matchesCategory = activeCategory === "todos" || product.dataset.category === activeCategory;
        const matchesSearch = !searchTerm || product.dataset.name.toLocaleLowerCase("es").includes(searchTerm);
        const isVisible = matchesCategory && matchesSearch;
        product.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
    });

    emptyState.hidden = visibleCount > 0;
    resultMessage.textContent = searchTerm ? `${visibleCount} ${visibleCount === 1 ? "producto encontrado" : "productos encontrados"}` : "";
}

function openQuote() {
    quoteDrawer.classList.add("is-open");
    quoteBackdrop.classList.add("is-open");
    quoteDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    quoteDrawer.querySelector(".drawer-close").focus();
}

function closeQuote() {
    quoteDrawer.classList.remove("is-open");
    quoteBackdrop.classList.remove("is-open");
    quoteDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
}

function addProduct(name) {
    if (!name || quote.includes(name)) {
        showToast("Ese producto ya está en tu cotización.");
        return;
    }
    quote.push(name);
    saveQuote();
    renderQuote();
    syncProductButtons();
    showToast(`${name} se agregó a tu cotización.`);
}

categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.filter;
        categoryButtons.forEach((categoryButton) => {
            const isActive = categoryButton === button;
            categoryButton.classList.toggle("is-active", isActive);
            categoryButton.setAttribute("aria-pressed", String(isActive));
        });
        updateProducts();
    });
});

searchInput.addEventListener("input", updateProducts);
document.querySelector("[data-reset-search]").addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "todos";
    categoryButtons.forEach((button) => {
        const isActive = button.dataset.filter === "todos";
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    updateProducts();
});

document.querySelectorAll("[data-add-product]").forEach((button) => {
    button.addEventListener("click", () => {
        const name = button.dataset.addProduct;
        if (quote.includes(name)) {
            quote = quote.filter((product) => product !== name);
            saveQuote();
            renderQuote();
            syncProductButtons();
            showToast(`${name} se quitó de tu cotización.`);
            return;
        }
        addProduct(name);
    });
});

document.querySelectorAll("[data-product-info]").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".product-card");
        activeDialogProduct = card.querySelector("[data-add-product]").dataset.addProduct;
        dialogTitle.textContent = button.dataset.productInfo;
        dialogDescription.textContent = card.querySelector(".product-card__body > p:not(.product-category)").textContent;
        dialogAddButton.textContent = quote.includes(activeDialogProduct) ? "Quitar de mi cotización −" : "Agregar a mi cotización ＋";
        productDialog.showModal();
    });
});

dialogAddButton.addEventListener("click", () => {
    if (quote.includes(activeDialogProduct)) {
        quote = quote.filter((name) => name !== activeDialogProduct);
        saveQuote();
        renderQuote();
        syncProductButtons();
        showToast(`${activeDialogProduct} se quitó de tu cotización.`);
    } else {
        addProduct(activeDialogProduct);
    }
    productDialog.close();
});

document.querySelectorAll("[data-open-quote]").forEach((button) => button.addEventListener("click", openQuote));
document.querySelectorAll("[data-close-quote]").forEach((button) => button.addEventListener("click", closeQuote));

sendQuoteButton.addEventListener("click", () => {
    closeQuote();
    window.location.href = `contactos.html?productos=${encodeURIComponent(quote.join(", "))}`;
});

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a, [data-open-quote]").forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
        mainNav.classList.remove("is-open");
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeQuote();
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
renderQuote();
syncProductButtons();

if (new URLSearchParams(window.location.search).has("cotizacion")) openQuote();
    </script>
</head>
<body>
    <div class="announcement">
        <span class="announcement__dot"></span>
        <span>Tu próximo proyecto comienza con buenos materiales.</span>
        <a href="#asesoria">Conoce nuestras soluciones <span aria-hidden="true">→</span></a>
    </div>

    <header class="site-header" id="inicio">
        <div class="header-inner container">
            <a class="brand" href="#inicio" aria-label="Sika Center Panamá, inicio">
                <img src="Sika_NoClaim_pos_rgb_mobile.webp" alt="Sika" width="72" height="72">
                <span class="brand__text">Grupo LyL</span>
            </a>
             <a class="brand" href="sika-center-panama.html" aria-label="Sika Center Panamá, inicio">
                <span class="sucursal">Sika Center Panamá </span>
            </a>
            <a class="brand" href="sika-center-coronado.html" aria-label="Sika Center Panamá, inicio">
                <span class="sucursal">Sika Center Coronado </span>
            </a>
            <a class="brand" href="sika-center-david.html" aria-label="Sika Center Panamá, inicio">
                <span class="sucursal">Sika Center David </span>
            </a>
            <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="main-nav">
                <span></span><span></span>
            </button>
            <nav class="main-nav" id="main-nav" aria-label="Navegación principal">
                <a class="is-active" href="#productos">Productos</a>
                <a href="nosotros.html">Nosotros</a>
                <a href="contactos.html">Contactos</a>
            </nav>
        </div>
    </header>

    <main>
        <section class="hero">
            <div class="hero__image" role="img" aria-label="Equipo trabajando en una obra de construcción"></div>
            <div class="hero__shade"></div>
            <div class="container hero__content">
                <div class="hero__copy">
                    <p class="eyebrow eyebrow--light"><span></span> Sika Center Panamá - Coronado - David</p>
                    <h1>Hagamos que<br>tu proyecto <em>perdure.</em></h1>
                    <p class="hero__description">Materiales de confianza, asesoría cercana y soluciones para construir mejor. Estamos contigo desde los cimientos hasta el último detalle.</p>
                    <div class="hero__actions">
                        <a class="button button--primary" href="#productos">Explorar productos <span aria-hidden="true">↗</span></a>
                        <a class="text-link text-link--light" href="#asesoria">Hablemos de tu proyecto <span aria-hidden="true">→</span></a>
                    </div>
                    <div class="hero__proof">
                        <div class="proof-avatars" aria-hidden="true"><span>JC</span><span>AM</span><span>LR</span></div>
                        <p><strong>Asesoría que sí construye.</strong><br>Personas reales, soluciones expertas.</p>
                    </div>
                </div>
                <div class="hero-note">
                    <span class="hero-note__mark">S</span>
                    <span>Construimos<br><strong>confianza.</strong></span>
                    <span class="hero-note__line"></span>
                    <span class="hero-note__small">En cada proyecto,<br>en cada detalle.</span>
                </div>
            </div>
            <a class="hero-scroll" href="#productos"><span></span> Desliza para descubrir</a>
            <div class="hero-index"><strong>01</strong><span></span> 03</div>
        </section>

        <section class="trust-strip" aria-label="Beneficios">
            <div class="container trust-strip__inner">
                <p class="trust-intro">Todo para construir<br><strong>con tranquilidad.</strong></p>
                <div class="trust-item"><span class="trust-icon">✳</span><div><strong>Calidad comprobada</strong><small>Soluciones que responden</small></div></div>
                <div class="trust-item"><span class="trust-icon">⌖</span><div><strong>Asesoría experta</strong><small>Te ayudamos a elegir</small></div></div>
                <div class="trust-item"><span class="trust-icon">↗</span><div><strong>Para cada proyecto</strong><small>De la casa a la obra</small></div></div>
            </div>
        </section>

        <section class="section products-section" id="productos">
            <div class="container">
                <div class="section-heading">
                    <div>
                        <p class="eyebrow"><span></span> ENCUENTRA LO QUE NECESITAS</p>
                        <h2>Buenas ideas.<br><em>Grandes materiales.</em></h2>
                    </div>
                    <p class="section-heading__aside">Cada proyecto tiene su propio reto. Encuentra el producto adecuado y nosotros te ayudamos con lo demás.</p>
                </div>
                <div class="catalog-toolbar">
                    <div class="filter-list" role="group" aria-label="Filtrar productos">
                        <button class="filter-chip is-active" type="button" data-filter="todos" aria-pressed="true">Todos <span>06</span></button>
                        <button class="filter-chip" type="button" data-filter="impermeabilizacion" aria-pressed="false">Impermeabilización</button>
                        <button class="filter-chip" type="button" data-filter="adhesivos" aria-pressed="false">Adhesivos</button>
                        <button class="filter-chip" type="button" data-filter="reparacion" aria-pressed="false">Reparación</button>
                        <button class="filter-chip" type="button" data-filter="selladores" aria-pressed="false">Selladores</button>
                    </div>
                    <label class="search-box">
                        <span class="sr-only">Buscar productos</span>
                        <span aria-hidden="true">⌕</span>
                        <input type="search" id="product-search" placeholder="¿Qué estás buscando?" autocomplete="off">
                    </label>
                </div>
                <p class="results-message" id="results-message" aria-live="polite"></p>
                <div class="product-grid" id="product-grid">
                    <article class="product-card" data-category="impermeabilizacion" data-name="SikaTop Seal 107 impermeabilizante">
                        <div class="product-card__visual product-card__visual--water">
                            <span class="product-label">PROTECCIÓN</span>
                            <span class="product-art product-art--bucket" aria-hidden="true"><span>SIKA<br><b>TOP</b><small>SEAL 107</small></span></span>
                            <button class="save-product" type="button" aria-label="Agregar SikaTop Seal 107 a mi cotización" data-add-product="SikaTop Seal 107">＋</button>
                            <span class="product-number">01 / 06</span>
                        </div>
                        <div class="product-card__body">
                            <p class="product-category">IMPERMEABILIZACIÓN</p>
                            <h3>SikaTop® Seal 107</h3>
                            <p>Protección impermeable para superficies de concreto y mampostería.</p>
                            <button class="product-link" type="button" data-product-info="SikaTop® Seal 107">Ver detalles <span>↗</span></button>
                        </div>
                    </article>
                    <article class="product-card" data-category="adhesivos" data-name="SikaCeram adhesivo cerámica">
                        <div class="product-card__visual product-card__visual--tile">
                            <span class="product-label">ACABADOS</span>
                            <span class="product-art product-art--bag" aria-hidden="true"><span>SIKA<br><b>CERAM</b><small>ADHESIVO</small></span></span>
                            <button class="save-product" type="button" aria-label="Agregar SikaCeram a mi cotización" data-add-product="SikaCeram">＋</button>
                            <span class="product-number">02 / 06</span>
                        </div>
                        <div class="product-card__body">
                            <p class="product-category">ADHESIVOS</p>
                            <h3>SikaCeram®</h3>
                            <p>Adhesivo para instalación de cerámica en tus espacios.</p>
                            <button class="product-link" type="button" data-product-info="SikaCeram®">Ver detalles <span>↗</span></button>
                        </div>
                    </article>
                    <article class="product-card" data-category="selladores" data-name="Sikaflex sellador juntas">
                        <div class="product-card__visual product-card__visual--seal">
                            <span class="product-label">ACABADO PRO</span>
                            <span class="product-art product-art--tube" aria-hidden="true"><span>SIKA<br><b>FLEX</b><small>SEALANT</small></span></span>
                            <button class="save-product" type="button" aria-label="Agregar Sikaflex a mi cotización" data-add-product="Sikaflex">＋</button>
                            <span class="product-number">03 / 06</span>
                        </div>
                        <div class="product-card__body">
                            <p class="product-category">SELLADORES</p>
                            <h3>Sikaflex®</h3>
                            <p>Sellado flexible para juntas y encuentros en distintos proyectos.</p>
                            <button class="product-link" type="button" data-product-info="Sikaflex®">Ver detalles <span>↗</span></button>
                        </div>
                    </article>
                    <article class="product-card" data-category="reparacion" data-name="Sika MonoTop reparación concreto">
                        <div class="product-card__visual product-card__visual--repair">
                            <span class="product-label">REPARACIÓN</span>
                            <span class="product-art product-art--bag product-art--repair" aria-hidden="true"><span>SIKA<br><b>MONOTOP</b><small>REPAIR</small></span></span>
                            <button class="save-product" type="button" aria-label="Agregar Sika MonoTop a mi cotización" data-add-product="Sika MonoTop">＋</button>
                            <span class="product-number">04 / 06</span>
                        </div>
                        <div class="product-card__body">
                            <p class="product-category">REPARACIÓN</p>
                            <h3>Sika® MonoTop</h3>
                            <p>Mortero para reparación y mantenimiento de elementos de concreto.</p>
                            <button class="product-link" type="button" data-product-info="Sika® MonoTop">Ver detalles <span>↗</span></button>
                        </div>
                    </article>
                    <article class="product-card" data-category="impermeabilizacion" data-name="SikaFill impermeabilizante techos">
                        <div class="product-card__visual product-card__visual--roof">
                            <span class="product-label">PARA TU TECHO</span>
                            <span class="product-art product-art--bucket product-art--fill" aria-hidden="true"><span>SIKA<br><b>FILL</b><small>ELÁSTICO</small></span></span>
                            <button class="save-product" type="button" aria-label="Agregar SikaFill a mi cotización" data-add-product="SikaFill">＋</button>
                            <span class="product-number">05 / 06</span>
                        </div>
                        <div class="product-card__body">
                            <p class="product-category">IMPERMEABILIZACIÓN</p>
                            <h3>SikaFill®</h3>
                            <p>Recubrimiento impermeable para proteger techos y cubiertas.</p>
                            <button class="product-link" type="button" data-product-info="SikaFill®">Ver detalles <span>↗</span></button>
                        </div>
                    </article>
                    <article class="product-card" data-category="selladores" data-name="Sika Boom espuma poliuretano">
                        <div class="product-card__visual product-card__visual--foam">
                            <span class="product-label">DETALLES QUE SUMAN</span>
                            <span class="product-art product-art--can" aria-hidden="true"><span>SIKA<br><b>BOOM</b><small>FOAM</small></span></span>
                            <button class="save-product" type="button" aria-label="Agregar Sika Boom a mi cotización" data-add-product="Sika Boom">＋</button>
                            <span class="product-number">06 / 06</span>
                        </div>
                        <div class="product-card__body">
                            <p class="product-category">SELLADORES</p>
                            <h3>Sika Boom®</h3>
                            <p>Espuma de poliuretano para rellenar y aislar espacios.</p>
                            <button class="product-link" type="button" data-product-info="Sika Boom®">Ver detalles <span>↗</span></button>
                        </div>
                    </article>
                </div>
                <div class="empty-state" id="empty-state" hidden>
                    <span>⌕</span><h3>No encontramos ese producto</h3><p>Prueba con otro nombre o elige una categoría diferente.</p>
                    <button class="button button--dark" type="button" data-reset-search>Ver todos los productos</button>
                </div>
                <div class="catalog-footer"><span>¿No sabes cuál elegir?</span><a class="text-link" href="#asesoria">Te ayudamos a encontrarlo <span>→</span></a></div>
            </div>
        </section>

        <section class="solution-section" id="soluciones">
            <div class="container solution-layout">
                <div class="solution-copy">
                    <p class="eyebrow eyebrow--light"><span></span> SOLUCIONES PARA CADA ETAPA</p>
                    <h2>De la primera mezcla<br>al <em>último acabado.</em></h2>
                    <p>Una buena obra se construye paso a paso. Te acompañamos con productos y orientación para que cada etapa avance con confianza.</p>
                    <a class="button button--light" href="#asesoria">Encuentra tu solución <span>↗</span></a>
                    <div class="solution-pagination"><span class="is-current">01</span><i></i><span>03</span></div>
                </div>
                <div class="solution-cards">
                    <a class="solution-card solution-card--one">
                        <span class="solution-card__number">01 — CONSTRUYE</span><span class="solution-card__arrow">↗</span>
                        <div><small>PARA EMPEZAR CON BUEN PIE</small><h3>Construcción<br>y obra gris</h3></div>
                    </a>
                    <a class="solution-card solution-card--two">
                        <span class="solution-card__number">02 — PROTEGE</span><span class="solution-card__arrow">↗</span>
                        <div><small>CUIDA LO QUE YA CONSTRUISTE</small><h3>Impermeabiliza<br>y repara</h3></div>
                    </a>
                    <a class="solution-card solution-card--three">
                        <span class="solution-card__number">03 — RENUEVA</span><span class="solution-card__arrow">↗</span>
                        <div><small>HAZ ESPACIO PARA ALGO NUEVO</small><h3>Acabados<br>y remodelación</h3></div>
                    </a>
                </div>
            </div>
        </section>

        <section class="section about-section" id="nosotros">
            <div class="container about-layout">
                <div class="about-visual">
                    <div class="about-photo"></div>
                    <div class="about-stamp"><span>LyL</span><strong>Más que<br>productos,<br>un equipo.</strong><i>✳</i></div>
                    <span class="about-caption">A TU LADO EN CADA PASO <b>—</b> PANAMÁ</span>
                </div>
                <div class="about-copy">
                    <p class="eyebrow"><span></span> CERCA DE TI, CERCA DE TU OBRA</p>
                    <h2>Construir se siente mejor <em>cuando no lo haces solo.</em></h2>
                    <p>En Grupo LyL creemos que detrás de cada proyecto hay una idea que merece hacerse realidad. Por eso combinamos productos de calidad con atención cercana y asesoría práctica.</p>
                    <div class="about-points">
                        <div><span>01</span><p><strong>Escuchamos tu proyecto</strong><small>Primero entendemos lo que necesitas.</small></p></div>
                        <div><span>02</span><p><strong>Te orientamos sin complicarte</strong><small>Opciones claras para avanzar seguro.</small></p></div>
                        <div><span>03</span><p><strong>Seguimos contigo</strong><small>Estamos aquí cuando nos necesites.</small></p></div>
                    </div>
                    <a class="text-link" href="contactos.html">Conoce nuestro equipo <span>→</span></a>
                </div>
            </div>
        </section>

        <section class="advice-section" id="asesoria">
            <div class="container advice-inner">
                <div class="advice-icon" aria-hidden="true">✳</div>
                <div><p class="eyebrow eyebrow--light"><span></span> ¿TIENES UNA DUDA?</p><h2>La mejor solución empieza<br>con una <em>buena conversación.</em></h2></div>
                <a class="button button--primary" href="contactos.html">Cuéntanos tu proyecto <span>↗</span></a>
            </div>
        </section>

    </main>

    <footer class="site-footer">
        <div class="container footer-main">
            <div class="footer-brand">
                <a class="brand brand--footer" href="#inicio" aria-label="Grupo LyL, inicio">
                    <img src="Sika_NoClaim_pos_rgb_mobile.webp" alt="Grupo LyL" width="64" height="64">
                    <span class="brand__text">Grupo LyL</span>
                </a>
                <p>Construimos confianza.<br>En cada proyecto, en cada detalle.</p>
            </div>
            <div class="footer-column"><strong>EXPLORA</strong><a href="#productos">Productos</a><a href="#soluciones">Soluciones</a><a href="nosotros.html">Nosotros</a></div>
            <div class="footer-column"><strong>HABLEMOS</strong><a href="contactos.html">Contáctanos</a><a href="#asesoria">Asesoría</a><a href="#inicio">Volver arriba ↑</a></div>
            <div class="footer-social"><strong>SÍGUENOS</strong><a href="contactos.html" aria-label="Instagram">ig <span>↗</span></a><a href="contactos.html" aria-label="Facebook">fb <span>↗</span></a></div>
        </div>
        <div class="container footer-bottom"><span>© <span id="current-year"></span> Grupo LyL. Todos los derechos reservados.</span><span>Hecho para construir cosas buenas. <b>✳</b></span></div>
    </footer>

    <div class="quote-backdrop" data-close-quote></div>
    <aside class="quote-drawer" id="quote-drawer" aria-labelledby="quote-title" aria-hidden="true">
        <div class="quote-drawer__header"><div><p class="eyebrow"><span></span> TU LISTA</p><h2 id="quote-title">Mi cotización <span class="quote-count">0</span></h2></div><button class="drawer-close" type="button" aria-label="Cerrar cotización" data-close-quote>×</button></div>
        <p class="drawer-intro">Agrega los productos que te interesan y cuéntanos qué necesitas.</p>
        <ul class="quote-items" id="quote-items"></ul>
        <p class="quote-empty" id="quote-empty">Tu lista está vacía.<br>Explora los productos para empezar.</p>
        <div class="quote-drawer__footer"><button class="button button--primary" id="send-quote" type="button" disabled>Solicitar cotización <span>↗</span></button><small>Sin compromiso. Nuestro equipo te ayudará.</small></div>
    </aside>

    <div class="toast" id="toast" role="status" aria-live="polite"></div>
    <dialog class="product-dialog" id="product-dialog">
        <button class="drawer-close product-dialog__close" type="button" aria-label="Cerrar detalles">×</button>
        <p class="eyebrow"><span></span> CONOCE MÁS</p>
        <h2 id="dialog-title"></h2>
        <p id="dialog-description"></p>
        <p class="dialog-note">La disponibilidad y presentación pueden variar. Escríbenos y te ayudamos a encontrar la opción adecuada para tu proyecto.</p>
        <button class="button button--dark" id="dialog-add" type="button">Agregar a mi cotización <span>＋</span></button>
    </dialog>
</body>
</html>
