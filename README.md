# NutriBack

Backend (API REST) del sitio **NutriJavi**, construido con Node.js 22 + Express.

El frontend vive en el repositorio [NutriFront](https://github.com/Boriss-tech/NutriFront).

## Estructura

```
NutriBack/
├── src/
│   ├── server.js         # Arranque del servidor
│   ├── app.js            # Configuración de Express (CORS, JSON, rutas, errores)
│   └── routes/
│       ├── health.js     # GET  /api/health
│       └── contact.js    # POST /api/contact
└── .env.example
```

## Uso

```bash
npm install
cp .env.example .env
npm run dev      # http://localhost:3001
```

## Endpoints

| Método | Ruta           | Descripción                                    |
|--------|----------------|------------------------------------------------|
| GET    | `/api/health`  | Estado del servicio                            |
| POST   | `/api/contact` | Solicitud de contacto `{ nombre, email, telefono?, mensaje }` |

> El sitio actual es estático; esta API es la base para el formulario de contacto/agenda.
> El envío de correos o el guardado en base de datos queda pendiente (ver `TODO` en `contact.js`).
