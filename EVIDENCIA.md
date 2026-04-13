# Evidencia del proyecto

## Enunciado cubierto

Desarrollo y despliegue de una app web con MySQL que realiza operaciones CRUD mediante una API REST en Node.js y Express.js, incluyendo manejo de JWT.

## Lo que ya cumple este proyecto

- App web funcional incluida en la carpeta `public`
- API REST desarrollada con Node.js y Express.js
- Base de datos MySQL funcionando en XAMPP
- Operaciones CRUD sobre la tabla `productos`
- Registro e inicio de sesion de usuarios
- Proteccion de rutas con JWT
- Validacion de sesion con `GET /api/auth/me`
- Verificacion de estado con `GET /api/health`
- Base de datos semilla para pruebas
- Coleccion Postman lista para consumir la API
- Configuracion lista para despliegue en Railway

## Estructura principal

- `public/index.html`: interfaz web
- `public/app.js`: logica del frontend
- `public/styles.css`: estilos de la app web
- `src/app.js`: configuracion de Express y rutas
- `src/controllers/auth.controller.js`: registro y login
- `src/controllers/product.controller.js`: CRUD de productos
- `src/middleware/auth.middleware.js`: validacion del token JWT
- `database.sql`: script de base de datos
- `postman/api-sql.postman_collection.json`: coleccion para Postman
- `postman/api-sql.local.postman_environment.json`: entorno local de Postman
- `postman/api-sql.railway.postman_environment.json`: entorno Railway de Postman
- `railway.json`: configuracion para Railway

## Flujo de demostracion

1. Encender Apache y MySQL en XAMPP.
2. Verificar en phpMyAdmin la base de datos `api_sql`.
3. Ejecutar `npm run dev`.
4. Abrir `http://localhost:3000`.
5. Registrar un usuario.
6. Iniciar sesion.
7. Mostrar el token JWT generado.
8. Crear, listar, editar y eliminar productos desde la app web.
9. Explicar que las rutas `/api/productos` estan protegidas por JWT.
10. Consultar `/api/health` para validar conexion con MySQL.
11. Mostrar la coleccion de Postman funcionando con el token guardado automaticamente.
12. Mostrar que el proyecto esta preparado para Railway.

## URL de trabajo local

- App web: `http://localhost:3000`
- API base: `http://localhost:3000/api`

## Credenciales de base de datos en XAMPP

```env
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=api_sql
JWT_SECRET=super_clave_xampp_2026
DB_SSL=false
```

## Usuario demo para pruebas

- Email: `admin@demo.com`
- Password: `123456`
