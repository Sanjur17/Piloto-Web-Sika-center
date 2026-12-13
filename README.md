<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#f7f6f2">
    <meta name="description" content="Soluciones Sika para construir, reparar y proteger. Encuentra productos y asesoría experta en Sika Center Panamá.">
    <title>Sika Center Panamá | Construimos confianza</title>
    <link rel="icon" type="image/webp" href="Sika_NoClaim_pos_rgb_mobile.webp">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="Sika-estilo.css">
    <script src="Sika.js" defer></script>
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
                <span class="brand__text">CENTER <strong>PANAMÁ</strong></span>
            </a>
            <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="main-nav">
                <span></span><span></span>
            </button>
            <nav class="main-nav" id="main-nav" aria-label="Navegación principal">
                <a href="#productos">Productos</a>
                <a href="#soluciones">Soluciones</a>
                <a href="#nosotros">Nosotros</a>
                <a href="#contacto">Contacto</a>
            </nav>
            <button class="quote-button" type="button" data-open-quote>
                <span class="quote-button__icon" aria-hidden="true">＋</span>
                <span>Mi cotización</span>
                <span class="quote-count" aria-live="polite">0</span>
            </button>
        </div>
    </header>

    <main>
        <section class="hero">
            <div class="hero__image" role="img" aria-label="Equipo trabajando en una obra de construcción"></div>
            <div class="hero__shade"></div>
            <div class="container hero__content">
                <div class="hero__copy">
                    <p class="eyebrow eyebrow--light"><span></span> SIKA CENTER PANAMÁ</p>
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
                    <a class="solution-card solution-card--one" href="#productos">
                        <span class="solution-card__number">01 — CONSTRUYE</span><span class="solution-card__arrow">↗</span>
                        <div><small>PARA EMPEZAR CON BUEN PIE</small><h3>Construcción<br>y obra gris</h3></div>
                    </a>
                    <a class="solution-card solution-card--two" href="#productos">
                        <span class="solution-card__number">02 — PROTEGE</span><span class="solution-card__arrow">↗</span>
                        <div><small>CUIDA LO QUE YA CONSTRUISTE</small><h3>Impermeabiliza<br>y repara</h3></div>
                    </a>
                    <a class="solution-card solution-card--three" href="#productos">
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
                    <div class="about-stamp"><span>SIKA</span><strong>Más que<br>productos,<br>un equipo.</strong><i>✳</i></div>
                    <span class="about-caption">A TU LADO EN CADA PASO <b>—</b> PANAMÁ</span>
                </div>
                <div class="about-copy">
                    <p class="eyebrow"><span></span> CERCA DE TI, CERCA DE TU OBRA</p>
                    <h2>Construir se siente mejor <em>cuando no lo haces solo.</em></h2>
                    <p>En Sika Center Panamá creemos que detrás de cada proyecto hay una idea que merece hacerse realidad. Por eso combinamos productos de calidad con atención cercana y asesoría práctica.</p>
                    <div class="about-points">
                        <div><span>01</span><p><strong>Escuchamos tu proyecto</strong><small>Primero entendemos lo que necesitas.</small></p></div>
                        <div><span>02</span><p><strong>Te orientamos sin complicarte</strong><small>Opciones claras para avanzar seguro.</small></p></div>
                        <div><span>03</span><p><strong>Seguimos contigo</strong><small>Estamos aquí cuando nos necesites.</small></p></div>
                    </div>
                    <a class="text-link" href="#contacto">Conoce nuestro equipo <span>→</span></a>
                </div>
            </div>
        </section>

        <section class="advice-section" id="asesoria">
            <div class="container advice-inner">
                <div class="advice-icon" aria-hidden="true">✳</div>
                <div><p class="eyebrow eyebrow--light"><span></span> ¿TIENES UNA DUDA?</p><h2>La mejor solución empieza<br>con una <em>buena conversación.</em></h2></div>
                <a class="button button--primary" href="#contacto">Cuéntanos tu proyecto <span>↗</span></a>
            </div>
        </section>

        <section class="contact-section section" id="contacto">
            <div class="container contact-layout">
                <div class="contact-copy">
                    <p class="eyebrow"><span></span> ESTAMOS PARA AYUDARTE</p>
                    <h2>¿Qué tienes<br><em>entre manos?</em></h2>
                    <p>Cuéntanos un poco y deja lista tu consulta para dar el siguiente paso con nuestro equipo.</p>
                    <div class="contact-note"><span>↗</span><p><strong>Atención cercana, de verdad.</strong><small>Déjanos tus datos y conversemos.</small></p></div>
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
                    <label>Cuéntanos un poco más <span>(opcional)</span><textarea name="details" rows="3" placeholder="Describe tu proyecto o los productos que buscas."></textarea></label>
                    <button class="button button--dark form-submit" type="submit">Enviar mi consulta <span>↗</span></button>
                    <p class="form-feedback" id="form-feedback" aria-live="polite"></p>
                    <p class="form-privacy">Formulario de demostración: conecta tu correo o WhatsApp empresarial antes de publicarlo.</p>
                </form>
            </div>
        </section>
    </main>

    <footer class="site-footer">
        <div class="container footer-main">
            <div class="footer-brand">
                <a class="brand brand--footer" href="#inicio" aria-label="Sika Center Panamá, inicio">
                    <img src="Sika_NoClaim_pos_rgb_mobile.webp" alt="Sika" width="64" height="64">
                    <span class="brand__text">CENTER <strong>PANAMÁ</strong></span>
                </a>
                <p>Construimos confianza.<br>En cada proyecto, en cada detalle.</p>
            </div>
            <div class="footer-column"><strong>EXPLORA</strong><a href="#productos">Productos</a><a href="#soluciones">Soluciones</a><a href="#nosotros">Nosotros</a></div>
            <div class="footer-column"><strong>HABLEMOS</strong><a href="#contacto">Contáctanos</a><a href="#asesoria">Asesoría</a><a href="#inicio">Volver arriba ↑</a></div>
            <div class="footer-social"><strong>SÍGUENOS</strong><a href="#contacto" aria-label="Instagram">ig <span>↗</span></a><a href="#contacto" aria-label="Facebook">fb <span>↗</span></a></div>
        </div>
        <div class="container footer-bottom"><span>© <span id="current-year"></span> Sika Center Panamá. Todos los derechos reservados.</span><span>Hecho para construir cosas buenas. <b>✳</b></span></div>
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
