const WHATSAPP_NUMBER = "NUMERO_WHATSAPP_AQUI";
const INSTAGRAM_USER = "INSTAGRAM_AQUI";
const DEFAULT_MESSAGE = "Hola, vi la pagina web de arriendo de maquinaria en Antofagasta y me gustaria solicitar una cotizacion.";

const cleanWhatsAppNumber = (number) => number.replace(/\D/g, "");

const buildWhatsAppUrl = (message = DEFAULT_MESSAGE) => {
  const number = cleanWhatsAppNumber(WHATSAPP_NUMBER);
  const encodedMessage = encodeURIComponent(message);
  if (!number || WHATSAPP_NUMBER.includes("AQUI")) {
    return `https://wa.me/?text=${encodedMessage}`;
  }
  return `https://wa.me/${number}?text=${encodedMessage}`;
};

const setContactLinks = () => {
  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    link.href = buildWhatsAppUrl();
  });

  document.querySelectorAll("[data-message]").forEach((link) => {
    link.href = buildWhatsAppUrl(link.dataset.message);
  });

  document.querySelectorAll("[data-instagram-link]").forEach((link) => {
    const user = INSTAGRAM_USER.replace("@", "").trim();
    link.href = user && !INSTAGRAM_USER.includes("AQUI")
      ? `https://www.instagram.com/${user}/`
      : "https://www.instagram.com/INSTAGRAM_AQUI/";
  });
};

const setupHeader = () => {
  const header = document.querySelector("[data-header]");
  const menuButton = document.querySelector("[data-menu-button]");
  const nav = document.querySelector("[data-nav]");

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    menuButton.setAttribute("aria-label", isOpen ? "Cerrar menu" : "Abrir menu");
  });

  nav?.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      header.classList.remove("is-open");
      menuButton?.setAttribute("aria-label", "Abrir menu");
    }
  });

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
};

const setupBookingForm = () => {
  const form = document.querySelector("[data-booking-form]");

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const servicio = data.get("servicio") || "maquinaria";
    const fecha = data.get("fecha") || "fecha por confirmar";
    const sector = data.get("sector") || "sector por confirmar";
    const detalle = data.get("detalle") || "sin detalle adicional";
    const message = `Hola, vi la pagina web de arriendo de maquinaria en Antofagasta y me gustaria solicitar una cotizacion.

Servicio: ${servicio}
Fecha estimada: ${fecha}
Sector: ${sector}
Detalle: ${detalle}`;

    window.open(buildWhatsAppUrl(message), "_blank", "noopener");
  });
};

setContactLinks();
setupHeader();
setupBookingForm();
