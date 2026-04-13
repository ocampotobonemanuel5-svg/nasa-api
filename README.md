# API REST con Node.js, Express, MySQL y JWT

Proyecto de evidencia con app web y API REST para gestionar productos, autenticacion con JWT y despliegue compatible con Railway.

## Stack

- Node.js
- Express.js
- MySQL
- JWT
- HTML, CSS y JavaScript
- Railway

## Que incluye

- Registro de usuarios
- Inicio de sesion con JWT
- Ruta para validar sesion activa: `GET /api/auth/me`
- CRUD completo de productos
- Rutas protegidas con `Bearer Token`
- Frontend en `public/` consumiendo la API
- Conexion compatible con XAMPP y Railway
- Base de datos con datos semilla para demo y Postman
- Coleccion de Postman lista para importar

## Estructura principal

- [src/app.js](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/src/app.js)
- [src/server.js](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/src/server.js)
- [src/config/db.js](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/src/config/db.js)
- [src/controllers/auth.controller.js](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/src/controllers/auth.controller.js)
- [src/controllers/product.controller.js](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/src/controllers/product.controller.js)
- [src/middleware/auth.middleware.js](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/src/middleware/auth.middleware.js)
- [public/index.html](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/public/index.html)
- [public/app.js](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/public/app.js)
- [database.sql](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/database.sql)

## Instalacion local con XAMPP

1. Instala dependencias:

```bash
npm install
```

2. Enciende `Apache` y `MySQL` en XAMPP.

3. Importa [database.sql](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/database.sql) en phpMyAdmin.

4. Configura `.env` con valores locales:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=api_sql
JWT_SECRET=super_clave_xampp_2026
DB_SSL=false
```

5. Inicia la aplicacion:

```bash
npm run dev
```

6. Abre:

- App web: `http://localhost:3000`
- API base: `http://localhost:3000/api`
- Health check: `http://localhost:3000/api/health`

## Base de datos preparada

El script [database.sql](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/database.sql) deja lista la base con:

- Tabla `usuarios` con `email` unico
- Tabla `productos` con `precio` y `stock` validos
- Campos `created_at` y `updated_at`
- Productos semilla para pruebas
- Usuario demo para iniciar sesion rapido

Credenciales demo:

- Email: `admin@demo.com`
- Password: `123456`

## Variables de entorno

Puedes usar configuracion separada o una URL completa.

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=api_sql
JWT_SECRET=super_clave_xampp_2026
DB_SSL=false
```

Tambien funciona con variables tipicas de Railway:

```env
DATABASE_URL=mysql://usuario:password@host:puerto/base_de_datos
```

o

```env
MYSQLHOST=...
MYSQLPORT=...
MYSQLUSER=...
MYSQLPASSWORD=...
MYSQLDATABASE=...
MYSQL_URL=mysql://usuario:password@host:puerto/base_de_datos
JWT_SECRET=una_clave_larga_y_segura
DB_SSL=false
```

## Endpoints

### Autenticacion

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Productos

Todas requieren JWT.

- `GET /api/productos`
- `GET /api/productos/:id`
- `POST /api/productos`
- `PUT /api/productos/:id`
- `DELETE /api/productos/:id`

## Ejemplos de uso

### Registrar usuario

```json
{
  "nombre": "Andres",
  "email": "andres@email.com",
  "password": "123456"
}
```

### Login

```json
{
  "email": "andres@email.com",
  "password": "123456"
}
```

### Crear producto

```json
{
  "nombre": "Monitor",
  "descripcion": "Monitor 24 pulgadas",
  "precio": 650000,
  "stock": 5
}
```

Encabezado requerido:

```text
Authorization: Bearer TU_TOKEN
```

## Despliegue en Railway

1. Sube el proyecto a GitHub.
2. Crea un proyecto nuevo en Railway.
3. Agrega un servicio MySQL.
4. Agrega el repositorio de Node.js en el mismo proyecto.
5. Verifica que Railway inyecte `MYSQL_URL`, `MYSQLHOST`, `MYSQLPORT`, `MYSQLUSER`, `MYSQLPASSWORD` y `MYSQLDATABASE`.
6. Agrega manualmente `JWT_SECRET`.
7. Si tu instancia requiere SSL, define `DB_SSL=true`.
8. Importa [database.sql](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/database.sql) en la base MySQL de Railway.
9. Railway levantara la app con `npm start`.

## Uso en Postman

Archivos listos para importar:

- [postman/api-sql.postman_collection.json](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/postman/api-sql.postman_collection.json)
- [postman/api-sql.local.postman_environment.json](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/postman/api-sql.local.postman_environment.json)
- [postman/api-sql.railway.postman_environment.json](C:/Users/ANDRES/Desktop/JAIRO FINAL EVIDENCIAS/api sql/postman/api-sql.railway.postman_environment.json)

Flujo recomendado:

1. Importa la coleccion y un environment.
2. Ajusta `baseUrl` si hace falta.
3. Ejecuta `Health Check`.
4. Ejecuta `Login`.
5. La coleccion guarda automaticamente el JWT en `{{token}}`.
6. Ejecuta `Listar Productos`, `Crear Producto`, `Actualizar Producto` y `Eliminar Producto`.
7. Cuando creas un producto, la coleccion guarda automaticamente el `productId` para los siguientes requests.

## Flujo de prueba recomendado

1. Registrar usuario.
2. Iniciar sesion.
3. Verificar que aparezca el JWT en pantalla.
4. Crear un producto.
5. Editarlo.
6. Eliminarlo.
7. Consultar `GET /api/health` para mostrar que API y MySQL responden.
