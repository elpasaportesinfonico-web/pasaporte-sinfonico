    const {
      Button, Card, SectionHeader,
      Timeline, TimelineItem,
      StatGrid, Stat,
      Quote, TipBox, Tag
    } = window.PasaporteSinfNicoDesignSystem_fc650e;

    const { useState, useEffect, useRef } = React;

    // Configuración editable sin recompilar: assets/eps-config.js
    const EPS = window.EPS || {};

    // ── Datos ──────────────────────────────────────────────────────────────
    const NAV_LINKS = [
      { label: 'Episodios', href: '#episodios' },
      { label: 'Guías',     href: '#guias' },
      { label: 'Redes',     href: '#redes' },
      { label: 'Newsletter', href: '#newsletter', soloSi: 'reachFormPortada' },
      { label: 'Contacto',  href: '#contacto' },
    ].filter(l => !l.soloSi || EPS[l.soloSi]);

    // Links de plataforma a nivel de "show" (dados por EPS). Se usan como
    // respaldo cuando un episodio puntual no tiene un deep-link confirmado.
    const SPOTIFY_SHOW = 'https://open.spotify.com/show/0gYgTB6oyizyaaaHxhQORe';
    const IVOOX_SHOW    = 'https://www.ivoox.com/en/podcast-pasaporte-sinfonico_sq_f11594315_1.html';
    const FOUNTAIN_SHOW = 'https://fountain.fm/show/rX9KQeKnKpXycUfotd0e';

    // Los 5 episodios que ya tienen guía de viaje completa (carpeta guias/).
    // Links de Spotify/iVoox verificados (deep-link real al episodio).
    // Imágenes de destino — Pexels CDN (dominio público / licencia gratuita)
    const FEATURED_EPISODES = [
      {
        id: 'birmingham',
        img: 'https://images.pexels.com/photos/167491/pexels-photo-167491.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&dpr=1',
        typeColor: '#b02020',
        category: 'Heavy Metal',
        title: 'Birmingham — La cuna del Heavy Metal',
        kicker: 'Inglaterra · Heavy Metal · 1968',
        description: 'La ciudad que forjó el acero — y el heavy metal. Recorremos los pubs, fábricas y venues donde Black Sabbath inventó el sonido más pesado del planeta.',
        spotify: 'https://open.spotify.com/episode/7FY4utC6FpwdwNODb0Wsb5',
        ivoox: 'https://www.ivoox.com/en/birmingham-circuito-3-dias-la-audios-mp3_rf_162302633_1.html',
        fountain: FOUNTAIN_SHOW,
        guideHref: './guias/birmingham-guide-3.html',
        guideDescription: 'Cómo llegar, dónde alojarte y el circuito de tres días por la cuna del metal — pubs, fábricas y los venues donde nació Black Sabbath.',
        guideTags: ['Cómo llegar', 'Hoteles', 'Circuito'],
      },
      {
        id: 'delta-blues',
        img: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&dpr=1',
        typeColor: '#4f74a8',
        category: 'Blues',
        title: 'El Delta del Blues',
        kicker: 'Clarksdale · Memphis · Nashville',
        description: 'En el cruce de las carreteras 61 y 49 nació la leyenda de Robert Johnson. Un lugar donde la geografía y el mito comparten la misma dirección postal.',
        spotify: 'https://open.spotify.com/episode/5S1JYCN5I3bn73tlLgsae6',
        ivoox: 'https://www.ivoox.com/en/episodio-1-el-blues-clarksdale-audios-mp3_rf_89424917_1.html',
        fountain: FOUNTAIN_SHOW,
        guideHref: './guias/delta-del-blues-guide.html',
        guideDescription: 'No hay aeropuerto en Clarksdale, y eso es parte del trato. El circuito por la Highway 61, de Memphis a Nashville.',
        guideTags: ['Cómo llegar', 'La Encrucijada', 'Circuito'],
      },
      {
        id: 'liverpool',
        img: 'https://images.unsplash.com/photo-1780783633142-da524065dd3e?auto=format&fit=crop&w=800&h=450&q=80',
        typeColor: '#c42438',
        category: 'Rock and Roll',
        title: 'Liverpool',
        kicker: 'England · Merseyside · 1960',
        description: 'Cuatro chicos de barrios de ladrillo rojo convirtieron la melancolía del Mersey en algo que el mundo nunca olvidaría: The Beatles y Mathew Street.',
        spotify: 'https://open.spotify.com/episode/3rPUkwmgMQoDQE3crPk8gq',
        ivoox: 'https://www.ivoox.com/en/episodio-3-rock-and-roll-liverpool-audios-mp3_rf_89429520_1.html',
        fountain: FOUNTAIN_SHOW,
        guideHref: './guias/liverpool-guide-2.html',
        guideDescription: 'De Quarrymen a Beatlemanía: Woolton, Allerton, Wavertree y Dingle — los cuatro barrios que cambiaron la música pop.',
        guideTags: ['Cómo llegar', 'Hoteles', 'Circuito'],
      },
      {
        id: 'londres',
        img: 'https://images.unsplash.com/photo-1647779134635-85565deeb4bb?auto=format&fit=crop&w=800&h=450&q=80',
        typeColor: '#9b4fd0',
        category: 'Rock Psicodélico',
        title: 'Londres',
        kicker: 'England · Swinging London · 1966–1970',
        description: 'Entre 1965 y 1967 algo se rompió: las guitarras empezaron a sonar diferente. Pink Floyd en el Roundhouse, Hendrix en el Marquee, los Stones en el Crawdaddy.',
        spotify: 'https://open.spotify.com/episode/3gcahQ7GIvvtrOZrKfFL58',
        ivoox: 'https://www.ivoox.com/en/episodio-6-el-rock-psicodelico-londres-audios-mp3_rf_93288705_1.html',
        fountain: FOUNTAIN_SHOW,
        guideHref: './guias/london-guide_1.html',
        guideDescription: 'Swinging London: los escenarios de la contracultura que tomó la ciudad entre 1966 y 1970 — Notting Hill, Soho y Camden.',
        guideTags: ['Cómo llegar', 'Hoteles', 'Circuito'],
      },
      {
        id: 'los-angeles',
        img: 'https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&w=800&h=450&q=80',
        typeColor: '#9b4fd0',
        category: 'Rock Psicodélico',
        title: 'Los Ángeles',
        kicker: 'California · Sunset Strip · 1965–1969',
        description: 'De Laurel Canyon al Sunset Strip: The Doors, The Byrds y la escena que convirtió a Los Ángeles en el otro polo del rock psicodélico americano.',
        spotify: 'https://open.spotify.com/episode/1VUIjxKiEMcEYwuOctdjq9',
        ivoox: 'https://www.ivoox.com/en/episodio-5-rock-psicodelico-los-angeles-audios-mp3_rf_89933220_1.html',
        fountain: FOUNTAIN_SHOW,
        guideHref: './guias/los-angeles-guide.html',
        guideDescription: 'Cada barrio de LA es casi una ciudad distinta: el rock de West Hollywood, la playa de Santa Mónica o el Arts District. El circuito completo desde LAX.',
        guideTags: ['Cómo llegar', 'Hoteles', 'Circuito'],
      },
      {
        id: 'san-francisco',
        img: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&h=450&q=80',
        typeColor: '#9b4fd0',
        category: 'Rock Psicodélico',
        title: 'San Francisco',
        kicker: 'California · Haight-Ashbury · Summer of Love',
        description: 'Haight-Ashbury, el Fillmore y el Verano del Amor: la ciudad donde Grateful Dead y Jefferson Airplane le pusieron banda sonora a la contracultura.',
        spotify: 'https://open.spotify.com/episode/0vr3DXtAmLYH1EIrkKVSEd',
        ivoox: 'https://www.ivoox.com/en/episodio-4-rock-psicodelico-san-francisco-audios-mp3_rf_89430062_1.html',
        fountain: FOUNTAIN_SHOW,
        guideHref: './guias/san-francisco-guide.html',
        guideDescription: 'Una ciudad compacta y transitable a pie — BART, tranvías históricos y cable cars. El circuito psicodélico por Haight-Ashbury, día a día.',
        guideTags: ['Cómo llegar', 'Transporte', 'Circuito'],
      },
      {
        id: 'nueva-york',
        img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&h=450&q=80',
        typeColor: '#2bb3a3',
        category: 'Música Afrocaribeña',
        title: 'Música Afrocaribeña — Nueva York',
        kicker: 'El Barrio · El Bronx · La era Fania',
        description: 'La capital mundial de la salsa, en dos entregas: El Barrio, el Bronx y los clubes donde la música afrocaribeña se volvió neoyorquina — y la era Fania que la llevó al mundo.',
        parts: [
          { label: '1ra parte', spotify: 'https://open.spotify.com/episode/7hElUe7uoZI8wUA7mP5LN9', ivoox: 'https://www.ivoox.com/en/musica-afrocaribena-new-york-1ra-parte-audios-mp3_rf_115814013_1.html', fountain: FOUNTAIN_SHOW },
          { label: '2da parte', spotify: 'https://open.spotify.com/episode/1AoUMoA6jTCM3gtKe1SIfN', ivoox: 'https://www.ivoox.com/en/musica-afrocaribena-new-york-2da-parte-audios-mp3_rf_119031727_1.html', fountain: FOUNTAIN_SHOW },
        ],
        guideHref: './guias/nueva-york-salsa-guide.html',
        guideTitle: 'Nueva York — Salsa Brava',
        guideDescription: 'De El Barrio al Bronx: Casa Amadeo, el Copacabana, La Fonda y los escenarios de la Fania — llegada, hoteles y el circuito día a día. Cubre las dos partes del episodio.',
        guideTags: ['Cómo llegar', 'Hoteles', 'Circuito'],
      },
      {
        id: 'rep-dominicana',
        img: 'https://images.unsplash.com/photo-1592174887344-02ff9373ca55?auto=format&fit=crop&w=800&h=450&q=80',
        typeColor: '#2bb3a3',
        category: 'Música Afrocaribeña',
        title: 'Música Afrocaribeña — República Dominicana',
        kicker: 'Santo Domingo · Merengue · Bachata',
        description: 'La isla que inventó dos géneros que hoy se bailan en Tokio y en Madrid — y los inventó desde abajo: el merengue entre gente que no sabía leer, y la bachata desde los márgenes.',
        spotify: 'https://open.spotify.com/episode/0EEFP5SKZWoc6OeEmT36RT',
        ivoox: 'https://www.ivoox.com/en/episodio-3-8211-2da-temporada-musica-afrocaribena-audios-mp3_rf_111550581_1.html',
        fountain: 'https://www.fountain.fm/episode/5Ix9nk9Gtv4seCPfzb3q',
        guideHref: './guias/republica-dominicana-guide.html',
        guideTitle: 'República Dominicana — Merengue y Bachata',
        guideDescription: 'Un circuito que cruza la isla de sur a norte y vuelve al este: la primera ciudad europea del hemisferio, los festivales y la raíz afrocaribeña — lejos del resort.',
        guideTags: ['Cómo llegar', 'Hoteles', 'Circuito'],
      },
      {
        id: 'rock-cleveland',
        img: 'https://images.unsplash.com/photo-1610300767236-da52b625326c?auto=format&fit=crop&w=800&h=450&q=80',
        typeColor: '#c42438',
        category: 'Rock and Roll',
        title: 'Rock and Roll — Cleveland',
        kicker: 'Ohio · Lake Erie · Rock Hall',
        description: 'La ciudad que le puso nombre al género: aquí Alan Freed bautizó el rock and roll en la radio, y aquí se levantó el museo que le rinde culto.',
        spotify: 'https://open.spotify.com/episode/4GbHxfvTjoqi0J38GSsQvA',
        ivoox: 'https://www.ivoox.com/en/episodio-2-rock-and-roll-cleveland-audios-mp3_rf_89428270_1.html',
        fountain: 'https://www.fountain.fm/episode/Y0VIhQ4rM3DS7htlR7OV',
        guideHref: './guias/cleveland-guide.html',
        guideDescription: 'No es un itinerario de postales: el museo que le rinde culto, los barrios que lo escucharon nacer y el lago que lo vio crecer — con llegada en tren desde el aeropuerto.',
        guideTags: ['Cómo llegar', 'Hoteles', 'Circuito'],
      },
      {
        id: 'australia',
        img: 'https://images.pexels.com/photos/1878293/pexels-photo-1878293.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&dpr=1',
        typeColor: '#e57315',
        category: 'Especial',
        title: 'Australia al ritmo de AC/DC',
        kicker: 'Sídney · Melbourne · Adelaida · Perth',
        description: 'Los pasos de la banda más electrizante del planeta, ciudad por ciudad y en dos entregas: de Sídney y Melbourne hasta cruzar el continente rumbo a Perth.',
        parts: [
          { label: 'Parte I', spotify: 'https://open.spotify.com/episode/4yFQsqp7AfIG9NW1935c6X', ivoox: 'https://www.ivoox.com/en/australia-ac-dc-sidney-melbourne-audios-mp3_rf_175173301_1.html', fountain: FOUNTAIN_SHOW },
          { label: 'Parte II', spotify: 'https://open.spotify.com/episode/0GGLLV7GGVr7rJ5dKooWlS', ivoox: 'https://www.ivoox.com/en/australia-ac-dc-adelaide-perth-audios-mp3_rf_177599903_1.html', fountain: 'https://www.fountain.fm/episode/ZFKdDipSuWEuISkJwRFc' },
        ],
        guideHref: './guias/guia-australia-acdc-2.html',
        guideDescription: 'Sídney, Melbourne, Adelaida y Perth — vuelos, festivales y el circuito completo por AC/DC. Cubre las dos partes del episodio.',
        guideTags: ['Vuelos', 'Festivales', 'Circuito'],
      },
    ];

    // El resto del catálogo publicado: todavía sin guía de viaje propia.
    // Links de iVoox verificados uno por uno; Spotify usa el deep-link real
    // donde se pudo confirmar, y si no, el link del show completo.
    const MORE_EPISODES = [
      { id: 'back-to-the-beginning', category: 'Especial', title: 'Back to the Beginning — Reseña del evento (Birmingham)', spotify: 'https://open.spotify.com/episode/59MRilmn5BmBdzSQZndNd2', ivoox: 'https://www.ivoox.com/en/back-to-the-beginning-resena-del-evento-audios-mp3_rf_162302149_1.html' },
      { id: 'venezuela', category: 'Destino', title: 'Venezuela — Puerto Ordáz y Delta del Orinoco', spotify: 'https://open.spotify.com/episode/4h7BEReBdl47pXrpdA8S8P', ivoox: 'https://www.ivoox.com/en/venezuela-puerto-ordaz-delta-del-orinoco-audios-mp3_rf_122634199_1.html' },
      { id: 'cuba', category: 'Música Afrocaribeña', title: 'Música Afrocaribeña — Cuba', spotify: null, ivoox: 'https://www.ivoox.com/en/musica-afrocaribena-cuba-audios-mp3_rf_106888096_1.html' },
      { id: 'puerto-rico', category: 'Música Afrocaribeña', title: 'Música Afrocaribeña — Puerto Rico', spotify: null, ivoox: 'https://www.ivoox.com/en/musica-afrocaribena-puerto-rico-audios-mp3_rf_99460980_1.html' },
      { id: 'cordillera', category: 'Especial', title: 'Festival Cordillera — Bogotá', spotify: null, ivoox: 'https://www.ivoox.com/en/episodio-especial-8211-festival-cordillera-bogota-audios-mp3_rf_91996985_1.html' },
    ].map(ep => ({ ...ep, spotify: ep.spotify || SPOTIFY_SHOW, ivoox: ep.ivoox || IVOOX_SHOW, fountain: FOUNTAIN_SHOW }));

    const SOCIALS = [
      { label: 'Instagram', href: 'https://www.instagram.com/elpasaportesinfonico?igsh=MXQ3MXh6OTNweHQ5bw==' },
      { label: 'YouTube',   href: 'https://www.youtube.com/@elpasaportesinfonico' },
      { label: 'Facebook',  href: 'https://www.facebook.com/profile.php?id=100079151904836&locale=es_LA' },
      { label: 'TikTok',    href: 'https://www.tiktok.com/@elpasaportesinfonico' },
      { label: 'X',         href: 'https://x.com/elpassinfonico' },
    ];

    const CONTACT_EMAIL = EPS.correoContacto || 'elpasaportesinfonico@gmail.com';

    // ── Nav ──────────────────────────────────────────────────────────────────
    function Nav() {
      return (
        <nav className="nav">
          <a className="nav__brand" href="#top">
            <img src="./assets/logo-white.png" alt="El Pasaporte Sinfónico" />
            <span>El Pasaporte Sinfónico</span>
          </a>
          <div className="nav__links">
            {NAV_LINKS.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>
          <Button variant="ghost" size="sm" href="#episodios">▶ Escuchar</Button>
        </nav>
      );
    }

    // ── Hero ─────────────────────────────────────────────────────────────────
    function Hero() {
      return (
        <header className="hero" id="top">
          <div className="hero__bg" />
          <div className="hero__inner">
            <span className="hero__kicker">Un podcast de viajes y música</span>
            <h1 className="hero__title">El Pasaporte Sinfónico</h1>
            <span className="hero__kicker">Música · Turismo regenerativo · Historias reales</span>
            <p className="hero__lead">
              Cada episodio recorre la ciudad que le dio forma a un género — el bar donde nació
              una banda, la fábrica que inspiró un riff, el barrio que hoy le devuelve algo a la
              tierra que lo vio crecer.
            </p>
            <div className="hero__cta">
              <Button variant="primary" href="#episodios">Escuchar episodios</Button>
              <Button variant="ghost" href="#guias">Ver guías de viaje</Button>
            </div>
          </div>
        </header>
      );
    }

    // ── Manifiesto ───────────────────────────────────────────────────────────
    function Manifiesto() {
      return (
        <section className="section">
          <div className="inner manifesto">
            <Quote source="— El Pasaporte Sinfónico">
              Cada ciudad suena distinto si sabes escucharla. Nosotros seguimos el rastro: el
              escenario donde todo empezó, las calles que lo inspiraron, y una forma de viajar
              que deja algo bueno a su paso.
            </Quote>
          </div>
        </section>
      );
    }

    // ── Episodios ────────────────────────────────────────────────────────────
    function Episodios() {
      return (
        <section className="section" id="episodios">
          <div className="inner">
            <SectionHeader
              tag="Episodios"
              title="Cada ciudad tiene<br><em>una banda sonora</em>"
              lead="Escucha donde prefieras. Los episodios con guía de viaje completa están destacados; el resto del catálogo está más abajo."
            />
            <div className="grid-3">
              {FEATURED_EPISODES.map(ep => (
                <Card
                  key={ep.id}
                  type={ep.category}
                  typeColor={ep.typeColor}
                  title={ep.title}
                  meta={ep.kicker}
                  description={ep.description}
                >
                  <div className="ep-card__img">
                    <img src={ep.img} alt={ep.title} loading="lazy" />
                  </div>
                  {(ep.parts || [{ label: null, spotify: ep.spotify, ivoox: ep.ivoox, fountain: ep.fountain }]).map((part, i) => (
                    <div className={part.label ? 'ep-card__part' : ''} key={part.label || i}>
                      {part.label && <span className="ep-card__part-label">{part.label}</span>}
                      <div className="ep-card__platforms">
                        <Button variant="quiet" size="sm" href={part.spotify} target="_blank" rel="noopener noreferrer">Spotify</Button>
                        <Button variant="quiet" size="sm" href={part.ivoox} target="_blank" rel="noopener noreferrer">iVoox</Button>
                        <Button variant="quiet" size="sm" href={part.fountain} target="_blank" rel="noopener noreferrer">Fountain.fm</Button>
                      </div>
                    </div>
                  ))}
                  <a className="ep-card__guidelink" href={ep.guideHref} target="_blank" rel="noopener noreferrer">📖 Ver guía de viaje →</a>
                </Card>
              ))}
            </div>

            <div className="more-episodes">
              <p className="more-episodes__label">Todo el catálogo · {MORE_EPISODES.length + FEATURED_EPISODES.reduce((n, ep) => n + (ep.parts ? ep.parts.length : 1), 0)} episodios publicados</p>
              <ul className="ep-list">
                {MORE_EPISODES.map(ep => (
                  <li className="ep-row" key={ep.id}>
                    <div className="ep-row__main">
                      <span className="ep-row__category">{ep.category}</span>
                      <h4 className="ep-row__title">{ep.title}</h4>
                    </div>
                    <div className="ep-row__actions">
                      <div className="ep-row__platforms">
                        <Button variant="quiet" size="sm" href={ep.spotify} target="_blank" rel="noopener noreferrer">Spotify</Button>
                        <Button variant="quiet" size="sm" href={ep.ivoox} target="_blank" rel="noopener noreferrer">iVoox</Button>
                        <Button variant="quiet" size="sm" href={ep.fountain} target="_blank" rel="noopener noreferrer">Fountain.fm</Button>
                      </div>
                      <span className="ep-row__guide-soon">Pronto publicaremos la guía para este episodio</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      );
    }

    // ── Guías ────────────────────────────────────────────────────────────────
    function Guias() {
      return (
        <section className="section--alt" id="guias">
          <div className="inner">
            <SectionHeader
              tag="Guías de viaje"
              title="La guía completa de<br><em>cada episodio</em>"
              lead="Transporte, alojamiento y el circuito día a día — todo lo que recorrimos en el episodio, listo para que lo repitas."
            />
            <div className="grid-3">
              {FEATURED_EPISODES.filter((ep, i, arr) => arr.findIndex(e => e.guideHref === ep.guideHref) === i).map(ep => (
                <Card
                  key={ep.id}
                  type="Guía completa"
                  typeColor={ep.typeColor}
                  title={ep.guideTitle || ep.title}
                  description={ep.guideDescription}
                  links={ep.guideTags}
                  href={ep.guideHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="ep-card__img" style={{ marginTop: '.5rem' }}>
                    <img src={ep.img} alt={ep.title} loading="lazy" />
                  </div>
                </Card>
              ))}
            </div>

            <div className="resources">
              <p className="resources__label">Recursos para planear tu viaje</p>
              <div className="resources__links">
                <Button variant="ghost" size="sm" href="https://www.booking.com/" target="_blank" rel="noopener noreferrer">Booking.com</Button>
                <Button variant="ghost" size="sm" href="https://www.skyscanner.net/" target="_blank" rel="noopener noreferrer">Skyscanner</Button>
                <Button variant="ghost" size="sm" href="https://www.getyourguide.com/" target="_blank" rel="noopener noreferrer">GetYourGuide</Button>
                <Button variant="ghost" size="sm" href="https://www.airbnb.com/" target="_blank" rel="noopener noreferrer">Airbnb</Button>
              </div>
            </div>
          </div>
        </section>
      );
    }

    // ── Redes ────────────────────────────────────────────────────────────────
    function Redes() {
      return (
        <section className="section" id="redes">
          <div className="inner">
            <SectionHeader
              align="center"
              tag="Síguenos"
              title="El viaje sigue<br><em>entre episodios</em>"
              lead="Adelantos, fotos del circuito y el detrás de cámaras de cada grabación."
            />
            <div className="social-row">
              {SOCIALS.map(s => (
                <Button key={s.label} variant="ghost" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</Button>
              ))}
            </div>
          </div>
        </section>
      );
    }

    // ── Newsletter ───────────────────────────────────────────────────────────
    // El formulario lo sirve Hostinger Reach; su ID va en assets/eps-config.js.
    // Mientras no haya ID, la sección no se muestra.
    function Newsletter() {
      const caja = useRef(null);
      useEffect(() => {
        if (EPS.montarNewsletter) EPS.montarNewsletter(caja.current, 'portada');
      }, []);
      if (!EPS.reachFormPortada) return null;
      return (
        <section className="section" id="newsletter">
          <div className="inner newsletter">
            <SectionHeader
              align="center"
              tag="Newsletter"
              title="El viaje sigue<br><em>en tu correo</em>"
              lead="Una vez al mes y con cada episodio nuevo: la guía del mes, los festivales que vienen y una canción para el camino."
            />
            <div className="newsletter__form" ref={caja} />
            <p className="form__note newsletter__nota">
              Te llegará un correo para confirmar la suscripción. Sin spam: puedes darte de baja cuando quieras.
              {' '}Más detalles en nuestra <a href="./legal/privacidad.html">política de privacidad</a>.
            </p>
          </div>
        </section>
      );
    }

    // ── Contacto ─────────────────────────────────────────────────────────────
    function Contacto() {
      const [form, setForm] = useState({ nombre: '', email: '', motivo: 'Colaboración', mensaje: '' });
      const [sent, setSent] = useState(false);
      const [copied, setCopied] = useState(false);
      const [estado, setEstado] = useState('formulario'); // formulario · enviando · enviado

      function handleChange(e) {
        const { name, value } = e.target;
        setForm(f => ({ ...f, [name]: value }));
      }

      const subject = `[${form.motivo}] Contacto desde la web — ${form.nombre}`;
      const body = `${form.mensaje}\n\n—\n${form.nombre}\n${form.email}`;
      const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      function mostrarRespaldo() {
        // Pintamos la confirmación + el mensaje copiable ANTES de tocar
        // mailto:. Algunos navegadores interrumpen el JS en plena ejecución
        // al disparar el selector de app externa, así que si mailto: no
        // hace nada (o corta la función a la mitad), el respaldo ya quedó
        // visible de todas formas.
        setEstado('formulario');
        setCopied(false);
        setSent(true);
        setTimeout(() => { window.location.href = mailtoHref; }, 0);
      }

      function handleSubmit(e) {
        e.preventDefault();
        if (!EPS.contactoEndpoint) { mostrarRespaldo(); return; }
        // Con el script del servidor activo, el mensaje llega directo al
        // correo; si el servidor falla, caemos al respaldo de siempre.
        setEstado('enviando');
        const datos = new FormData(e.target);
        fetch(EPS.contactoEndpoint, { method: 'POST', body: datos, headers: { 'Accept': 'application/json' } })
          .then(r => r.json().then(j => ({ ok: r.ok && j.ok })))
          .then(({ ok }) => { if (ok) setEstado('enviado'); else mostrarRespaldo(); })
          .catch(() => mostrarRespaldo());
      }

      function handleCopy() {
        const text = `Para: ${CONTACT_EMAIL}\nAsunto: ${subject}\n\n${body}`;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(() => setCopied(true)).catch(() => setCopied(false));
        }
      }

      return (
        <section className="section--alt" id="contacto">
          <div className="inner">
            <SectionHeader
              tag="Contacto"
              title="Hablemos de tu<br><em>próximo viaje sonoro</em>"
              lead="Colaboraciones, prensa, auspicios o una idea para el próximo episodio — escríbenos."
            />

            {estado === 'enviado' ? (
              <div className="form-sent">
                <p className="form-sent__title">Mensaje enviado. ¡Gracias!</p>
                <p className="form-sent__lead">Te respondemos a <strong>{form.email}</strong> lo antes posible.</p>
                <div className="form-sent__actions">
                  <Button variant="quiet" onClick={() => { setEstado('formulario'); setForm({ nombre: '', email: '', motivo: 'Colaboración', mensaje: '' }); }}>← Escribir otro mensaje</Button>
                </div>
              </div>
            ) : sent ? (
              <div className="form-sent">
                <p className="form-sent__title">¿No se abrió tu correo?</p>
                <p className="form-sent__lead">
                  No pasa nada — copia el mensaje y envíalo a <strong>{CONTACT_EMAIL}</strong> desde donde prefieras.
                </p>
                <pre className="form-sent__preview">{`Para: ${CONTACT_EMAIL}\nAsunto: ${subject}\n\n${body}`}</pre>
                <div className="form-sent__actions">
                  <Button variant="primary" onClick={handleCopy}>{copied ? '✓ Mensaje copiado' : 'Copiar mensaje'}</Button>
                  <Button variant="ghost" href={mailtoHref}>Intentar abrir correo de nuevo</Button>
                  <Button variant="quiet" onClick={() => setSent(false)}>← Volver al formulario</Button>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={handleSubmit}>
                <div className="form__row">
                  <label className="form__field">
                    <span className="form__label">Nombre</span>
                    <input className="form__input" type="text" name="nombre" required value={form.nombre} onChange={handleChange} />
                  </label>
                  <label className="form__field">
                    <span className="form__label">Email</span>
                    <input className="form__input" type="email" name="email" required value={form.email} onChange={handleChange} />
                  </label>
                </div>
                <label className="form__field">
                  <span className="form__label">Motivo</span>
                  <select className="form__input" name="motivo" value={form.motivo} onChange={handleChange}>
                    <option>Colaboración</option>
                    <option>Prensa y medios</option>
                    <option>Auspicio o sponsoreo</option>
                    <option>Sugerencia de episodio</option>
                    <option>Otro</option>
                  </select>
                </label>
                <label className="form__field">
                  <span className="form__label">Mensaje</span>
                  <textarea className="form__input form__textarea" name="mensaje" rows="5" required value={form.mensaje} onChange={handleChange} />
                </label>
                {/* Campo trampa: las personas no lo ven; los robots lo rellenan */}
                <label className="form__trampa" aria-hidden="true">
                  Sitio web <input type="text" name="sitio_web" tabIndex="-1" autoComplete="off" />
                </label>
                <Button variant="primary" size="lg" type="submit" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}</Button>
                <p className="form__note">
                  {EPS.contactoEndpoint
                    ? 'Tu mensaje llega directo a nuestro correo. Si algo falla, te lo dejamos listo para copiar.'
                    : `Al enviar intentamos abrir tu cliente de correo, dirigido a ${CONTACT_EMAIL}. Si no tienes uno configurado, te dejamos el mensaje listo para copiar.`}
                  {' '}Al escribirnos aceptas nuestra <a href="./legal/privacidad.html">política de privacidad</a>.
                </p>
              </form>
            )}
          </div>
        </section>
      );
    }

    // ── Footer ───────────────────────────────────────────────────────────────
    function Footer() {
      return (
        <footer className="footer">
          <img src="./assets/logo-white.png" alt="El Pasaporte Sinfónico" />
          <p className="footer__tag">El podcast donde la música viaja</p>
          <div className="footer__links">
            {NAV_LINKS.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
            {SOCIALS.map(s => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
          </div>
          <p className="footer__copy">© 2026 El Pasaporte Sinfónico · Turismo sonoro y regenerativo</p>
          <p className="footer__legal">
            <a href="./legal/privacidad.html">Privacidad</a>
            {' · '}
            <a href="./legal/cookies.html">Cookies</a>
            {EPS.gaId ? <>{' · '}<a href="#" onClick={e => { e.preventDefault(); if (EPS.preferenciasCookies) EPS.preferenciasCookies(); }}>Preferencias de cookies</a></> : null}
          </p>
        </footer>
      );
    }

    // ── PhotoStrip ───────────────────────────────────────────────────────────
    function PhotoStrip({ src, alt, text }) {
      return (
        <div className="photo-strip">
          <img src={src} alt={alt} loading="lazy" />
          <div className="photo-strip__overlay">
            <p className="photo-strip__text" dangerouslySetInnerHTML={{ __html: text }} />
          </div>
        </div>
      );
    }

    // ── App ──────────────────────────────────────────────────────────────────
    function App() {
      return (
        <>
          <Nav />
          <Hero />
          <Manifiesto />
          <PhotoStrip
            src="https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?auto=format&fit=crop&w=1920&q=80"
            alt="Mapa vintage de viaje"
            text="Porque la mejor manera de entender un género es <em>visitando la ciudad que lo inventó.</em>"
          />
          <Episodios />
          <PhotoStrip
            src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1920&q=80"
            alt="Concierto en vivo"
            text="Escucha el episodio, sigue la guía y <em>planea tu propio circuito sonoro.</em>"
          />
          <Guias />
          <Redes />
          <Newsletter />
          <Contacto />
          <Footer />
        </>
      );
    }

    // Montamos en #app y no en #root: el paquete del sistema de diseño trae una
    // página de demostración que intenta pintarse en #root al cargarse.
    ReactDOM.createRoot(document.getElementById('app')).render(<App />);
  
