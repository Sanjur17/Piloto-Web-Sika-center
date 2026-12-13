<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#ffc510">
    <meta name="description" content="Contáctanos. Sika Panamá ofrece asesoría técnica y comercial para tus proyectos de construcción e industria.">
    <title>Contacto | Sika Panamá</title>
    <link rel="icon" type="image/webp" href="Sika_NoClaim_pos_rgb_mobile.webp">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --ink: #1b1b1b;
            --muted: #626262;
            --paper: #fff;
            --red: #e32932;
            --yellow: #ffc510;
            --line: #e5e5e5;
            --display: "Manrope", sans-serif;
            --body: "DM Sans", sans-serif;
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: var(--paper); color: var(--ink); font-family: var(--body); }
        a { color: inherit; text-decoration: none; }
        img { display: block; max-width: 100%; }
        .container { width: min(1200px, calc(100% - 64px)); margin-inline: auto; }
        .site-header { position: sticky; z-index: 20; top: 0; background: rgba(255,197,16,.97); border-bottom: 1px solid rgba(27,27,27,.1); backdrop-filter: blur(16px); }
        .header-inner { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 28px; }
        .brand { display: inline-flex; align-items: center; gap: 10px; }
        .brand img { width: 55px; height: 55px; object-fit: contain; mix-blend-mode: multiply; }
        .brand__text { display: grid; font-family: var(--display); font-size: 10px; font-weight: 800; letter-spacing: .18em; line-height: 1.4; }
        .brand__text strong { color: var(--red); font-size: 9px; }
        .main-nav { display: flex; align-items: center; gap: 44px; margin-left: auto; }
        .main-nav a { position: relative; padding: 8px 0; color: #565751; font-size: 12px; font-weight: 600; }
        .main-nav a::after { position: absolute; right: 0; bottom: 1px; left: 0; height: 1px; background: var(--ink); content: ""; transform: scaleX(0); transition: transform .25s; }
        .main-nav a:hover::after, .main-nav a.is-active::after { transform: scaleX(1); }
        .main-nav a.is-active { color: var(--ink); }
        .menu-toggle { display: none; }
        .quote-button { min-height: 42px; display: inline-flex; align-items: center; gap: 9px; padding: 0 14px; border: 1px solid #dcdad3; border-radius: 3px; background: transparent; font-size: 11px; font-weight: 700; }

        .hero { min-height: 360px; display: flex; align-items: end; background: #333 url("https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=85") center/cover no-repeat; color: white; }
        .hero-inner { min-height: 360px; display: flex; flex-direction: column; justify-content: end; padding-bottom: 62px; position: relative; }
        .hero::before { position: absolute; z-index: 0; width: 100%; height: 360px; background: linear-gradient(90deg, rgba(0,0,0,.78), rgba(0,0,0,.12)), linear-gradient(0deg, rgba(0,0,0,.38), transparent); content: ""; }
        .hero-inner { z-index: 1; }
        .eyebrow { display: flex; align-items: center; gap: 9px; margin: 0 0 18px; color: #77786f; font-size: 9px; font-weight: 700; letter-spacing: .16em; }
        .eyebrow span { width: 19px; height: 1px; display: inline-block; background: var(--yellow); }
        .eyebrow--light { color: rgba(255,255,255,.78); }
        .hero h1 { max-width: 760px; margin: 0; font-family: var(--display); font-size: clamp(48px, 7vw, 78px); letter-spacing: -.075em; line-height: .96; }
        .hero h1 em { color: var(--yellow); font-weight: 500; }
        .hero p { max-width: 620px; margin: 20px 0 0; color: rgba(255,255,255,.82); font-size: 14px; line-height: 1.8; }

        .contact-section { padding: 105px 0; }
        .contact-layout { display: grid; grid-template-columns: .75fr 1.25fr; gap: clamp(55px, 10vw, 130px); }
        .contact-copy h2 { margin: 0; font-family: var(--display); font-size: clamp(42px, 5vw, 62px); letter-spacing: -.065em; line-height: 1.03; }
        .contact-copy h2 em { font-weight: 500; text-decoration: underline; text-decoration-color: var(--yellow); text-decoration-thickness: .12em; text-underline-offset: .1em; }
        .contact-copy > p:not(.eyebrow) { max-width: 360px; margin: 20px 0 30px; color: var(--muted); font-size: 12px; line-height: 1.8; }
        .contact-items { display: grid; gap: 13px; }
        .contact-item { display: grid; grid-template-columns: 38px 1fr; align-items: center; min-height: 62px; border-top: 1px solid var(--line); }
        .contact-item:last-child { border-bottom: 1px solid var(--line); }
        .contact-item span { width: 27px; height: 27px; display: grid; place-items: center; border-radius: 50%; background: var(--yellow); font-size: 11px; }
        .contact-item strong { display: block; font-size: 10px; }
        .contact-item a, .contact-item small { color: var(--muted); font-size: 11px; }
        .contact-form { display: grid; gap: 17px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .contact-form label { display: grid; gap: 8px; font-size: 10px; font-weight: 700; }
        .contact-form label > span { color: #96968f; font-size: 9px; font-weight: 400; }
        .contact-form input, .contact-form select, .contact-form textarea { width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid #e2e0d9; outline: none; background: rgba(255,255,255,.58); color: var(--ink); font-size: 10px; }
        .contact-form textarea { min-height: 100px; padding-block: 11px; resize: vertical; }
        .contact-form input:focus, .contact-form select:focus, .contact-form textarea:focus { border-color: #987100; box-shadow: 0 0 0 3px rgba(255,197,16,.2); }
        .button { min-height: 51px; display: inline-flex; align-items: center; justify-content: center; gap: 22px; width: fit-content; padding: 0 20px; border: 0; background: var(--ink); color: white; font-size: 11px; font-weight: 700; cursor: pointer; }
        .form-feedback { min-height: 16px; margin: 0; color: #3e7048; font-size: 10px; }

        .site-footer { padding: 53px 0 0; background: #1b1b1b; color: white; }
        .footer-main { display: grid; grid-template-columns: 1.5fr 1fr 1fr .65fr; gap: 35px; padding-bottom: 45px; }
        .brand--footer img { width: 51px; height: 51px; }
        .brand--footer .brand__text { color: white; }
        .footer-brand > p { margin: 17px 0 0; color: rgba(255,255,255,.55); font-size: 10px; line-height: 1.8; }
        .footer-column { display: grid; align-content: start; gap: 13px; }
        .footer-column strong { margin-bottom: 5px; color: rgba(255,255,255,.43); font-size: 8px; letter-spacing: .13em; }
        .footer-column a { width: fit-content; color: rgba(255,255,255,.83); font-size: 10px; }
        .footer-bottom { min-height: 51px; display: flex; align-items: center; justify-content: space-between; border-top: 1px solid rgba(255,255,255,.13); color: rgba(255,255,255,.44); font-size: 8px; }

        @media (max-width: 900px) {
            .container { width: min(100% - 44px, 720px); }
            .header-inner { min-height: 72px; }
            .main-nav { gap: 20px; }
            .contact-layout { gap: 50px; }
        }
        @media (max-width: 650px) {
            .container { width: calc(100% - 38px); }
            .header-inner { min-height: 68px; }
            .brand img { width: 43px; height: 43px; }
            .menu-toggle { width: 38px; height: 38px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; border: 0; background: transparent; }
            .menu-toggle span { width: 20px; height: 1px; background: var(--ink); }
            .main-nav { position: absolute; top: 100%; right: 0; left: 0; display: none; margin: 0; padding: 7px 19px 13px; background: var(--paper); }
            .main-nav.is-open { display: grid; }
            .main-nav a { padding: 13px 0; border-top: 1px solid var(--line); }
            .quote-button { display: none; }
            .hero, .hero-inner { min-height: 300px; }
            .hero::before { height: 300px; }
            .hero-inner { padding-bottom: 45px; }
            .contact-section { padding: 70px 0; }
            .contact-layout { grid-template-columns: 1fr; gap: 40px; }
            .form-row { grid-template-columns: 1fr; }
            .footer-main { grid-template-columns: 1fr 1fr; }
        }
    </style>
</head>
<body>
    <header class="site-header" id="inicio">
        <div class="header-inner container">
            <a class="brand" href="Sika-web.html" aria-label="Sika Center Panamá, inicio">
                <img src="Sika_NoClaim_pos_rgb_mobile.webp" alt="Sika" width="72" height="72">
                <span class="brand__text">CENTER <strong>PANAMÁ</strong></span>
            </a>
            <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span></button>
            <nav class="main-nav" id="main-nav" aria-label="Navegación principal">
                <a href="Sika-web.html#productos">Productos</a>
                <a href="Sika-web.html#soluciones">Soluciones</a>
                <a href="nosotros.html">Nosotros</a>
                <a class="is-active" href="contactos.html">Contacto</a>
            </nav>
            <a class="quote-button" href="Sika-web.html#productos">Ver productos <span aria-hidden="true">＋</span></a>
        </div>
    </header>

    <main>
        <section class="hero">
            <div class="container hero-inner">
                <p class="eyebrow eyebrow--light"><span></span> ESTAMOS PARA AYUDARTE</p>
                <h1>Contáctanos, <em>deseamos atenderte</em></h1>
                <p>En Sika estamos comprometidos con la calidad y excelencia de nuestros servicios. Queremos brindarte una solución a la medida.</p>
            </div>
        </section>

        <section class="contact-section">
            <div class="container contact-layout">
                <div class="contact-copy">
                    <p class="eyebrow"><span></span> COMPLETA SATISFACCIÓN</p>
                    <h2>Hablemos de <em>tu proyecto</em></h2>
                    <p>Comunícate con nuestro equipo para recibir atención técnica y comercial para construcción e industria.</p>
                    <div class="contact-items">
                        <div class="contact-item"><span>☎</span><div><strong>Teléfono</strong><a href="tel:+5072714727">+507 271-4727</a></div></div>
                        <div class="contact-item"><span>◫</span><div><strong>Distribuidores Sika</strong><a href="https://pan.sika.com/es/puntos-de-venta.html" target="_blank" rel="noopener">Encuentra un punto de venta</a></div></div>
                        <div class="contact-item"><span>✉</span><div><strong>Newsletter</strong><a href="https://www2.sika-go.com/l/654023/2018-12-18/3wcktgz" target="_blank" rel="noopener">Suscribirse</a></div></div>
                    </div>
                </div>
                <form class="contact-form" id="contact-form">
                    <div class="form-row">
                        <label>Tu nombre<input name="name" type="text" placeholder="¿Cómo te llamas?" autocomplete="name" required></label>
                        <label>Tu teléfono<input name="phone" type="tel" placeholder="+507 6000 0000" autocomplete="tel" required></label>
                    </div>
                    <label>Correo electrónico <span>(opcional)</span><input name="email" type="email" placeholder="tunombre@correo.com" autocomplete="email"></label>
                    <label>¿En qué podemos ayudarte?
                        <select name="interest" required>
                            <option value="" disabled selected>Selecciona una opción</option>
                            <option>Estoy buscando un producto</option>
                            <option>Necesito asesoría para mi proyecto</option>
                            <option>Quiero cotizar varios productos</option>
                            <option>Otro motivo</option>
                        </select>
                    </label>
                    <label>Cuéntanos un poco más <span>(opcional)</span><textarea name="details" rows="4" placeholder="Describe tu proyecto o los productos que buscas."></textarea></label>
                    <button class="button" type="submit">Enviar mi consulta <span>↗</span></button>
                    <p class="form-feedback" id="form-feedback" aria-live="polite"></p>
                </form>
            </div>
        </section>
    </main>

    <footer class="site-footer">
        <div class="container footer-main">
            <div class="footer-brand">
                <a class="brand brand--footer" href="Sika-web.html" aria-label="Sika Center Panamá, inicio">
                    <img src="Sika_NoClaim_pos_rgb_mobile.webp" alt="Sika" width="64" height="64">
                    <span class="brand__text">CENTER <strong>PANAMÁ</strong></span>
                </a>
                <p>Construimos confianza.<br>En cada proyecto, en cada detalle.</p>
            </div>
            <div class="footer-column"><strong>EXPLORA</strong><a href="Sika-web.html#productos">Productos</a><a href="Sika-web.html#soluciones">Soluciones</a><a href="nosotros.html">Nosotros</a></div>
            <div class="footer-column"><strong>HABLEMOS</strong><a href="contactos.html">Contáctanos</a><a href="Sika-web.html#asesoria">Asesoría</a><a href="#inicio">Volver arriba ↑</a></div>
        </div>
        <div class="container footer-bottom"><span>© <span id="current-year"></span> Sika Center Panamá. Todos los derechos reservados.</span><span>Hecho para construir cosas buenas.</span></div>
    </footer>

    <script>
        const menuToggle = document.querySelector(".menu-toggle");
        const mainNav = document.querySelector(".main-nav");
        menuToggle.addEventListener("click", () => {
            const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!isOpen));
            mainNav.classList.toggle("is-open", !isOpen);
        });

        const params = new URLSearchParams(window.location.search);
        const products = params.get("productos");
        if (products) {
            document.querySelector('select[name="interest"]').value = "Quiero cotizar varios productos";
            document.querySelector('textarea[name="details"]').value = `Productos de interés: ${products}`;
        }

        document.querySelector("#contact-form").addEventListener("submit", (event) => {
            event.preventDefault();
            document.querySelector("#form-feedback").textContent = "Gracias. Tu consulta fue preparada. Conecta este formulario con tu correo o WhatsApp empresarial antes de publicarlo.";
        });
        document.querySelector("#current-year").textContent = new Date().getFullYear();
    </script>
</body>
</html>

