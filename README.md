# Panel Administrativo de Tenants — Frontend Angular

Panel para gestionar los **Centros de Formación (Tenants)** del sistema,
consumiendo el módulo `TenantAdminModule` del backend
(`/api/admin/tenants`, `/api/admin/auth/login`).

Stack: **Angular 20** (standalone components, signals), **Tailwind CSS v4**.
Diseño visual alineado con `epsas-angular` (paleta institucional SENA,
tipografía Sora, layout split-screen en login, sidebar colapsable).

## Stack de UI

Este proyecto usa **Tailwind CSS v4**, igual que `epsas-angular`. No usa
Bootstrap. Las plantillas están embebidas en cada componente (`template:`
en el `.ts`), siguiendo el mismo patrón que `epsas-angular`, en vez de
`templateUrl` con `.html` separado.

## Estructura

```
src/
  app/
    core/
      models/         → interfaces Tenant, CreateTenantDto, UpdateTenantDto, Auth
      services/        → AuthService, TenantService, ToastService
      guards/           → authGuard (functional)
      interceptors/    → authInterceptor (agrega Bearer token, maneja 401)
    features/
      auth/login/       → pantalla de login (split-screen, estilo epsas-angular)
      tenants/
        tenant-list/    → listado, búsqueda, desactivar (soft delete)
        tenant-form/     → crear/editar (mismo componente, modo dual)
    shared/
      components/
        toast/           → notificaciones
        confirm-dialog/   → modal de confirmación reutilizable
      layout/
        navbar/, sidebar/, main-layout/  → sidebar colapsable por hover
    app.routes.ts
    app.config.ts
    app.component.ts
  environments/
    environment.ts        → apiUrl de desarrollo
    environment.prod.ts
  styles.css               → @import "tailwindcss" + tokens de color SENA
.postcssrc.json             → plugin @tailwindcss/postcss (Tailwind v4 sin config tradicional)
```

## Paleta institucional SENA aplicada

| Color | Hex | Uso |
|---|---|---|
| Verde institucional | `#39A900` | Botones primarios, acentos, focos de input |
| Verde oscuro | `#007832` | Navbar texto, hover, sidebar activo |
| Azul oscuro | `#00304D` | Acentos secundarios |
| Violeta | `#71277A` | Acento BD EPSAS |
| Amarillo | `#FDC300` | Toast de advertencia |

## Cómo integrarlo a tu proyecto

1. Copia la carpeta `src/app`, `src/environments`, `src/styles.css`,
   `src/index.html` y el archivo `.postcssrc.json` dentro de tu proyecto
   (o usa este proyecto tal cual con `npm install`).

2. Ajusta `src/environments/environment.ts` con la URL real de tu backend:

   ```ts
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:3000/api',
   };
   ```

3. Instala dependencias y corre:

   ```bash
   npm install
   npm start
   ```

   La app sirve en `http://localhost:4200`. Ruta inicial: `/login`.

## Endpoints consumidos (backend real, ya verificado)

| Método | Ruta                              | Uso                          |
|--------|-----------------------------------|-------------------------------|
| POST   | `/api/admin/auth/login`           | Login (`{ correo, password }` → `{ token }`) |
| POST   | `/api/admin/tenants`              | Crear tenant                  |
| GET    | `/api/admin/tenants`              | Listar todos                  |
| GET    | `/api/admin/tenants/:id`          | Obtener por UUID               |
| GET    | `/api/admin/tenants/slug/:slug`   | Obtener por slug              |
| PATCH  | `/api/admin/tenants/:id`          | Actualizar                    |
| DELETE | `/api/admin/tenants/:id`          | Soft delete (estado=inactivo) |

## Notas importantes

- El backend ya tiene `RootGuard` activo en `TenantAdminController`, por
  lo que el `Authorization: Bearer <token>` es obligatorio desde ya. El
  `authInterceptor` ya lo añade automáticamente a cada petición.
- `AuthService.login()` decodifica el JWT en el cliente (`atob` sobre el
  payload) para extraer `correo` y mostrarlo en el navbar, ya que el
  backend solo devuelve `{ token }` sin objeto `user`.
- El campo `slug` se autogenera a partir del `nombre` en modo creación.
- Tailwind v4 no usa `tailwind.config.js` tradicional; toda la
  configuración vive en `.postcssrc.json` y el `@import "tailwindcss"`
  en `styles.css`.
