# API de incidencias del aula

API REST en Node.js + Express + TypeScript para gestionar incidencias del aula.

Plantilla de partida: [template-node-ts-api-mongo](https://github.com/oriolcortes/template-node-ts-api-mongo)

## Instalación y ejecución

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Compilación y arranque de la versión compilada:

```bash
pnpm build
pnpm start:local
```

## Función de las cinco carpetas

- **`src/routes`**: asocia método HTTP y URL con el controlador correspondiente.
- **`src/controllers`**: entrada HTTP, validación de petición y construcción de la respuesta.
- **`src/services`**: reglas de negocio (existencia, títulos duplicados, borrado condicionado).
- **`src/repositories`**: acceso al array en memoria; única capa que lee o escribe los datos.
- **`src/interfaces`**: tipos e interfaces del dominio (`IIncident`, `Priority`, entrada de alta).

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/health` | Estado del servidor |
| GET | `/api/v1/incidents` | Listado de incidencias |
| GET | `/api/v1/incidents/:id` | Consulta por ID |
| POST | `/api/v1/incidents` | Alta de incidencia |
| PATCH | `/api/v1/incidents/:id` | Actualizar `resolved` (ampliación) |
| DELETE | `/api/v1/incidents/:id` | Eliminar si está resuelta (ampliación) |

## Resultados de las pruebas

### Arranque — `GET /health` → 200

```json
{ "status": "ok" }
```

### Lectura — `GET /api/v1/incidents` → 200

```json
{
  "data": [
    {
      "id": 1,
      "title": "Proyector sin señal",
      "priority": "high",
      "resolved": false
    },
    {
      "id": 2,
      "title": "Ratón sustituido",
      "priority": "low",
      "resolved": true
    }
  ]
}
```

### Lectura por ID — `GET /api/v1/incidents/1` → 200

```json
{
  "data": {
    "id": 1,
    "title": "Proyector sin señal",
    "priority": "high",
    "resolved": false
  }
}
```

### ID ausente — `GET /api/v1/incidents/9999` → 404

```json
{ "error": "Incidencia no encontrada" }
```

### ID incorrecto — `GET /api/v1/incidents/abc` → 400

```json
{ "error": "El ID debe ser un entero positivo" }
```

### Alta — `POST /api/v1/incidents` → 201

Body:

```json
{ "title": "Teclado del puesto 7", "priority": "high" }
```

Respuesta:

```json
{
  "data": {
    "id": 3,
    "title": "Teclado del puesto 7",
    "priority": "high",
    "resolved": false
  }
}
```

### Duplicado — mismo título con espacios/mayúsculas → 409

```json
{ "error": "Ya existe una incidencia con ese título" }
```

### Título vacío — `title: "   "` → 400

```json
{ "error": "El título no puede estar vacío" }
```

### Prioridad inválida — `priority: "urgent"` → 400

```json
{ "error": "La prioridad debe ser \"low\" o \"high\"" }
```

### Ampliación — `PATCH /api/v1/incidents/1` → 200

Body:

```json
{ "resolved": true }
```

Respuesta:

```json
{
  "data": {
    "id": 1,
    "title": "Proyector sin señal",
    "priority": "high",
    "resolved": true
  }
}
```

### Ampliación — `DELETE /api/v1/incidents/2` → 200

Solo permite borrar si `resolved` es `true`. Si está pendiente → 409. Si el ID no existe → 404.

```json
{
  "data": {
    "id": 2,
    "title": "Ratón sustituido",
    "priority": "low",
    "resolved": true
  }
}
```

## Recorrido de una petición POST

1. **Ruta** (`incident.routes.ts`): recibe `POST /api/v1/incidents` y llama al controlador.
2. **Controlador**: valida el body (objeto JSON, `title` string no vacío tras `trim`, `priority` `low`|`high`) y pasa solo esos dos campos al servicio.
3. **Servicio**: busca por título (sin distinguir mayúsculas/minúsculas). Si existe, lanza error 409 sin tocar los datos; si no, pide el alta al repositorio.
4. **Repositorio**: genera `id`, fija `resolved: false`, guarda en el array y devuelve la incidencia.
5. **Controlador**: responde con HTTP 201 y `{ "data": ... }`. Si hay error, lo envía a `next(error)` y el middleware responde con `{ "error": "..." }`.

## Si sustituyéramos el array por MongoDB

Cambiaría sobre todo la capa **`repositories`**: en lugar del array en memoria usaría Mongoose/consultas a MongoDB. Las rutas, el controlador y buena parte del servicio podrían mantenerse; solo habría que adaptar el servicio si las operaciones pasan a ser asíncronas.
