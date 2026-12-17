# Salon · Barbería Los Diques

[![CI](https://github.com/Jhnmr/Salon/actions/workflows/ci.yml/badge.svg)](https://github.com/Jhnmr/Salon/actions/workflows/ci.yml)
[![Demo](https://github.com/Jhnmr/Salon/actions/workflows/deploy.yml/badge.svg)](https://jhnmr.github.io/Salon/)

Plataforma de reservas para barberías y salones de belleza. Tiene dos partes:

- **Sitio público** (listo, con demo): página de la barbería con servicios y precios, galería de 21 cortes reales,
  horario, ubicación y un formulario de reserva que solo ofrece horas libres dentro del horario y envía la cita por WhatsApp.
- **Plataforma completa** (en desarrollo): API en Laravel con roles de cliente, estilista y administrador,
  reservas, disponibilidad, pagos, reseñas, chat y notificaciones; paneles en React para cada rol.

**Demo:** https://jhnmr.github.io/Salon/

![Inicio](docs/capturas/inicio.jpg)

| Reserva | Galería | Móvil |
| --- | --- | --- |
| ![Reserva](docs/capturas/reserva.jpg) | ![Galería](docs/capturas/galeria.jpg) | ![Móvil](docs/capturas/movil.jpg) |

## Tecnologías

| Parte | Stack |
| --- | --- |
| Frontend | React 19, Vite 7, Tailwind CSS 3, Framer Motion, React Router 6, Vitest |
| Backend | Laravel 12, Sanctum, PHPUnit (SQLite en memoria para pruebas) |
| PWA | `manifest.json`, íconos 72–512 px y service worker con caché de recursos estáticos |
| CI/CD | GitHub Actions: lint, pruebas y build del frontend; pruebas del backend; despliegue en GitHub Pages |

## Estructura

```
backend/    API Laravel (21 controladores, 44 migraciones, roles y permisos)
frontend/   App React: sitio público + paneles de cliente, estilista y administrador
docs/       Especificación, guías de desarrollo y despliegue, capturas e historial
```

Los datos del negocio (nombre, teléfono, horario, servicios, barberos, galería) están en un solo archivo,
[`frontend/src/config/business.js`](frontend/src/config/business.js), así que el sitio se adapta a otro local
cambiando ese archivo. La lógica de horarios y del mensaje de reserva está en
[`frontend/src/lib/booking.js`](frontend/src/lib/booking.js), con sus pruebas.

## Cómo correrlo

Frontend:

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
npm test         # pruebas con Vitest
npm run lint
```

Backend:

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve   # http://localhost:8000
php artisan test
```

También hay un `docker-compose.yml` con PostgreSQL y Redis. Más detalle en [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
y [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Estado

- [x] Sitio público con reservas por WhatsApp y demo en GitHub Pages
- [x] Modelo de datos, API y seguridad (middleware, auditoría, permisos)
- [ ] Conectar los paneles de cliente, estilista y administrador con la API
- [ ] Pagos en línea y notificaciones push
- [ ] Más pruebas de la API

## Licencia

Código privado. Todos los derechos reservados: se puede ver como muestra de trabajo, pero no copiar ni usar sin permiso. Ver [LICENSE](LICENSE).
