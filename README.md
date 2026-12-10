# Nuestra cena

Web app para organizar cenas en pareja: platillos con fotos e ingredientes, lista del súper automática, tareas, gastos conectados al súper, invitación para WhatsApp y una biblioteca de ideas por motivo, formato, ambiente y temporada.

- **App:** https://nuestracena.netlify.app (copia en https://benjaminmkt-netizen.github.io/nuestra-cena/)
- **Instalar:** en iPhone, Safari → Compartir → *Agregar a inicio*. En Android, Chrome → menú → *Instalar app*.
- **Entrar:** con el código de la casa. El primer código que se escribe crea la casa.

## Cómo está hecha
- HTML, CSS y JavaScript sin compilación; se publica tal cual con GitHub Pages.
- Datos, fotos y sincronización en tiempo real: Supabase (plan gratuito). Esquema en `supabase/schema.sql`.
- Funciona sin señal: guarda una copia local y sube los cambios al volver la conexión.
- `.github/workflows/keepalive.yml` evita que Supabase pause el proyecto por inactividad.
- Biblioteca de inspiración: `ideas.js`.
