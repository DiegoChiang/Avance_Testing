# Cómo ejecutar Front + Backend (JWT + Helmet)

## Estructura
```
Avance_Testing-main-with-backend/
├─ backend/                # Backend del ZIP 2 (Express)
│  ├─ app.js               # Arranque del servidor (puerto 4001 por defecto)
│  ├─ routes/              # Incluye /seguridad (login, refresh)
│  ├─ controllers/
│  ├─ middleware/auth.middleware.js
│  ├─ config/cors.js       # Usa FRONTEND_URL desde .env (por constantes.js)
│  ├─ utils/constantes.js  # Lee JWT secrets desde .env
│  └─ .env.example
├─ src/                    # Front del ZIP 1 (Vite + React + Cypress + Jest)
│  ├─ context/AuthContext.jsx  # Invoca POST /api/v1/seguridad/login
│  └─ api/http.js          # authFetch para adjuntar el Bearer token
└─ ...
```

## Pasos
1. **Backend**
   ```bash
   cd backend
   cp .env.example .env    # edita los secretos
   npm i
   npm start               # levanta en http://localhost:4001
   ```

2. **Frontend**
   ```bash
   cd ..   # raíz del proyecto
   npm i
   npm run dev             # http://localhost:5173
   ```

> Cypress sigue apuntando a `http://localhost:5173`. Si quieres tests E2E que requieran login, crea un comando:
```js
// cypress/support/commands.js
Cypress.Commands.add('loginByApi', () => {
  cy.request('POST', 'http://localhost:4001/api/v1/seguridad/login', {
    email: 'usuario@demo.com', password: 'demo'
  }).then(({ body }) => {
    window.localStorage.setItem('limpiezaProToken', body.token);
    window.localStorage.setItem('limpiezaProUser', body?.usuario?.nombres || 'Usuario');
  });
});
```
y úsalo en tus specs antes del `cy.visit(...)`.

## Seguridad
- **JWT**: generado en `config/auth.js` y verificado en `middleware/auth.middleware.js`.
- **Helmet**: agregado en `app.js` para cabeceras seguras y `app.disable('x-powered-by')`.
- **CORS**: restringido a `FRONTEND_URL` (por defecto `http://localhost:5173`). Ajusta `.env` en backend si cambia.

