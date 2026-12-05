let menuVisible = false;
//Función que oculta o muestra el menu
function mostrarOcultarMenu(){
    if(menuVisible){
        document.getElementById("nav").classList ="";
        menuVisible = false;
    }else{
        document.getElementById("nav").classList ="responsive";
        menuVisible = true;
    }
}

function seleccionar(){
    //oculto el menu una vez que selecciono una opcion
    document.getElementById("nav").classList = "";
    menuVisible = false;
}
//Funcion que aplica las animaciones de las habilidades
function efectoHabilidades(){
    var skills = document.getElementById("skills");
    var distancia_skills = window.innerHeight - skills.getBoundingClientRect().top;
    if(distancia_skills >= 300){
        let habilidades = document.getElementsByClassName("progreso");
        habilidades[0].classList.add("herramientas");
        habilidades[1].classList.add("analitica");
        habilidades[2].classList.add("otrasherramientas");
        habilidades[3].classList.add("backlog");
        habilidades[4].classList.add("agile");
        habilidades[5].classList.add("stakeholders");
    }
}


//detecto el scrolling para aplicar la animacion de la barra de habilidades
window.onscroll = function(){
    efectoHabilidades();
};

//Fondo animado de particulas (red tecnologica), reutilizable en varias secciones
function iniciarFondoParticulas(idCanvas, idSeccion, opciones){
    const canvas = document.getElementById(idCanvas);
    const seccion = document.getElementById(idSeccion);
    if(!canvas || !seccion) return;
    const ctx = canvas.getContext("2d");
    const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const config = Object.assign({
        colores: ["#1CB698", "#1CE0B6", "#1C7BB6"],
        densidad: 9000, // px cuadrados por particula
        maxParticulas: 110,
        distanciaLinea: 130
    }, opciones || {});

    let ancho, alto, particulas;

    function crearParticulas(){
        const cantidad = Math.min(config.maxParticulas, Math.floor((ancho * alto) / config.densidad));
        particulas = Array.from({ length: cantidad }, function(){
            return {
                x: Math.random() * ancho,
                y: Math.random() * alto,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                r: Math.random() * 1.8 + 1,
                color: config.colores[Math.floor(Math.random() * config.colores.length)]
            };
        });
    }

    function ajustarTamano(){
        ancho = canvas.width = seccion.clientWidth;
        alto = canvas.height = seccion.clientHeight;
        crearParticulas();
    }

    function dibujar(){
        ctx.clearRect(0, 0, ancho, alto);

        for(let i = 0; i < particulas.length; i++){
            const p = particulas[i];
            p.x += p.vx;
            p.y += p.vy;
            if(p.x < 0 || p.x > ancho) p.vx *= -1;
            if(p.y < 0 || p.y > alto) p.vy *= -1;

            for(let j = i + 1; j < particulas.length; j++){
                const q = particulas[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if(dist < config.distanciaLinea){
                    ctx.strokeStyle = "rgba(28, 182, 152, " + (1 - dist / config.distanciaLinea) * 0.5 + ")";
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.stroke();
                }
            }
        }

        for(const p of particulas){
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }

        if(!prefiereMenosMovimiento){
            requestAnimationFrame(dibujar);
        }
    }

    window.addEventListener("resize", ajustarTamano);
    ajustarTamano();
    dibujar();
}

iniciarFondoParticulas("fondoParticulas", "inicio");
iniciarFondoParticulas("fondoParticulasContacto", "contacto", {
    densidad: 12000,
    maxParticulas: 90,
    distanciaLinea: 150
});

//Traducciones al ingles. El español siempre se toma del propio HTML.
const traducciones = {
    en: {
        "nav.inicio": "HOME",
        "nav.sobremi": "ABOUT ME",
        "nav.skills": "SKILLS",
        "nav.curriculum": "RESUME",
        "nav.portfolio": "PORTFOLIO",
        "nav.contacto": "CONTACT",

        "banner.subtitulo": "Full-Stack & AI Engineer | React · Node.js · TypeScript · Python · RAG",

        "sobremi.titulo": "About Me",
        "sobremi.bio": "<span>Hi, I'm Alex Santana.</span> Full-Stack and AI developer with experience since 2021 building production web platforms with React, TypeScript, Node.js, Python and PostgreSQL: real payments (Mercado Pago, PayPal), authentication and database-level security. I integrate AI models (Google Gemini, Groq, Claude) with automatic failover and RAG, and automate business workflows with n8n. I come from functional analysis and product management under Scrum, so I translate business requirements into technical solutions and communicate clearly with non-technical teams.",

        "personal.titulo": "Personal Information",
        "personal.telefono": "Phone",
        "personal.direccion": "Location",
        "personal.cargo": "Position",

        "intereses.titulo": "Interests",
        "intereses.juegos": "GAMES",
        "intereses.musica": "MUSIC",
        "intereses.viajar": "TRAVEL",
        "intereses.libros": "BOOKS",
        "intereses.fotos": "PHOTOS",
        "intereses.programar": "CODING",

        "cv.descargar": "Download CV",

        "skills.backlog": "Backlog Management",
        "skills.agile": "Agile Methodologies (Scrum / Kanban)",
        "skills.stakeholder": "Stakeholder Communication",
        "skills.ia.titulo": "AI Tools",
        "skills.ia.grupo1": "AI for Product / Development",
        "skills.ia.grupo2": "Generative AI (Video / Image)",
        "skills.ia.grupo3": "Automation",
        "skills.ia.grupo4": "AI Integrated in Product",
        "skills.ia.grupo5": "Development &amp; Version Control",
        "skills.ia.grupo6": "Data &amp; Infrastructure",

        "curriculum.titulo": "Resume",
        "curriculum.formacion.titulo": "Education & Certifications",
        "curriculum.experiencia.titulo": "Work Experience",

        "item.f1.h4": "AI Diploma Program",
        "item.f1.fecha": "In progress",
        "item.f1.p": "Applied training in Artificial Intelligence focused on the design and evolution of digital products.",
        "item.f2.fecha": "Course completed · final exam pending",
        "item.f2.p": "Design and optimization of prompts for AI models applied to products and processes.",
        "item.f3.fecha": "Mar 2026",
        "item.f3.p": "Professional certification in product management and prioritization under agile methodologies.",
        "item.f4.fecha": "Apr 2026",
        "item.f4.p": "Certification in software project leadership.",
        "item.f5.fecha": "Oct 2023",
        "item.f5.p": "Fundamentals of product management, prioritization and work with cross-functional teams.",
        "item.f6.h4": "Full Stack Developer (React, Node.js, Express, REST APIs)",
        "item.f6.p": "Intensive Full Stack development bootcamp: frontend with React and backend with Node.js, Express and REST APIs.",
        "item.f9.h4": "Artificial Intelligence for Project Leaders<i class=\"fa-solid fa-arrow-up-right-from-square\"></i>",
        "item.f9.fecha": "Jul 2026",
        "item.f9.p": "Course focused on applying Artificial Intelligence to project management and leadership.",
        "item.f10.fecha": "Jul 2026",
        "item.f10.p": "Applied Artificial Intelligence training program, delivered together with Microsoft Chile.",
        "item.f7.h4": "Data Analysis and Business Intelligence",
        "item.f7.p": "Data analysis and visualization for data-driven decision making.",
        "item.f11.h4": "Computer Science Engineering",
        "item.f8.h4": "Foreign Trade Engineering",
        "item.f8.p": "Training in foreign trade, analytical and management foundation.",

        "item.e2.h4": "Full-Stack Developer &amp; AI Engineer",
        "item.e2.fecha": "Dec 2024 - Present",
        "item.e2.p": "SaaS & applied AI development studio (primary focus). Full-stack architecture of production platforms (React, TypeScript, Node.js, Python, PostgreSQL/Supabase) with authentication, Row-Level Security, real payments (Mercado Pago, PayPal) and Chilean SII e-invoicing; multi-provider AI orchestration (Google Gemini, Groq, Claude) with automatic failover, RAG with semantic search and 24/7 workflows and conversational agents with n8n.",
        "item.e2b.h4": "Full-Stack Web Developer (Freelance · Part-Time)",
        "item.e2b.casa": "Independent Projects (alongside LPA Group)",
        "item.e2b.fecha": "Jan 2021 - Nov 2024",
        "item.e2b.p": "Part-time independent web development alongside my role at LPA Group and technical studies (UNAB / Academlo). End-to-end delivery of web applications, corporate catalog sites, REST APIs, SQL/NoSQL data modeling, direct client requirements gathering and early MVPs with payment integrations.",
        "item.e3.h4": "Functional Analyst (Product Owner functions)",
        "item.e3.fecha": "Feb 2021 - Nov 2024 · Full-Time",
        "item.e3.p": "Requirements gathering and analysis with stakeholders, backlog management and prioritization in coordination with the development team, definition of user stories and acceptance criteria, tracking via Jira and participation in agile ceremonies (Scrum).",
        "item.e4.h4": "Regional Manager",
        "item.e4.fecha": "Oct 2018 - Jan 2021",
        "item.e4.p": "Leadership of sales teams focused on meeting objectives, performance indicator tracking, client management and public/private bidding through Mercado Público.",
        "item.e5.h4": "Branch Manager",
        "item.e5.fecha": "Feb 2012 - Aug 2018",
        "item.e5.p": "Operational and commercial management of the branch, team coordination and fleet logistics for the mining and industrial sector, implementation of commercial strategies and management indicator control.",

        "portfolio.titulo1": "CURRENT PROJECTS",
        "portfolio.nombre1": "AI Audit Platform",
        "portfolio.titulo3": "OTHER PROJECTS",
        "portfolio.p1": "AI-powered audit funnel, web and WhatsApp agents, payments, electronic invoicing and an internal sales workspace.",
        "portfolio.p2": "Real Estate Management — Corporate website with property catalog and personalized advisory.",
        "portfolio.p3": "Digital memorials — Life legacies with photos, videos and family stories, forever.",
        "portfolio.p4": "Pet social network — Feed and reels, GPS walks, digital medical record and real-time SOS alerts.",
        "portfolio.p5": "Management software for local businesses — POS, QR digital menu and kitchen display system (KDS), with direct commission-free orders.",
        "portfolio.p6": "Own voice and code AI copilot — real-time spoken conversation, semantic memory (RAG) and multi-provider orchestration with failover (Groq, Gemini).",
        "portfolio.enDesarrollo": "Project in development",
        "portfolio.usoInterno": "Internal agent in production",
        "portfolio.sitio": "View site",
        "portfolio.caso": "View case study",
        "portfolio.mesa": "View AI War Room",
        "portfolio.titulo2": "HIGHLIGHTED EXPERIENCE",

        "logro.h1": "Full-Stack Development",
        "logro.p1": "Production platforms with React, TypeScript and Node.js: UI, serverless APIs, authentication and data model, end to end.",
        "logro.h2": "AI in Production",
        "logro.p2": "Multi-provider orchestration (Groq, Gemini, Claude) with automatic failover, RAG with embeddings and schema-validated outputs.",
        "logro.h3t": "Integrations &amp; APIs",
        "logro.p3": "REST APIs and signed webhooks: Mercado Pago, PayPal, WhatsApp Cloud API, Chilean electronic invoicing (SII) and transactional email.",
        "logro.h4t": "Security &amp; Data",
        "logro.p4": "Fixed a critical Row-Level Security bug in production, SSRF protection, Redis-backed rate limiting and secrets kept out of the code.",
        "logro.h5t": "Performance &amp; Technical SEO",
        "logro.p5": "SSR prerendering, structured data and sites ready for AI search engines (llms.txt).",
        "logro.h6t": "Automation",
        "logro.p6": "Business workflows with n8n and 24/7 conversational agents on web and WhatsApp, with handoff to a person.",
        "logro.h7t": "Product &amp; Requirements",
        "logro.p7": "User stories, acceptance criteria and backlog prioritization: turning business needs into technical solutions.",
        "logro.h8t": "Agile Methodologies",
        "logro.p8": "Scrum and Kanban with Jira, working alongside technical teams and business areas.",

        "contacto.titulo": "CONTACT",
        "contacto.nombre": "Your Name",
        "contacto.telefono": "Phone Number",
        "contacto.correo": "Email Address",
        "contacto.tema": "Subject",
        "contacto.mensaje": "Message",
        "contacto.enviar": "Send Message",
        "contacto.info.tel": "Contact: +56 9 7388 8336"
    }
};

//Guarda el contenido original en español antes de cualquier cambio de idioma
function inicializarI18n(){
    document.querySelectorAll("[data-i18n]").forEach(function(el){
        el.dataset.esHtml = el.innerHTML;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el){
        el.dataset.esPlaceholder = el.getAttribute("placeholder");
    });
}

function cambiarIdioma(idioma){
    document.querySelectorAll("[data-i18n]").forEach(function(el){
        const clave = el.getAttribute("data-i18n");
        if(idioma === "es"){
            el.innerHTML = el.dataset.esHtml;
        }else if(traducciones[idioma] && traducciones[idioma][clave] !== undefined){
            el.innerHTML = traducciones[idioma][clave];
        }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el){
        const clave = el.getAttribute("data-i18n-placeholder");
        if(idioma === "es"){
            el.setAttribute("placeholder", el.dataset.esPlaceholder);
        }else if(traducciones[idioma] && traducciones[idioma][clave] !== undefined){
            el.setAttribute("placeholder", traducciones[idioma][clave]);
        }
    });
    document.documentElement.lang = idioma;
    document.querySelectorAll(".lang-btn").forEach(function(btn){
        btn.classList.toggle("active", btn.dataset.lang === idioma);
    });
    localStorage.setItem("idiomaPortafolio", idioma);
}

//Envio del formulario de contacto via Formspree, sin recargar la pagina
function inicializarFormularioContacto(){
    const form = document.getElementById("formContacto");
    const mensaje = document.getElementById("mensajeContacto");
    if(!form || !mensaje) return;

    const idioma = function(){ return document.documentElement.lang === "en" ? "en" : "es"; };
    const textos = {
        es: { enviando: "Enviando...", ok: "¡Mensaje enviado! Te responderé pronto.", error: "No se pudo enviar. Intenta de nuevo o escríbeme directo a alexis.s.m@gmail.com" },
        en: { enviando: "Sending...", ok: "Message sent! I'll get back to you soon.", error: "Couldn't send it. Try again or email me directly at alexis.s.m@gmail.com" }
    };

    form.addEventListener("submit", function(evento){
        evento.preventDefault();
        const boton = form.querySelector("button[type=submit]");
        const t = textos[idioma()];

        mensaje.textContent = t.enviando;
        mensaje.className = "mensaje-contacto enviando";
        boton.disabled = true;

        fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { "Accept": "application/json" }
        }).then(function(respuesta){
            if(respuesta.ok){
                mensaje.textContent = t.ok;
                mensaje.className = "mensaje-contacto exito";
                form.reset();
            }else{
                mensaje.textContent = t.error;
                mensaje.className = "mensaje-contacto fallo";
            }
        }).catch(function(){
            mensaje.textContent = t.error;
            mensaje.className = "mensaje-contacto fallo";
        }).finally(function(){
            boton.disabled = false;
        });
    });
}

document.addEventListener("DOMContentLoaded", function(){
    inicializarI18n();
    inicializarFormularioContacto();
    document.querySelectorAll(".lang-btn").forEach(function(btn){
        btn.addEventListener("click", function(){
            cambiarIdioma(btn.dataset.lang);
        });
    });
    const idiomaGuardado = localStorage.getItem("idiomaPortafolio") || "es";
    cambiarIdioma(idiomaGuardado);
});