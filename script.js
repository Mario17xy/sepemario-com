(() => {
  const TRANSLATIONS = {
    it: {
      nav_services: "Servizi",
      nav_projects: "Progetti",
      nav_method: "Metodo",
      nav_about: "Chi Sono",
      nav_contact: "Contatti",
      nav_cta: "Contattami",
      hero_eyebrow: "Napoli · Digital & Tourism Strategy",
      hero_title: "Elevo l'immagine web di aziende, location e <em>realtà turistiche</em>.",
      hero_sub: "Aiuto strutture ricettive, location per eventi, agenzie di viaggi e imprese a trasformare siti datati e canali social disallineati in una presenza digitale credibile, veloce e orientata alla conversione.",
      hero_cta_1: "Richiedi una consulenza",
      hero_cta_2: "Esplora i progetti",
      hero_meta_1: "Operativo a Napoli, in tutta Italia e da remoto",
      hero_meta_2: "Italiano · Español · English",
      dossier_label: "Digital & Tourism<br>Advisory",
      stat_1: "Anni in sviluppo web, WordPress & SEO/SEM",
      stat_2: "Diploma ITS Academy OLTA (V livello EQF)",
      stat_3: "Iscritti nella community gestita su Facebook",
      stat_4: "Tech, Social Media, Google Tools & AI (Gemini, Claude)",
      dossier_foot: "<strong>Focus attuale:</strong> aggiornamento <em>unal.it</em> &amp; progettazione piattaforma online per agenzia di viaggi (Valedan Tour) · sviluppo <em>Tilthub.app</em>.",
      tr_eyebrow: "Il Valore dell'Immagine Web",
      tr_heading: "Il cliente ti giudica online prima ancora di scriverti.",
      tab_before: "Situazione frequente",
      tab_after: "Dopo l'intervento",
      tr_before_quote: "«Dal vivo la struttura è impeccabile, ma il sito non trasmette il suo vero valore.»",
      tr_before_summary: "Molte location, hotel e agenzie perdono contatti ad alto budget nei primi 5 secondi di navigazione da smartphone a causa di siti lenti, obsoleti o senza un percorso chiaro verso la richiesta di preventivo.",
      tr_before_items: [
        "Design datato o non ottimizzato per mobile, che abbassa la percezione del prezzo che puoi chiedere.",
        "Scarsa visibilità su Google per ricerche locali e di settore, lasciando spazio ai competitor.",
        "Profili social e scheda Google scollegati dal sito, senza una narrazione coerente né inviti all'azione chiari."
      ],
      tr_after_quote: "«Un'identità digitale curata che trasforma i visitatori in richieste qualificate.»",
      tr_after_summary: "Ogni punto di contatto — sito web, Google e social — comunica autorevolezza, velocità e chiarezza, rendendo immediato il passo dalla scoperta al contatto diretto.",
      tr_after_items: [
        "Immagine editoriale contemporanea, veloce e impeccabile su smartphone, all'altezza del servizio reale.",
        "Architettura SEO pulita, dati strutturati ed ecosistema Google configurato per intercettare ricerche mirate.",
        "Percorso di conversione lineare con call-to-action chiare su e-mail e canali social coordinati."
      ],
      srv_eyebrow: "Servizi & Competenze",
      srv_heading: "Un unico interlocutore tecnico e strategico.",
      srv_lead: "Unisco sviluppo web, marketing digitale, Social Media Management e strumenti AI per costruire ecosistemi digitali puliti, veloci e facili da gestire.",
      srv_1_t: "Analisi & Restyling Presenza Web",
      srv_1_s: "WordPress · HTML/CSS/JS · PHP/MySQL",
      srv_1_d: "Analisi approfondita dello stato attuale del sito, riprogettazione grafica ed editoriale orientata alla conversione, ottimizzazione mobile, velocità e chiarezza dell'offerta.",
      srv_2_t: "SEO, SEM & Ecosistema Google",
      srv_2_s: "Ricerca Organica · Google Tools",
      srv_2_d: "Ottimizzazione SEO on-page e off-page, impostazione campagne SEM e configurazione completa degli strumenti Google e Google Workspace per farti trovare dai clienti giusti.",
      srv_3_t: "Social Media & Community Management",
      srv_3_s: "Social Strategy · Community 28.000+",
      srv_3_d: "Gestione strategica dei canali social, calendario editoriale coerente con il posizionamento del brand e crescita di community digitali attive su Facebook, Instagram e Discord.",
      srv_4_t: "Turismo, OLTA & Workflow AI",
      srv_4_s: "Hospitality · Gemini · Claude",
      srv_4_d: "Strategie digitali verticali per agenzie di viaggi, strutture ricettive e location per eventi (formazione ITS OLTA), potenziate da flussi operativi con Google AI (Gemini) e Claude.",
      prj_eyebrow: "Progetti & Esperienze Concrete",
      prj_heading: "Lavori reali tra turismo, web e imprenditoria.",
      prj_lead: "Nessun mockup teorico: progetti attualmente attivi, piattaforme in sviluppo ed esperienze imprenditoriali sul campo.",
      prj_1_c: "Restyling Web · Turismo",
      prj_1_d: "Aggiornamento tecnico, strutturale e contenutistico del portale unal.it per migliorarne fruibilità, presentazione e affidabilità digitale nell'ambito della collaborazione continuativa con Valedan Tour.",
      prj_2_c: "Piattaforma Digitale · OLTA",
      prj_2_n: "Piattaforma Online Agenzia Viaggi",
      prj_2_d: "Progettazione architetturale e funzionale di una piattaforma web dedicata per digitalizzare l'offerta, la gestione e la promozione online dei servizi dell'agenzia di viaggi Valedan Tour.",
      prj_3_c: "Web App Proprietaria · Gaming",
      prj_3_d: "Ideazione e sviluppo autonomo di una piattaforma dedicata ai tornei eSports competitivi gratuiti con community Discord integrata e sistema premi in Gift Card ufficiali.",
      prj_4_c: "Co-Fondatore & Tech Lead",
      prj_4_d: "Uno dei 4 soci fondatori di un eSports Bar a Napoli dotato di 16 postazioni PC gaming, 10 console e area bar con giochi da tavolo. Responsabile dell'intero comparto tecnologico, sia hardware sia online.",
      prj_visit: "Visita il sito →",
      prj_in_dev: "In progettazione",
      mth_eyebrow: "Come Lavoro",
      mth_heading: "Un percorso chiaro, senza gergo inutile.",
      mth_lead: "Tre fasi lineari per portare la tua presenza online al livello che la tua attività merita.",
      mth_1_t: "Analisi & Diagnosi",
      mth_1_d: "Analizzo il tuo sito attuale, la resa su mobile, il posizionamento su Google e la coerenza dei tuoi profili social per individuare subito dove stai perdendo credibilità o contatti.",
      mth_2_t: "Strategia & Restyling",
      mth_2_d: "Definiamo struttura, messaggio, tono visivo e priorità di conversione: ogni pagina è costruita per rispondere alle domande reali del cliente e portarlo a contattarti.",
      mth_3_t: "Sviluppo, SEO & Crescita",
      mth_3_d: "Metto online il nuovo sito ottimizzato per Google, allineo gli strumenti digitali e i social media e imposto workflow AI agili per mantenere la tua presenza sempre aggiornata.",
      abt_eyebrow: "Chi Sono",
      abt_heading: "Competenze informatiche, visione imprenditoriale e cultura del turismo.",
      abt_p1: "Sono un professionista tech a 360° nato nel mondo della programmazione e dello sviluppo web (attivo dal 2014) e specializzato oggi nel marketing digitale per il settore turistico (OLTA) e nel miglioramento dell'immagine online.",
      abt_p2: "Aver co-fondato un'impresa fisica e digitale (Kritic S.r.l.), gestito una community Facebook da oltre 28.000 iscritti (Mercatocampania) e affiancato studenti in un percorso PCTO sulle startup mi permette di parlare la stessa lingua sia degli imprenditori sia degli sviluppatori.",
      cred_1: "Tecnico Superiore Strategie Avanzate per OLTA (EQF 5 · 104/110)",
      cred_2: "Formatore / Tutor Digitale PCTO sulle Startup",
      cred_3: "Certificazione Lingua Spagnola Livello B1 (A · 93%)",
      cred_4: "Corso \"Crescere in Digitale\" (Digitalizzazione PMI)",
      cred_5: "Diploma di Perito Tecnico Informatico",
      abt_stack: "<strong>Stack &amp; Strumenti:</strong> WordPress · HTML · CSS · JavaScript · PHP · MySQL · SEO/SEM · Google AI (Gemini) · Claude (Anthropic) · Google Workspace &amp; Suite Google · Social Media Management · Microsoft Office.",
      cnt_eyebrow: "Contatti Diretti",
      cnt_heading: "Parliamo del tuo sito e della tua presenza online.",
      cnt_lead: "Inviami il link del tuo sito attuale: ti rispondo via e-mail con una valutazione chiara e concreta sui primi interventi ad alto impatto per migliorare la tua immagine sul web.",
      cnt_loc_lbl: "Base Operativa",
      cnt_loc_val: "Napoli, Italia · Remoto",
      form_title: "Scrivimi per il tuo progetto",
      form_sub: "Compila il modulo qui sotto: la richiesta viene inviata direttamente alla mia e-mail e ti rispondo entro 24 ore.",
      lbl_name: "Nome o Attività *",
      lbl_email: "La tua E-mail *",
      lbl_sector: "Settore",
      lbl_url: "Sito web o social (facoltativo)",
      lbl_goal: "Obiettivo principale",
      opt_1: "Location Matrimoni / Eventi",
      opt_2: "Hotel / B&B / Ospitalità",
      opt_3: "Agenzia Viaggi / Turismo",
      opt_4: "Azienda / PMI / Professionista",
      lbl_privacy: 'Ho letto la <a href="/privacy" target="_blank" rel="noopener">Privacy &amp; Cookie Policy</a> e acconsento al trattamento dei dati per ricevere risposta alla mia richiesta.',
      btn_submit: "Invia richiesta",
      btn_sending: "Invio in corso...",
      footer_copy: "© 2026 Mario Sepe · Digital & Tourism Strategy · Napoli, Italia",
      footer_privacy: "Privacy & Cookie Policy",
      err_name: "Inserisci il tuo nome o il nome della tua attività.",
      err_email: "Inserisci un indirizzo e-mail valido per poterti rispondere.",
      err_privacy: "Spunta la casella sulla Privacy Policy prima di inviare.",
      msg_sent: "Richiesta inviata con successo! Ti risponderò via e-mail al più presto.",
      msg_error: "Si è verificato un errore temporaneo. Puoi scrivermi direttamente a info@sepemario.com."
    },
    en: {
      nav_services: "Services",
      nav_projects: "Projects",
      nav_method: "Process",
      nav_about: "About",
      nav_contact: "Contact",
      nav_cta: "Get in Touch",
      hero_eyebrow: "Naples, Italy · Digital & Tourism Strategy",
      hero_title: "Elevating the web presence of brands, venues, and <em>hospitality leaders</em>.",
      hero_sub: "I help hotels, wedding venues, travel agencies, and SMBs transform outdated websites and fragmented social channels into a sharp, credible digital presence built to convert clients.",
      hero_cta_1: "Request a consultation",
      hero_cta_2: "Explore selected work",
      hero_meta_1: "Based in Naples · Working across Italy & Remote",
      hero_meta_2: "Italian · Spanish · English",
      dossier_label: "Digital & Tourism<br>Advisory",
      stat_1: "Years in web development, WordPress & SEO/SEM",
      stat_2: "Higher Technical Diploma in OLTA (EQF 5)",
      stat_3: "Members in the managed Facebook community",
      stat_4: "Tech, Social Media, Google Suite & AI (Gemini, Claude)",
      dossier_foot: "<strong>Current focus:</strong> modernized <em>unal.it</em> &amp; designing a bespoke travel agency online platform (Valedan Tour) · building <em>Tilthub.app</em>.",
      tr_eyebrow: "Why Web Image Matters",
      tr_heading: "Clients judge your brand online before they ever contact you.",
      tab_before: "Common bottleneck",
      tab_after: "After repositioning",
      tr_before_quote: "«Your real-world experience is exceptional, yet your website undersells its value.»",
      tr_before_summary: "Many venues, hotels, and travel agencies lose high-value inquiries within the first 5 seconds on mobile due to slow layouts, dated design, or unclear contact paths.",
      tr_before_items: [
        "Outdated or clumsy mobile layout that quietly caps the prices you can command.",
        "Weak Google visibility on local and industry searches, handing demand to competitors.",
        "Disconnected social channels and Google listing with no cohesive narrative or clear CTA."
      ],
      tr_after_quote: "«A refined digital presence that turns first impressions into qualified inquiries.»",
      tr_after_summary: "Every touchpoint—website, Google search, and social media—projects clarity, speed, and credibility, making it effortless for prospects to reach out.",
      tr_after_items: [
        "Contemporary editorial design that loads fast and looks effortless on every smartphone.",
        "Clean SEO structure, Schema.org markup, and Google tools configured for qualified discovery.",
        "Frictionless conversion journey connecting email inquiries and aligned social channels."
      ],
      srv_eyebrow: "Services & Capabilities",
      srv_heading: "One strategic and technical partner.",
      srv_lead: "Combining web development, SEO/SEM, Social Media Management, and modern AI workflows to deliver clean, maintainable digital ecosystems.",
      srv_1_t: "Website Review & Restyling",
      srv_1_s: "WordPress · HTML/CSS/JS · PHP/MySQL",
      srv_1_d: "Full diagnostic of your current website, editorial & visual redesign focused on conversion, mobile UX refinement, speed optimization, and offer clarity.",
      srv_2_t: "SEO, SEM & Google Ecosystem",
      srv_2_s: "Organic Search · Google Suite",
      srv_2_d: "On-page and off-page SEO optimization, SEM setup, and end-to-end configuration of Google tools and Google Workspace so ideal clients find you first.",
      srv_3_t: "Social Media & Community Management",
      srv_3_s: "Social Strategy · 28,000+ Community",
      srv_3_d: "Strategic social channel management, cohesive brand storytelling, and active digital community building across Facebook, Instagram, and Discord.",
      srv_4_t: "Tourism, OLTA & AI Workflows",
      srv_4_s: "Hospitality · Gemini · Claude",
      srv_4_d: "Specialized digital strategies for travel agencies, hotels, and event venues (ITS OLTA training), accelerated with Google AI (Gemini) and Claude workflows.",
      prj_eyebrow: "Selected Work & Ventures",
      prj_heading: "Real projects across tourism, web, and startups.",
      prj_lead: "No theoretical mockups—active client collaborations, proprietary web apps in development, and hands-on founder experience.",
      prj_1_c: "Web Modernization · Tourism",
      prj_1_d: "Technical, structural, and content upgrade of the unal.it web portal to strengthen usability, digital credibility, and brand presentation for Valedan Tour.",
      prj_2_c: "Digital Platform · OLTA",
      prj_2_n: "Travel Agency Online Platform",
      prj_2_d: "Architecting a bespoke online web platform to digitalize travel offers, service organization, and online customer engagement for Valedan Tour.",
      prj_3_c: "Proprietary Web App · Gaming",
      prj_3_d: "Independently designing and building a platform for free competitive eSports tournaments with an integrated Discord community and official Gift Card rewards.",
      prj_4_c: "Co-Founder & Head of Tech",
      prj_4_d: "One of 4 co-founders of an eSports Bar in Naples featuring 16 gaming PCs, 10 consoles, and a board-game lounge. Owned the full hardware and online tech stack.",
      prj_visit: "Visit website →",
      prj_in_dev: "In design",
      mth_eyebrow: "Process",
      mth_heading: "A clear 3-step roadmap, zero fluff.",
      mth_lead: "Three focused stages to bring your online presence up to the standard of your business.",
      mth_1_t: "Analysis & Diagnosis",
      mth_1_d: "I review your current site, mobile experience, Google footprint, and social consistency to pinpoint exactly where credibility or leads are leaking.",
      mth_2_t: "Strategy & Redesign",
      mth_2_d: "We shape structure, messaging, visual tone, and conversion priorities so every section answers real buyer questions and invites direct contact.",
      mth_3_t: "Build, SEO & Growth",
      mth_3_d: "I launch the refreshed site optimized for search, align your Google & social ecosystem, and put agile AI workflows in place for ongoing momentum.",
      abt_eyebrow: "About Me",
      abt_heading: "Engineering roots, founder mindset, and tourism expertise.",
      abt_p1: "I am a 360° tech specialist who started in programming and web development in 2014 and now specializes in digital strategy for tourism (OLTA) and elevating brands' web presence.",
      abt_p2: "Having co-founded a brick-and-mortar and digital venture (Kritic S.r.l.), grown a 28,000+ member Facebook community (Mercatocampania), and mentored high-school startup teams (PCTO), I bridge business goals and technical execution effortlessly.",
      cred_1: "Higher Technical Diploma in Advanced OLTA Strategies (EQF 5 · 104/110)",
      cred_2: "Digital Trainer & Startup Mentor (PCTO Program)",
      cred_3: "Spanish Level B1 Certification (Grade A · 93%)",
      cred_4: "\"Crescere in Digitale\" SMB Digitalization Program",
      cred_5: "High School Diploma in Computer Science & Programming",
      abt_stack: "<strong>Stack &amp; Tools:</strong> WordPress · HTML · CSS · JavaScript · PHP · MySQL · SEO/SEM · Google AI (Gemini) · Claude (Anthropic) · Google Workspace &amp; Google Tools · Social Media Management · Microsoft Office.",
      cnt_eyebrow: "Direct Contact",
      cnt_heading: "Let's upgrade your website and online presence.",
      cnt_lead: "Send me your current website link and I will reply via email with concrete, high-impact recommendations to elevate your brand online.",
      cnt_loc_lbl: "Location",
      cnt_loc_val: "Naples, Italy · Remote",
      form_title: "Tell me about your project",
      form_sub: "Fill out the form below: your inquiry goes straight to my inbox and I reply within 24 hours.",
      lbl_name: "Your Name or Business *",
      lbl_email: "Your Email *",
      lbl_sector: "Industry",
      lbl_url: "Current website or social (optional)",
      lbl_goal: "Primary goal",
      opt_1: "Wedding / Event Venue",
      opt_2: "Hotel / B&B / Hospitality",
      opt_3: "Travel Agency / Tourism",
      opt_4: "Company / SMB / Independent",
      lbl_privacy: 'I have read the <a href="/privacy" target="_blank" rel="noopener">Privacy &amp; Cookie Policy</a> and consent to the processing of my data to respond to my inquiry.',
      btn_submit: "Send inquiry",
      btn_sending: "Sending...",
      footer_copy: "© 2026 Mario Sepe · Digital & Tourism Strategy · Naples, Italy",
      footer_privacy: "Privacy & Cookie Policy",
      err_name: "Please enter your name or business name.",
      err_email: "Please enter a valid email address so I can reply.",
      err_privacy: "Please accept the Privacy Policy before submitting.",
      msg_sent: "Inquiry sent successfully! I will get back to you by email shortly.",
      msg_error: "Temporary error sending the form. Please email me directly at info@sepemario.com."
    },
    es: {
      nav_services: "Servicios",
      nav_projects: "Proyectos",
      nav_method: "Método",
      nav_about: "Sobre Mí",
      nav_contact: "Contacto",
      nav_cta: "Contáctame",
      hero_eyebrow: "Nápoles · Estrategia Digital y Turismo",
      hero_title: "Elevo la imagen web de empresas, hoteles y <em>marcas turísticas</em>.",
      hero_sub: "Ayudo a hoteles, espacios para eventos, agencias de viajes y pymes a transformar sitios antiguos y redes desconectadas en una presencia digital sólida, rápida y orientada a captar clientes.",
      hero_cta_1: "Solicitar una consulta",
      hero_cta_2: "Ver proyectos",
      hero_meta_1: "Con base en Nápoles · Remoto en toda Europa",
      hero_meta_2: "Italiano · Español · English",
      dossier_label: "Consultoría Digital<br>y Turismo",
      stat_1: "Años en desarrollo web, WordPress y SEO/SEM",
      stat_2: "Técnico Superior ITS OLTA (Nivel EQF 5)",
      stat_3: "Miembros en la comunidad gestionada en Facebook",
      stat_4: "Tech, Social Media, Google Tools e IA (Gemini, Claude)",
      dossier_foot: "<strong>Enfoque actual:</strong> actualización de <em>unal.it</em> y diseño de plataforma online para agencia de viajes (Valedan Tour) · desarrollo de <em>Tilthub.app</em>.",
      tr_eyebrow: "El Valor de la Imagen Web",
      tr_heading: "Tus clientes deciden si confiar en ti online antes de contactarte.",
      tab_before: "Situación habitual",
      tab_after: "Tras el rediseño",
      tr_before_quote: "«En persona el servicio es impecable, pero la web no refleja su verdadero nivel.»",
      tr_before_summary: "Muchos hoteles, fincas de eventos y agencias pierden clientes en los primeros 5 segundos desde el móvil por sitios lentos, anticuados o sin una vía clara de contacto.",
      tr_before_items: [
        "Diseño desactualizado o poco cuidado en móvil que reduce el valor percibido de tu oferta.",
        "Baja visibilidad en Google en búsquedas locales y del sector, cediendo clientes a la competencia.",
        "Redes sociales y perfil de Google desconectados del sitio, sin un mensaje coherente ni llamadas a la acción."
      ],
      tr_after_quote: "«Una presencia digital cuidada que convierte visitas en solicitudes reales.»",
      tr_after_summary: "Cada punto de contacto —web, Google y redes sociales— transmite confianza, rapidez y profesionalidad, facilitando el paso directo hacia la consulta o reserva.",
      tr_after_items: [
        "Estética editorial moderna, rápida e impecable en móvil, a la altura de tu servicio real.",
        "Arquitectura SEO limpia, datos estructurados y ecosistema Google configurado para atraer búsquedas clave.",
        "Recorrido de conversión directo hacia el correo electrónico y canales sociales alineados."
      ],
      srv_eyebrow: "Servicios y Especialidades",
      srv_heading: "Un único socio técnico y estratégico.",
      srv_lead: "Combino desarrollo web, SEO/SEM, Social Media Management e inteligencia artificial para crear ecosistemas digitales limpios y eficaces.",
      srv_1_t: "Análisis y Rediseño Web",
      srv_1_s: "WordPress · HTML/CSS/JS · PHP/MySQL",
      srv_1_d: "Diagnóstico completo de tu sitio actual, rediseño visual y estructural enfocado en conversión, experiencia móvil impecable y claridad de la propuesta.",
      srv_2_t: "SEO, SEM y Ecosistema Google",
      srv_2_s: "Posicionamiento · Herramientas Google",
      srv_2_d: "Optimización SEO on-page y off-page, estrategia SEM y configuración integral de Google Workspace y herramientas de Google para ganar visibilidad.",
      srv_3_t: "Social Media y Community Management",
      srv_3_s: "Estrategia Social · Comunidad 28.000+",
      srv_3_d: "Gestión estratégica de redes sociales, narrativa coherente con la marca y dinamización de comunidades activas en Facebook, Instagram y Discord.",
      srv_4_t: "Turismo, OLTA y Flujos con IA",
      srv_4_s: "Hospitality · Gemini · Claude",
      srv_4_d: "Estrategias digitales para agencias de viajes, hoteles y espacios de eventos (formación ITS OLTA), potenciadas con flujos de Google AI (Gemini) y Claude.",
      prj_eyebrow: "Proyectos y Experiencia Real",
      prj_heading: "Trabajo real entre turismo, web y emprendimiento.",
      prj_lead: "Sin mockups teóricos: proyectos en activo, plataformas en desarrollo y experiencia real como cofundador.",
      prj_1_c: "Actualización Web · Turismo",
      prj_1_d: "Renovación técnica, estructural y de contenidos del portal unal.it para reforzar la usabilidad y la presencia digital junto a Valedan Tour.",
      prj_2_c: "Plataforma Digital · OLTA",
      prj_2_n: "Plataforma Online Agencia de Viajes",
      prj_2_d: "Diseño funcional y arquitectónico de una plataforma web propia para digitalizar y promocionar online los servicios de la agencia Valedan Tour.",
      prj_3_c: "Web App Propia · Gaming",
      prj_3_d: "Desarrollo integral de una plataforma de torneos eSports competitivos gratuitos con comunidad Discord integrada y premios en Gift Cards oficiales.",
      prj_4_c: "Cofundador y Responsable Tech",
      prj_4_d: "Uno de los 4 cofundadores de un eSports Bar en Nápoles con 16 puestos PC, 10 consolas y zona bar con juegos de mesa. Dirección completa de hardware y canales online.",
      prj_visit: "Visitar sitio →",
      prj_in_dev: "En diseño",
      mth_eyebrow: "Cómo Trabajo",
      mth_heading: "Un proceso claro, sin tecnicismos innecesarios.",
      mth_lead: "Tres pasos directos para llevar tu presencia digital al nivel que tu negocio merece.",
      mth_1_t: "Análisis y Diagnóstico",
      mth_1_d: "Reviso tu sitio actual, su rendimiento en móvil, tu huella en Google y tus redes sociales para detectar exactamente dónde pierdes confianza o contactos.",
      mth_2_t: "Estrategia y Rediseño",
      mth_2_d: "Definimos arquitectura, mensaje, línea visual y puntos de conversión para responder a las dudas reales de tus clientes e invitarles a contactarte.",
      mth_3_t: "Desarrollo, SEO y Crecimiento",
      mth_3_d: "Publico la nueva web optimizada para buscadores, alineo tu ecosistema Google y redes sociales e integro flujos con IA para mantenerla siempre al día.",
      abt_eyebrow: "Sobre Mí",
      abt_heading: "Base informática, visión emprendedora y cultura turística.",
      abt_p1: "Soy un profesional tech 360° con origen en la programación y el desarrollo web desde 2014, especializado hoy en marketing digital turístico (OLTA) y mejora de la imagen web.",
      abt_p2: "Haber cofundado un negocio físico y digital (Kritic S.r.l.), gestionado una comunidad de más de 28.000 miembros en Facebook (Mercatocampania) y formado estudiantes en startups (PCTO) me permite unir visión comercial y ejecución técnica.",
      cred_1: "Técnico Superior en Estrategias Avanzadas para OLTA (EQF 5 · 104/110)",
      cred_2: "Formador / Tutor Digital en Programa PCTO de Startups",
      cred_3: "Certificado de Español Nivel B1 (Calificación A · 93%)",
      cred_4: "Curso \"Crescere in Digitale\" (Digitalización de Pymes)",
      cred_5: "Técnico Informático (C, C++, HTML, PHP, MySQL)",
      abt_stack: "<strong>Stack y Herramientas:</strong> WordPress · HTML · CSS · JavaScript · PHP · MySQL · SEO/SEM · Google AI (Gemini) · Claude (Anthropic) · Google Workspace y Suite Google · Social Media Management · Microsoft Office.",
      cnt_eyebrow: "Contacto Directo",
      cnt_heading: "Hablemos de tu web y tu presencia online.",
      cnt_lead: "Envíame el enlace de tu sitio actual y te responderé por correo electrónico con una valoración concreta sobre las mejoras de mayor impacto para tu imagen digital.",
      cnt_loc_lbl: "Ubicación",
      cnt_loc_val: "Nápoles, Italia · Remoto",
      form_title: "Cuéntame sobre tu proyecto",
      form_sub: "Completa el formulario: tu solicitud llegará directamente a mi correo y te responderé en menos de 24 horas.",
      lbl_name: "Nombre o Empresa *",
      lbl_email: "Tu E-mail *",
      lbl_sector: "Sector",
      lbl_url: "Sitio web o red social (opcional)",
      lbl_goal: "Objetivo principal",
      opt_1: "Finca / Espacio para Eventos",
      opt_2: "Hotel / B&B / Alojamiento",
      opt_3: "Agencia de Viajes / Turismo",
      opt_4: "Empresa / Pyme / Profesional",
      lbl_privacy: 'He leído la <a href="/privacy" target="_blank" rel="noopener">Política de Privacidad y Cookies</a> y acepto el tratamiento de mis datos para recibir respuesta.',
      btn_submit: "Enviar solicitud",
      btn_sending: "Enviando...",
      footer_copy: "© 2026 Mario Sepe · Estrategia Digital y Turismo · Nápoles, Italia",
      footer_privacy: "Privacidad y Cookies",
      err_name: "Introduce tu nombre o el nombre de tu empresa.",
      err_email: "Introduce un correo electrónico válido para poder responderte.",
      err_privacy: "Marca la casilla de Política de Privacidad antes de enviar.",
      msg_sent: "¡Solicitud enviada con éxito! Te responderé por correo electrónico muy pronto.",
      msg_error: "Error temporal al enviar. Escríbeme directamente a info@sepemario.com."
    }
  };

  let currentLang = "it";
  let currentTab = "before";

  const langBtns = document.querySelectorAll(".lang-btn");
  const tabBtns = document.querySelectorAll(".tab-btn");
  const trQuote = document.getElementById("tr-quote");
  const trSummary = document.getElementById("tr-summary");
  const trList = document.getElementById("tr-list");

  function renderTransformPanel() {
    const t = TRANSLATIONS[currentLang];
    const isAfter = currentTab === "after";
    trQuote.textContent = isAfter ? t.tr_after_quote : t.tr_before_quote;
    trSummary.textContent = isAfter ? t.tr_after_summary : t.tr_before_summary;
    const items = isAfter ? t.tr_after_items : t.tr_before_items;
    trList.innerHTML = items
      .map(
        (txt, i) =>
          `<li><span class="t-marker ${isAfter ? "after" : ""}">0${i + 1}</span><span>${txt}</span></li>`
      )
      .join("");
  }

  const VALID_LANGS = new Set(["it", "en", "es"]);
  const LANG_STORAGE_KEY = "ms_preferred_lang";
  let userPickedLang = false;

  function applyLanguage(lang) {
    if (!VALID_LANGS.has(lang)) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    const t = TRANSLATIONS[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) {
        el.innerHTML = t[key];
      }
    });
    langBtns.forEach((b) => {
      const isActive = b.dataset.lang === lang;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });
    renderTransformPanel();
  }

  function detectInitialLanguage() {
    // 1. Explicit URL parameter (?lang=it|en|es) for direct links & testing
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get("lang") || "").toLowerCase();
      if (VALID_LANGS.has(urlLang)) {
        applyLanguage(urlLang);
        return;
      }
    } catch {}

    // 2. Manual preference saved previously by the visitor
    try {
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
      if (VALID_LANGS.has(savedLang)) {
        applyLanguage(savedLang);
        return;
      }
    } catch {}

    // 3. Keep Italian for search engine crawlers so SEO stays canonical
    if (/bot|crawler|spider|googlebot|bingbot/i.test(navigator.userAgent || "")) {
      return;
    }

    // 4. Geo-IP country detection via Vercel serverless endpoint (/api/lang)
    // Italy -> IT, Spain & Latin America -> ES, Rest of World -> EN
    fetch("/api/lang", { headers: { Accept: "application/json" } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!userPickedLang && data && VALID_LANGS.has(data.lang) && data.lang !== currentLang) {
          applyLanguage(data.lang);
        }
      })
      .catch(() => {
        // Fallback to browser language if offline / local file preview
        const navLang = (navigator.language || "").toLowerCase();
        if (!userPickedLang) {
          if (navLang.startsWith("es")) applyLanguage("es");
          else if (!navLang.startsWith("it")) applyLanguage("en");
        }
      });
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.dataset.lang;
      userPickedLang = true;
      applyLanguage(chosen);
      try {
        localStorage.setItem(LANG_STORAGE_KEY, chosen);
      } catch {}
    });
  });

  detectInitialLanguage();

  const transformPanel = document.getElementById("transform-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTab = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b.dataset.tab === currentTab;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (transformPanel && btn.id) {
        transformPanel.setAttribute("aria-labelledby", btn.id);
      }
      renderTransformPanel();
    });
  });

  // Mobile Menu
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Brand logo/name click -> smooth scroll to top
  const brandLockup = document.querySelector(".brand-lockup");
  if (brandLockup) {
    brandLockup.addEventListener("click", (e) => {
      e.preventDefault();
      if (navLinks && menuBtn) {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  }

  // Direct Email Form Submission via Vercel API (/api/contact -> Resend)
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("btn-submit-form");

  function setFeedback(text, kind) {
    feedback.textContent = text;
    feedback.className = "form-feedback" + (kind ? ` ${kind}` : "");
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const t = TRANSLATIONS[currentLang];
      const name = document.getElementById("client-name").value.trim();
      const email = document.getElementById("client-email").value.trim();
      const sectorEl = document.getElementById("client-sector");
      const sector = sectorEl.options[sectorEl.selectedIndex].text;
      const url = document.getElementById("client-url").value.trim() || "Non indicato";
      const message = document.getElementById("client-goal").value.trim() || "Richiesta informazioni / consulenza presenza web";
      const consent = document.getElementById("client-privacy").checked;
      const honey = form.querySelector('input[name="_honey"]').value;

      if (honey) return; // bot trap

      if (!name) {
        setFeedback(t.err_name, "error");
        document.getElementById("client-name").focus();
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        setFeedback(t.err_email, "error");
        document.getElementById("client-email").focus();
        return;
      }

      if (!consent) {
        setFeedback(t.err_privacy, "error");
        document.getElementById("client-privacy").focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = t.btn_sending;
      setFeedback("", "");

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            sector,
            url,
            message,
            privacy_consent: consent,
            lang: currentLang,
            _honey: honey
          })
        });

        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          setFeedback(t.msg_sent, "success");
          form.reset();
        } else {
          throw new Error(data.error || "Delivery failed");
        }
      } catch (err) {
        setFeedback(t.msg_error, "error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = TRANSLATIONS[currentLang].btn_submit;
      }
    });
  }

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();
