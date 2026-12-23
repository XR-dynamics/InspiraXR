/* =========================================================================
   InspiraXR — yacht page logic: header, language (EN/ES), reveal, video player.
   Spanish strings for this page are in YES below. Keys are the English text.
   ========================================================================= */
import { ES as SITE } from "./i18n.js";

const YES = {
"InspiraXR Yacht · Unreal Engine 5": "InspiraXR Yacht · Unreal Engine 5",
"Software": "Software", "Simulation": "Simulación", "Interior and VR": "Interior y RV", "Services": "Servicios",
"Immersive yacht experiences": "Experiencias inmersivas de yates",
"We rebuild your yacht from plans or CAD as a real-time experience. Clients drive it on a simulated ocean, walk its interior, change its finishes and take the helm in VR on Meta Quest, before the yacht is built.": "Reconstruimos tu yate a partir de planos o CAD como una experiencia en tiempo real. Tus clientes lo pilotan sobre un océano simulado, recorren su interior, cambian sus acabados y toman el timón en RV con Meta Quest, antes de que el yate esté construido.",
"Watch the software": "Ver el software", "Download brochure": "Descargar folleto",
"flybridge yacht in the demo": "yate con flybridge en la demo", "runs live, not pre-rendered": "funciona en vivo, no está pregrabado",
"VR helm with Link or Air Link": "timón en RV con Link o Air Link", "Desktop": "Escritorio", "keyboard controls": "controles de teclado",
"The software": "El software", "A drivable yacht, running live.": "Un yate pilotable, en tiempo real.",
"The InspiraXR Yacht application is built in Unreal Engine 5. Every frame is rendered live while you drive. The yacht is a true rigid body on a simulated sea, not a recorded animation, so the hull, the water and the instruments respond to what you do.": "La aplicación InspiraXR Yacht está creada en Unreal Engine 5. Cada fotograma se renderiza en vivo mientras pilotas. El yate es un cuerpo rígido real sobre un mar simulado, no una animación grabada, así que el casco, el agua y los instrumentos responden a lo que haces.",
"Run it on a desktop with keyboard controls, show it on a showroom screen, or put on a Meta Quest and sit at the helm.": "Úsala en un ordenador con controles de teclado, muéstrala en una pantalla de showroom o ponte unas Meta Quest y siéntate al timón.",
"Built from your plans or CAD": "Creada a partir de tus planos o CAD", "Your yacht, not a generic model.": "Tu yate, no un modelo genérico.",
"Live ocean and yacht physics": "Física del océano y del yate en vivo", "Buoyancy, drag, thrust, rudder and wind.": "Flotabilidad, resistencia, empuje, timón y viento.",
"One overview panel": "Un único panel de resumen", "Cameras, options and every system in one place.": "Cámaras, opciones y todos los sistemas en un solo lugar.",
"Desktop and VR in one application": "Escritorio y RV en una sola aplicación", "Switch to VR mode with the V key.": "Pasa al modo RV con la tecla V.",
"Software film, 90 seconds: driving, the overview panel, the tours and the hull.": "Vídeo del software, 90 segundos: pilotaje, panel de resumen, recorridos y casco.",
"How we build it": "Cómo lo construimos", "From plans to a yacht you can drive.": "De los planos a un yate que puedes pilotar.",
"Four stages, from your drawings to a build you can run on a PC, in a showroom or in VR.": "Cuatro etapas, desde tus planos hasta una versión que puedes ejecutar en un PC, en un showroom o en RV.",
"Plans and CAD": "Planos y CAD", "You send your plans or CAD model. We check what is needed for the hull, the interior and the systems.": "Nos envías tus planos o tu modelo CAD. Revisamos lo necesario para el casco, el interior y los sistemas.",
"Real-time 3D model": "Modelo 3D en tiempo real", "We rebuild the hull, decks and interior as a model made for Unreal Engine 5.": "Reconstruimos el casco, las cubiertas y el interior como un modelo hecho para Unreal Engine 5.",
"Finishes and options": "Acabados y opciones", "Hull colours, materials, glass tint, lighting and time of day are set up as live options.": "Los colores del casco, los materiales, el tinte de los cristales, la iluminación y la hora del día se configuran como opciones en vivo.",
"Simulation and VR": "Simulación y RV", "We add the ocean and yacht physics, the helm controls and the VR mode, then test it on your hardware.": "Añadimos la física del océano y del yate, los controles del timón y el modo RV, y lo probamos en tu equipo.",
"Real physics on a living ocean.": "Física real sobre un océano vivo.",
"Every frame runs live. The sea, the hull and the instruments all respond to how you drive.": "Cada fotograma se calcula en vivo. El mar, el casco y los instrumentos responden a cómo pilotas.",
"Ocean and hull": "Océano y casco", "Buoyancy along the hull and hydrodynamic drag. The yacht pitches, rolls and heels into turns, and the bow wave and wake grow with speed.": "Flotabilidad a lo largo del casco y resistencia hidrodinámica. El yate cabecea, balancea y escora en las curvas, y la ola de proa y la estela crecen con la velocidad.",
"Propulsion and steering": "Propulsión y gobierno", "Twin-screw thrust and a rudder. Throttle, steer, boost and all stop from the keyboard, with engine rpm shown for port and starboard.": "Empuje de doble hélice y timón. Acelera, gobierna, usa el impulso extra y detén todo desde el teclado, con las rpm de los motores de babor y estribor.",
"Gyroscopic stabiliser": "Estabilizador giroscópico", "A simulated marine gyro counters roll at anchor and underway. Switch it on and off from the overview panel and feel the difference in the swell.": "Un giroscopio marino simulado contrarresta el balanceo fondeado y en marcha. Actívalo y desactívalo desde el panel de resumen y siente la diferencia con el oleaje.",
"Weather and light": "Clima y luz", "Set the time of day from the overview panel. Wind speed, wave height and local time are shown live in the Marine condition card.": "Elige la hora del día desde el panel de resumen. La velocidad del viento, la altura de las olas y la hora local se muestran en vivo en la tarjeta Marine condition.",
"Live telemetry": "Telemetría en vivo", "Speed, heading, distance and time to home, fuel, engine hours and a performance chart for the last 60 seconds.": "Velocidad, rumbo, distancia y tiempo hasta casa, combustible, horas de motor y un gráfico de rendimiento de los últimos 60 segundos.",
"Glass-cockpit helm": "Puente de mando digital", "Helm screens show chart, speed, compass and engines. The wheel and the throttle levers move as you drive.": "Las pantallas del puente muestran la carta, la velocidad, la brújula y los motores. El volante y las palancas de gas se mueven mientras pilotas.",
"Software film, 90 seconds: take the helm, the physics, the glass-cockpit helm, the interior and XR mode.": "Vídeo del software, 90 segundos: toma el timón, la física, el puente de mando digital, el interior y el modo XR.",
"No part of the simulation footage in this film is generated using AI. Purely physics engine.": "Ninguna parte de las imágenes de simulación de este vídeo está generada con IA. Solo motor de física.",
"The yacht is a true rigid body, not an animation. Buoyancy along the hull, hydrodynamic drag, thrust and wind act on it. It pitches, rolls and heels into turns, and the bow wave and wake grow with speed.": "El yate es un cuerpo rígido real, no una animación. Actúan sobre él la flotabilidad a lo largo del casco, la resistencia hidrodinámica, el empuje y el viento. Cabecea, balancea y escora en las curvas, y la ola de proa y la estela crecen con la velocidad.",
"Sky, light and sea change around you in real time. Set the time of day from the overview panel, and see wind speed, wave height and local time live in the Marine condition card.": "El cielo, la luz y el mar cambian a tu alrededor en tiempo real. Elige la hora del día desde el panel de resumen y ve la velocidad del viento, la altura de las olas y la hora local en vivo en la tarjeta Marine condition.",
"Live helm screens show the chart, the stern camera and the climate controls, with speed, compass and engines on the dials. The wheel and the throttle levers move as you drive.": "Las pantallas en vivo del puente muestran la carta, la cámara de popa y el control de climatización, con la velocidad, la brújula y los motores en los diales. El volante y las palancas de gas se mueven mientras pilotas.",
"Change the finish live, with floors, joinery and upholstery switched in front of the owner. Take the guided interior tour, or a cinematic tour around the yacht while it cruises on autopilot.": "Cambia el acabado en vivo: suelos, carpintería y tapizados, delante del propietario. Haz el recorrido interior guiado, o un recorrido cinematográfico alrededor del yate mientras navega en piloto automático.",
"Change the finish live": "Cambia el acabado en vivo", "Floors, joinery and upholstery change live, in front of the owner.": "Los suelos, la carpintería y los tapizados cambian en vivo, delante del propietario.",
"XR mode": "Modo XR", "Look around the yacht at true human scale on Meta Quest.": "Mira a tu alrededor en el yate a escala humana real con Meta Quest.",
"Every input answers": "Cada orden obtiene respuesta", "Twin-screw thrust, rudder and wind are all simulated, so the yacht reacts to every move at the helm.": "El empuje de doble hélice, el timón y el viento están simulados, así que el yate reacciona a cada movimiento en el timón.",
"Overview panel": "Panel de resumen", "One panel for every system.": "Un panel para todos los sistemas.",
"Press U or Tab while you drive to open it. Press again to close it and go back to the sea.": "Pulsa U o Tab mientras pilotas para abrirlo. Púlsalo de nuevo para cerrarlo y volver al mar.",
"The overview panel in the demo yacht. Press play to watch it in use.": "El panel de resumen en el yate de la demo. Pulsa reproducir para verlo en uso.",
"Cameras and tours": "Cámaras y recorridos", "Helm view": "Vista del timón", "Chase camera": "Cámara de seguimiento", "Interior tour": "Recorrido interior", "Full tour": "Recorrido completo", "VR mode": "Modo RV",
"Live options": "Opciones en vivo", "Hull paint": "Pintura del casco", "Time of day": "Hora del día", "Strip lights": "Luces led", "Screens": "Pantallas", "Stabiliser": "Estabilizador", "Wave grid": "Malla de olas", "Window tint": "Tinte de ventanas",
"Readouts": "Indicadores", "Load, fuel and engine hours": "Carga, combustible y horas de motor", "Vessel performance, last 60 seconds": "Rendimiento de la embarcación, últimos 60 segundos",
"Live navigation: speed, heading and distance": "Navegación en vivo: velocidad, rumbo y distancia", "Marine condition: wind, waves and rudder": "Condición marina: viento, olas y timón", "Systems status: engines, lights and cinema": "Estado de sistemas: motores, luces y cine",
"Interior": "Interior", "Walk every deck.": "Recorre cada cubierta.",
"Walk the salon, lounge and flybridge in teak, walnut and leather, with cabin lighting by day and night and working TV screens. Take the guided interior tour, or a cinematic tour around the yacht while it cruises on autopilot.": "Recorre el salón, el lounge y el flybridge en teca, nogal y piel, con iluminación de cabina de día y de noche y pantallas de TV que funcionan. Haz el recorrido interior guiado o un recorrido cinematográfico alrededor del yate mientras navega en piloto automático.",
"Salon": "Salón", "Lounge": "Lounge", "Flybridge": "Flybridge", "Salon seating": "Asientos del salón", "Cinema screen": "Pantalla de cine", "Helm": "Timón",
"Concept visuals from the InspiraXR yacht brochure.": "Imágenes conceptuales del folleto de yates de InspiraXR.",
"VR mode · Meta Quest": "Modo RV · Meta Quest", "Stand at the helm.": "Ponte al timón.",
"Connect a Meta Quest with Link or Air Link and put it on. The experience opens at the helm seat at true human scale.": "Conecta unas Meta Quest con Link o Air Link y póntelas. La experiencia se abre en el asiento del timón a escala humana real.",
"Steer with the left stick": "Gobierna con el stick izquierdo", "Drive with the triggers": "Acelera con los gatillos", "Change seat between helm, bow, swim platform and salon": "Cambia de asiento entre el timón, la proa, la plataforma de baño y el salón",
"Meta Quest is a trademark of Meta Platforms, Inc.": "Meta Quest es una marca comercial de Meta Platforms, Inc.",
"Who it is for": "Para quién es", "Where yacht XR is used.": "Dónde se usa la XR para yates.",
"Builders and shipyards": "Constructores y astilleros", "Let buyers drive and walk the yacht before it is built, and change hull colour, finishes and lighting in front of the owner.": "Deja que los compradores piloten y recorran el yate antes de construirlo, y cambia el color del casco, los acabados y la iluminación delante del propietario.",
"Designers and naval architects": "Diseñadores y arquitectos navales", "Review the deck layout, the interior and the helm at full scale in VR before you commit to the build.": "Revisa la distribución de cubierta, el interior y el timón a escala real en RV antes de comprometerte con la construcción.",
"Brokers, dealers and show teams": "Brokers, distribuidores y equipos de feria", "Run the yacht at boat shows, in sales suites and in showrooms without moving a yacht.": "Muestra el yate en ferias náuticas, salas de ventas y showrooms sin mover un yate.",
"Crew and operators": "Tripulación y operadores", "Get familiar with the controls, the stabiliser and how the yacht responds to the sea, in a safe and repeatable setting.": "Familiarízate con los controles, el estabilizador y cómo responde el yate al mar, en un entorno seguro y repetible.",
"What we build for you.": "Lo que construimos para ti.", "Every package is tailored to your yacht, your audience and your hardware.": "Cada paquete se adapta a tu yate, a tu público y a tu equipo.",
"Custom yacht XR": "XR de yate a medida", "Your yacht from plans or CAD, rebuilt as a photoreal real-time experience.": "Tu yate a partir de planos o CAD, reconstruido como una experiencia fotorrealista en tiempo real.",
"VR sea trials": "Pruebas de mar en RV", "Clients take the helm on Meta Quest before the yacht is built.": "Los clientes toman el timón con Meta Quest antes de que el yate esté construido.",
"Interactive configurators": "Configuradores interactivos", "Hull colours, materials and interiors, changed live in front of the owner.": "Colores del casco, materiales e interiores, cambiados en vivo delante del propietario.",
"Physics and helm training": "Física y formación de timón", "Real ocean physics and stabiliser behaviour for crew and control familiarisation.": "Física oceánica real y comportamiento del estabilizador para familiarizar a la tripulación con los controles.",
"Visualisation and films": "Visualización y películas", "Real-time renders, walkthroughs and promo films from the same model.": "Renders en tiempo real, recorridos y vídeos promocionales a partir del mismo modelo.",
"Shows and showrooms": "Ferias y showrooms", "Ready-to-run setups for boat shows, sales suites and exhibitions.": "Instalaciones listas para usar en ferias náuticas, salas de ventas y exposiciones.",
"Quick controls": "Controles rápidos", "Keyboard controls in the desktop version.": "Controles de teclado en la versión de escritorio.",
"Throttle": "Acelerador", "Steer": "Gobierno", "Boost": "Impulso extra", "All stop": "Detener todo", "Helm / walk": "Timón / caminar", "Cinematic tour": "Recorrido cinematográfico", "Camera": "Cámara", "Exit": "Salir",
"Questions": "Preguntas", "Common questions.": "Preguntas frecuentes.",
"Do my clients need a VR headset?": "¿Mis clientes necesitan unas gafas de RV?", "No. The application runs on a desktop with keyboard controls. VR is optional and uses a Meta Quest connected with Link or Air Link.": "No. La aplicación funciona en un ordenador con controles de teclado. La RV es opcional y usa unas Meta Quest conectadas con Link o Air Link.",
"Is this a video or a real simulation?": "¿Es un vídeo o una simulación real?", "It is a live simulation. Every frame is rendered in real time in Unreal Engine 5, and the yacht is a rigid body that responds to the sea and to how you drive.": "Es una simulación en vivo. Cada fotograma se renderiza en tiempo real en Unreal Engine 5, y el yate es un cuerpo rígido que responde al mar y a cómo pilotas.",
"Can you build our own yacht?": "¿Podéis construir nuestro propio yate?", "Yes. We rebuild your yacht from plans or CAD as a photoreal real-time experience, including its interior and helm.": "Sí. Reconstruimos tu yate a partir de planos o CAD como una experiencia fotorrealista en tiempo real, con su interior y su timón.",
"Can buyers change colours and finishes?": "¿Pueden los compradores cambiar colores y acabados?", "Yes. In the demo yacht you can change the hull paint, window tint, time of day and strip lighting live. For your yacht we set up the hull colours, materials and interiors you want to offer.": "Sí. En el yate de la demo puedes cambiar en vivo la pintura del casco, el tinte de las ventanas, la hora del día y las luces led. Para tu yate configuramos los colores del casco, los materiales y los interiores que quieras ofrecer.",
"Can we use it at a boat show or in a showroom?": "¿Podemos usarlo en una feria náutica o en un showroom?", "Yes. We prepare ready-to-run setups for boat shows, sales suites and exhibitions, tailored to your hardware.": "Sí. Preparamos instalaciones listas para usar en ferias náuticas, salas de ventas y exposiciones, adaptadas a tu equipo.",
"Can it be used for crew training?": "¿Se puede usar para formar a la tripulación?", "It can be used to familiarise crew with the controls, using real ocean physics and stabiliser behaviour. It is a familiarisation tool, not a certified training simulator.": "Sirve para familiarizar a la tripulación con los controles, con física oceánica real y el comportamiento del estabilizador. Es una herramienta de familiarización, no un simulador de formación certificado.",
"What do you need from us to start?": "¿Qué necesitáis de nosotros para empezar?", "Your plans or CAD model, who will use the experience (buyers, crew or visitors) and the hardware you want to run it on.": "Tus planos o tu modelo CAD, quién usará la experiencia (compradores, tripulación o visitantes) y el equipo en el que quieres ejecutarla.",
"Contact us for a free trial experience.": "Contáctanos para una experiencia de prueba gratuita.",
"Free trial experience": "Experiencia de prueba gratuita",
"Tell us about your yacht and the experience you have in mind: your plans or CAD, who will use it, and the hardware you want to run it on.": "Cuéntanos sobre tu yate y la experiencia que tienes en mente: tus planos o CAD, quién la usará y el equipo en el que quieres ejecutarla.",
"Email us": "Escríbenos", "Open the contact form": "Abrir el formulario de contacto",
"Immersive yacht experiences.": "Experiencias inmersivas de yates.", "Back to InspiraXR": "Volver a InspiraXR",
"© 2026 InspiraXR. All rights reserved.": "© 2026 InspiraXR. Todos los derechos reservados.",
"Close video": "Cerrar vídeo", "Video": "Vídeo", "Play the software film": "Reproducir el vídeo del software", "Play the overview panel clip": "Reproducir el clip del panel de resumen"
};
const D = { ...SITE, ...YES };

const meta = {
  en: ["InspiraXR Yacht | Immersive yacht experiences in real time and VR", document.querySelector('meta[name="description"]').content],
  es: ["InspiraXR Yacht | Experiencias inmersivas de yates en tiempo real y RV", "InspiraXR reconstruye tu yate a partir de planos o CAD como una experiencia en tiempo real con Unreal Engine 5. Tus clientes lo pilotan sobre un océano simulado, recorren su interior, cambian sus acabados y toman el timón en RV con Meta Quest."]
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ language */
let LANG = "en";
try { if (localStorage.getItem("ixr-lang") === "es") LANG = "es"; } catch (_) {}
$$("[data-t]").forEach(el => { el.dataset.en = el.innerHTML.trim(); });
$$("[aria-label]").forEach(el => { el.dataset.enLabel = el.getAttribute("aria-label"); });
const burger = $("#burger");
function applyLang() {
  document.documentElement.lang = LANG;
  document.title = meta[LANG][0];
  $('meta[name="description"]').content = meta[LANG][1];
  $$("[data-t]").forEach(el => {
    const en = el.dataset.en, out = LANG === "es" && D[en] !== undefined ? D[en] : en;
    if (el.innerHTML.trim() !== out) el.innerHTML = out;
  });
  $$("[data-en-label]").forEach(el => {
    const en = el.dataset.enLabel;
    el.setAttribute("aria-label", LANG === "es" && D[en] !== undefined ? D[en] : en);
  });
  burger.setAttribute("aria-label", LANG === "es" ? D[burger.getAttribute("aria-expanded") === "true" ? "Close menu" : "Open menu"] : (burger.getAttribute("aria-expanded") === "true" ? "Close menu" : "Open menu"));
  $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
}
$$(".lang button").forEach(b => b.addEventListener("click", () => {
  LANG = b.dataset.lang; try { localStorage.setItem("ixr-lang", LANG); } catch (_) {}
  applyLang();
}));
applyLang();

/* ------------------------------------------------------------ header + nav */
const header = $("#siteHeader"), progress = $("#progress"), nav = $("#nav");
const onScroll = () => {
  header.classList.toggle("solid", scrollY > 40);
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const setNav = o => {
  nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", String(o));
  document.body.style.overflow = o ? "hidden" : ""; applyLang();
};
burger.addEventListener("click", () => setNav(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setNav(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) setNav(false); });

/* ----------------------------------------------------------- scroll reveal */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); io.unobserve(e.target);
  setTimeout(() => e.target.classList.add("rdy"), 1100);
}), { threshold: .1, rootMargin: "0px 0px -5% 0px" });
$$(".rv").forEach((el, i) => { el.style.setProperty("--d", Math.min((i % 6) * .05, .25) + "s"); io.observe(el); });

/* -------------------------------------------------------------- hero video */
const hv = $("#yHeroVideo");
if (reduce) { hv.removeAttribute("autoplay"); hv.pause(); }
else {
  hv.play().catch(() => {});
  new IntersectionObserver(es => { es[0].isIntersecting ? hv.play().catch(() => {}) : hv.pause(); }).observe(hv);
}

/* ------------------------------------------------------------ video player */
{
  const lb = $("#fpLb"), v = $("#fpLbVid"), x = $("#fpLbClose");
  let last = null;
  const open = (src, el) => {
    last = el; v.src = src; lb.hidden = false; document.body.style.overflow = "hidden";
    v.muted = false; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); x.focus();
  };
  const close = () => {
    v.pause(); v.removeAttribute("src"); v.load(); lb.hidden = true; document.body.style.overflow = ""; last?.focus();
  };
  $$("[data-video]").forEach(el => el.addEventListener("click", () => open(el.dataset.video, el)));
  x.addEventListener("click", close);
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) close(); });
}
