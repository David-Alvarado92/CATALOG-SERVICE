CATALOG-SERVICE
================

DESCRIPCIÓN GENERAL
-------------------
Microservicio desarrollado en Node.js con Express y MongoDB que administra productos de catálogo. 
Proporciona endpoints REST para crear, leer, actualizar y eliminar productos.

REQUISITOS PREVIOS
------------------
- Node.js versión 18 o superior.
- MongoDB instalado y ejecutándose en el puerto 27017.
- NPM 8 o superior.

DEPENDENCIAS PRINCIPALES
------------------------
- express
- mongoose
- dotenv
- nodemon (solo para desarrollo)

INSTALACIÓN DE DEPENDENCIAS
---------------------------
npm install

ESTRUCTURA DEL PROYECTO
-----------------------
catalog-service/
 ├── models/
 │    ├── Product.js
 │    └── CatalogItem.js   # opcional
 ├── routes/
 │    └── catalog.js
 ├── server.js
 ├── .env
 └── package.json

CONFIGURACIÓN DEL ENTORNO
-------------------------
Archivo .env en la raíz:
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/catalogumg

EJECUCIÓN
---------
Modo desarrollo:
npm run dev

Modo producción:
npm start

Salida esperada:
Catalog Service on :4000
MongoDB conectado

ENDPOINTS DISPONIBLES
---------------------
GET    /api/catalog/health
POST   /api/catalog/products
GET    /api/catalog/products
GET    /api/catalog/products/:id
PUT    /api/catalog/products/:id
DELETE /api/catalog/products/:id

PRUEBAS RÁPIDAS (PowerShell)
----------------------------
curl.exe -X POST http://localhost:4000/api/catalog/products ^
  -H "Content-Type: application/json" ^
  -d "{\"sku\":\"SKU-100\",\"name\":\"Tornillo 1/4\",\"price\":2.5,\"stock\":500,\"category\":\"ferreteria\"}"

Ver lista de productos:
http://localhost:4000/api/catalog/products

SOLUCIÓN DE PROBLEMAS
---------------------
ECONNREFUSED ::1:27017   → usar 127.0.0.1 en la cadena de conexión
Mongo no responde        → iniciar servicio o usar MongoDB Compass
404 Not Found            → revisar app.use('/api/catalog', catalogRoutes)

NOTAS ADICIONALES
-----------------
- Los modelos usan Mongoose con validaciones básicas.
- Puede ampliarse con índices, CORS, autenticación JWT o Swagger.
