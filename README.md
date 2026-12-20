# Lecturas para todes (biblioteca-dsr-fe-ii)

Sistema interno de biblioteca en React (solo lectura): catálogo de libros en tarjetas con filtro por género, paginación de hasta 10 libros por género y resumen de copias disponibles/prestadas por REST + Redux Toolkit, y detalle de cada libro con los usuarios que actualmente tienen copias prestadas por GraphQL + Apollo Client. En desarrollo y en pruebas, la API se simula con **MSW** (sin backend real).

## Stack

- React 19 + Vite + Tailwind CSS (tema oscuro)
- React Router
- Redux Toolkit (`react-redux`)
- Apollo Client (GraphQL)
- MSW (REST + GraphQL mockeados)

## Requisitos

- Node.js 18+
- npm

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`). Al iniciar, MSW registra el service worker (`public/mockServiceWorker.js`) y responde a `/api/*` y `/graphql`.

| Script | Qué hace |
|--------|----------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run preview` | Previsualiza el build |
| `npm run lint` | ESLint |

## Testing

Hay dos capas: **unitarias/integración con Jest** (MSW en Node) y **E2E con Cypress** (MSW en el navegador, con cobertura medida por Istanbul + `nyc`).

### Jest + Testing Library + MSW (`setupServer`)

Los tests de componentes, páginas, store y cliente API usan `fetch` real interceptado por MSW en Node (`src/mocks/server.js`), con los **mismos handlers** que el worker del navegador (`src/mocks/handlers.js`).

#### Infraestructura

| Pieza | Rol |
|-------|-----|
| `src/tests/jest.polyfills.js` | Polyfills de `fetch` / streams para el entorno jsdom |
| `src/tests/setupTests.js` | `server.listen` / `resetHandlers` / `close` en cada suite |
| `src/tests/test-utils.jsx` | `createTestStore`, `renderWithRouter` y `renderWithProviders` (Redux + Apollo `no-cache` + Router) |
| `jest.config.cjs` | jsdom, babel-jest, umbral de cobertura (70%), exclusiones |

En test, `LATENCY_MS` en los handlers es **0** (`NODE_ENV === 'test'`); en el navegador se simula ~1 s para ver estados de carga. Peticiones no manejadas fallan (`onUnhandledRequest: 'error'`).

#### Lógica de las pruebas unitarias

La suite cubre la app **por capas**, siempre con MSW cuando hay red:

1. **API** (`api/libros.test.js`, `api/usuarios.test.js`, `api/prestamos.test.js`) — `fetch` real vía MSW: listados, detalles, 404 con `message` y mensaje genérico cuando el cuerpo no es JSON.
2. **Store** (`store/librosSlice.test.js`) — thunk `cargarLibros` (éxito, guard para evitar peticiones duplicadas, error) y selectores memoizados (`selectGeneros`, `selectLibrosPorGenero`, `selectResumenCopias`).
3. **Componentes** (`LibroCard.test.jsx`, `GeneroSection.test.jsx`) — render de datos, enlace al detalle, barra de disponibilidad y paginación de máximo 10 libros por género.
4. **Páginas** — estados de UI con Testing Library:
   - `LibrosPage`: loading → catálogo, filtro por género, catálogo vacío, error de red.
   - `LibroDetailPage`: detalle vía GraphQL, usuarios con copias prestadas, badge `vencido`, libro sin préstamos activos, libro no encontrado.
5. **App / routing** (`tests/App.test.jsx`) — navegación `/` → `/libros/:id` → volver, y redirección de rutas desconocidas al catálogo.
6. **Apollo** (`apollo/client.test.js`) — instancia del cliente.

#### Cobertura unitaria

Umbral global en `jest.config.cjs` (la suite **falla** si no se cumple): **70%** en statements, branches, lines y functions.

Se mide sobre `src/**/*.{js,jsx}`, excluyendo `main.jsx`, `mocks/browser.js`, `mocks/server.js`, utilidades de test, archivos `*.test.*` y `assets/`.

Último reporte (`npm run test:coverage`):

| Métrica | % |
|---------|---|
| Statements | **90.63%** |
| Branches | **87.77%** |
| Functions | **90.65%** |
| Lines | **90.99%** |

El HTML detallado queda en `coverage/lcov-report/`.

```bash
npm test                 # suite Jest
npm run test:coverage    # Jest + reporte de cobertura
```

### Cypress (E2E) + Cobertura

Los E2E corren en un browser real contra un build instrumentado con `vite-plugin-istanbul` (`dist-e2e`) servido con `vite preview`. MSW corre en el navegador igual que en desarrollo (`worker.start` en `src/main.jsx`).

Specs en `cypress/e2e/`:

- `catalogo.cy.js`: resumen de copias, filtro por género y URL, paginación de 10 libros por género, género sin libros.
- `detalle.cy.js`: detalle del libro y prestatarios, botón volver conservando el filtro, préstamos vencidos, libro sin copias prestadas, libro inexistente y redirección de rutas desconocidas.

#### Cobertura E2E

Umbral global en `.nycrc.json` (el comando **falla** si no se cumple): **50%** en statements, branches, lines y functions.

Último reporte (`npm run test:e2e`):

| Métrica | % |
|---------|---|
| Statements | **66.99%** |
| Branches | **60.75%** |
| Functions | **66.01%** |
| Lines | **66.48%** |

El HTML detallado queda en `coverage-e2e/`.

```bash
npm run test:e2e     # build:e2e + preview en 127.0.0.1:5173 + Cypress headless + nyc check-coverage
npm run build:e2e    # genera el build instrumentado en dist-e2e
npm run preview:e2e  # sirve dist-e2e en http://127.0.0.1:5173
npm run cy:open      # UI interactiva (requiere preview:e2e corriendo)
npm run cy:run       # solo Cypress headless (requiere servidor activo)
```

## Estructura útil

```
src/
  api/           # fetch REST + queries GraphQL
  apollo/        # cliente Apollo
  components/    # Layout, LibroCard, GeneroSection
  pages/         # LibrosPage, LibroDetailPage
  store/         # Redux Toolkit store y librosSlice
  utils/         # estilos de géneros
  mocks/         # data, handlers, browser worker, server Jest
  tests/         # setup Jest, polyfills, utilidades de render, App.test.jsx
coverage/        # reporte cobertura Jest
coverage-e2e/    # reporte cobertura Cypress (nyc)
cypress/
  e2e/           # specs E2E
  support/       # soporte Cypress + code-coverage
public/          # estáticos + mockServiceWorker.js
```

## Nota sobre `mockServiceWorker.js`

Ese archivo en `public/` es el service worker de MSW para el navegador. Conviene versionarlo junto al resto del proyecto (y regenerarlo con `npx msw init public/` si se actualiza la versión de `msw`).
