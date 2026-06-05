# Maquinaria Antofagasta - Version 03

## Fecha

05 de junio de 2026

## Objetivo de la version

Mantener las mejoras visuales de Version-02 y simplificar la organizacion del proyecto dejando todos los recursos dentro de una sola carpeta `assets`.

## Cambios realizados

- Estructura estatica lista para navegador local y hosting simple.
- Landing profesional con enfoque industrial, obras civiles, construccion y mineria.
- Boton principal y boton flotante de WhatsApp.
- Enlace visible para Instagram.
- Seccion de servicios, maquinaria, agenda/reserva, galeria y contacto.
- Formulario local que genera un mensaje de WhatsApp con los datos ingresados.
- SEO local para Antofagasta mediante meta tags y JSON-LD.
- Imagenes referenciales generadas con IA, optimizadas en WebP y guardadas localmente.
- Nota visible en galeria indicando que las imagenes son referenciales.
- Nueva franja visual de operacion local con fotografia referencial grande.
- Menos espacio blanco entre el hero, la propuesta de valor y la seccion de servicios.
- Encabezado de servicios ajustado con texto de apoyo para reforzar el enfoque comercial.
- Carpeta de recursos simplificada: todos los SVG, WebP y PNG quedaron directamente en `assets`.
- Rutas internas actualizadas para que todos los recursos apunten directamente a `assets/...`.

## Archivos incluidos

- `index.html`
- `styles.css`
- `script.js`
- `README.md`
- `assets/hero-maquinaria-antofagasta.webp`
- `assets/retroexcavadora-referencial.webp`
- `assets/excavadora-aridos-referencial.webp`
- `assets/camion-tolva-referencial.webp`
- `assets/*.png` con PNG originales generados como respaldo
- `assets/*.svg` con iconos SVG locales

## Observaciones para futuras mejoras

- Reemplazar todas las imagenes referenciales por fotografias reales de la maquinaria del cliente.
- Reemplazar `NUMERO_WHATSAPP_AQUI` en `script.js` por el numero real con codigo de pais, por ejemplo `569XXXXXXXX`.
- Reemplazar `INSTAGRAM_AQUI` en `script.js` por el usuario real de Instagram.
- Cambiar el nombre comercial `Maquinaria Antofagasta` por el nombre definitivo de la empresa si corresponde.
- Agregar dominio real en los metadatos `og:url` cuando el sitio se publique.
- Integrar formulario con correo o CRM si el cliente necesita registrar solicitudes fuera de WhatsApp.
