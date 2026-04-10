# API REST con Node.js, Express, MySQL y JWT

Este proyecto cumple con una evidencia tipo CRUD usando una API REST en Node.js y Express.js, conectada a MySQL y protegida con autenticacion JWT. Incluye una app web para consumir la API, trabajar en XAMPP y luego desplegarse en Railway.

## Tecnologias

- Node.js
- Express.js
- MySQL
- JWT
- Railway
- HTML, CSS y JavaScript

## Instalacion en XAMPP

1. Instala dependencias:

```bash
npm install
```

2. Abre XAMPP Control Panel y enciende `Apache` y `MySQL`.

3. Entra a `http://localhost/phpmyadmin`.

4. Crea una base de datos llamada `api_sql`.

5. Importa el archivo [database.sql](/C:/Users/ANDRES/Desktop/JAIRO%20FINAL%20EVIDENCIAS/api%20sql/database.sql) desde la pestaña `Importar`.

6. Verifica que el archivo `.env` tenga estos valores de XAMPP:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=api_sql
JWT_SECRET=super_clave_xampp_2026
```

7. Inicia el servidor:

```bash
npm run dev
```

8. Prueba en el navegador o Postman:

```bash
http://localhost:3000/
```

En esa URL se abre la app web del proyecto. La ruta `http://localhost:3000/api` queda para probar el backend directamente.

## Variables de entorno

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=api_sql
JWT_SECRET=super_clave_xampp_2026
```

## Endpoints

### Autenticacion

- `POST /api/auth/register`
- `POST /api/auth/login`

### Productos

Todas las rutas de productos requieren `Bearer Token`.

- `GET /api/productos`
- `GET /api/productos/:id`
- `POST /api/productos`
- `PUT /api/productos/:id`
- `DELETE /api/productos/:id`

## App web incluida

La carpeta `public` contiene una interfaz web conectada a la API.

- Registro de usuarios
- Inicio de sesion con JWT
- Token almacenado en `localStorage`
- CRUD completo de productos
- Bitacora visual para la demostracion

## Ejemplo de peticiones

### Registrar usuario

```json
POST /api/auth/register
{
  "nombre": "Andres",
  "email": "andres@email.com",
  "password": "123456"
}
```

### Iniciar sesion

```json
POST /api/auth/login
{
  "email": "andres@email.com",
  "password": "123456"
}
```

### Crear producto

```json
POST /api/productos
Authorization: Bearer TU_TOKEN
{
  "nombre": "Monitor",
  "descripcion": "Monitor 24 pulgadas",
  "precio": 650000,
  "stock": 5
}
```

## Despliegue en Railway

1. Sube el proyecto a GitHub.
2. Crea un proyecto en Railway.
3. Conecta el repositorio.
4. Agrega las variables de entorno del archivo `.env`.
5. Crea una base de datos MySQL en Railway y usa esas credenciales.
6. Railway ejecutara `npm start` para levantar la API.
"# api-sql" 
