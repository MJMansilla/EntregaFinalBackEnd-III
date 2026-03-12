# 🐾 AdoptMe — API Backend

> API REST para una plataforma de adopción de mascotas desarrollada con **Node.js**, **Express**, **MongoDB** y **Mongoose**.
> Incluye documentación Swagger, tests funcionales con Mocha + Chai + SuperTest y soporte completo para Docker.

---

## 🐳 Imagen en DockerHub

La imagen de producción se encuentra disponible públicamente en DockerHub:

**🔗 [https://hub.docker.com/r/tudockerid/adoptme](https://hub.docker.com/r/tudockerid/adoptme)**

> Reemplazá `tudockerid` con tu nombre de usuario de DockerHub luego de subir la imagen.

---

## 🚀 Inicio rápido con Docker

### Descargar y ejecutar desde DockerHub

```bash
docker pull tudockerid/adoptme:latest

docker run -d \
  --name adoptme \
  -p 8080:8080 \
  -e NODE_ENV=production \
  -e MONGO_URL=mongodb://tu-servidor-mongo:27017/adoptme_prod \
  -e JWT_SECRET=tuSecretoSeguro \
  tudockerid/adoptme:latest
```

### Construir la imagen localmente

```bash
# Clonar el repositorio
git clone https://github.com/EntregaFinalBackEnd-III/adoptme-backend.git
cd EntregaFinalBackEnd-III

# Construir la imagen Docker
docker build -t adoptme:latest .

# Ejecutar usando el entorno de producción
docker run -d \
  --name adoptme \
  -p 8080:8080 \
  -e NODE_ENV=production \
  -e MONGO_URL=mongodb://host.docker.internal:27017/adoptme_prod \
  adoptme:latest
```

### Ejecutar con Docker Compose (recomendado)

```yaml
version: "3.8"
services:
  app:
    image: tudockerid/adoptme:latest
    ports:
      - "8080:8080"
    environment:
      - NODE_ENV=production
      - MONGO_URL=mongodb://mongo:27017/adoptme_prod
      - JWT_SECRET=tuSecretoSeguro
    depends_on:
      - mongo
    restart: unless-stopped

  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - datos_mongo:/data/db
    restart: unless-stopped

volumes:
  datos_mongo:
```

```bash
docker-compose up -d
```

---

## 📦 Subir tu imagen a DockerHub

```bash
# 1. Construir la imagen
docker build -t adoptme:latest .

# 2. Etiquetar con tu nombre de usuario de DockerHub
docker tag adoptme:latest tudockerid/adoptme:latest

# 3. Iniciar sesión en DockerHub
docker login

# 4. Subir la imagen
docker push tudockerid/adoptme:latest
```

---

## 🛠️ Desarrollo local (sin Docker)

### Requisitos previos

- Node.js >= 18
- MongoDB ejecutándose localmente o una URI de MongoDB Atlas

### Instalación

```bash
npm install
```

### Variables de entorno

La aplicación carga automáticamente el archivo `.env` correcto según el valor de `NODE_ENV`:

| `NODE_ENV`    | Archivo cargado                        |
| ------------- | -------------------------------------- |
| `development` | `.env.dev`                             |
| `production`  | `.env.prod`                            |
| `test`        | Ninguno (usa base de datos en memoria) |

Editá `.env.dev` para el desarrollo local:

```env
PORT=8080
MONGO_URL=mongodb://127.0.0.1:27017/adoptme_dev
NODE_ENV=development
JWT_SECRET=secretoJWT_dev_cambiarEnProduccion
```

### Ejecutar en modo desarrollo

```bash
npm run dev
```

### Ejecutar en modo producción

```bash
npm start
```

---

## 🧪 Ejecutar los tests

Los tests utilizan **Mocha + Chai + SuperTest** junto con **mongodb-memory-server** — no requieren una base de datos externa.

```bash
npm test
```

Todos los endpoints de `adoption.router.js` están cubiertos:

| Método | Endpoint                   | Casos cubiertos                                                                                        |
| ------ | -------------------------- | ------------------------------------------------------------------------------------------------------ |
| GET    | `/api/adoptions`           | 200 éxito, retorna arreglo, verifica campos                                                            |
| GET    | `/api/adoptions/:aid`      | 200 encontrado, 404 no existe                                                                          |
| POST   | `/api/adoptions/:uid/:pid` | 200 éxito, 400 ya adoptada, 404 usuario no existe, 404 mascota no existe, verificación de estado en BD |

---

## 📄 Documentación de la API (Swagger)

Una vez iniciado el servidor, abrí tu navegador en:

```
http://localhost:8080/api/docs
```

Módulos documentados:

- **Usuarios** — CRUD completo (GET todos, GET por ID, PUT, DELETE)
- **Mascotas** — CRUD + subida de imágenes
- **Adopciones** — listar todas, obtener por ID, crear nueva adopción
- **Sesiones** — registro, login, autenticación con JWT en cookie

---

## 📁 Estructura del Proyecto

```
EntregaFinalBackEnd-III/
├── src/
│   ├── app.js                          # Punto de entrada de Express + conexión a BD
│   ├── config/
│   │   └── swagger.js                  # Configuración de Swagger/OpenAPI
│   ├── controllers/
│   │   ├── adoptions.controller.js     # Lógica de adopciones
│   │   ├── pets.controller.js          # Lógica de mascotas
│   │   ├── sessions.controller.js      # Lógica de sesiones y autenticación
│   │   └── users.controller.js         # Lógica de usuarios
│   ├── dao/
│   │   ├── models/
│   │   │   ├── Adoption.js             # Modelo de adopción (Mongoose)
│   │   │   ├── Pet.js                  # Modelo de mascota (Mongoose)
│   │   │   └── User.js                 # Modelo de usuario (Mongoose)
│   │   ├── Adoption.js                 # DAO de adopciones
│   │   ├── Pets.dao.js                 # DAO de mascotas
│   │   └── Users.dao.js                # DAO de usuarios
│   ├── dto/
│   │   ├── Pet.dto.js                  # DTO para mascotas
│   │   └── User.dto.js                 # DTO para usuarios (token JWT)
│   ├── public/img/                     # Imágenes de mascotas subidas
│   ├── repository/
│   │   ├── AdoptionRepository.js       # Repositorio de adopciones
│   │   ├── GenericRepository.js        # Repositorio genérico (base)
│   │   ├── PetRepository.js            # Repositorio de mascotas
│   │   └── UserRepository.js           # Repositorio de usuarios
│   ├── routes/
│   │   ├── adoption.router.js          # ← Rutas de adopciones (documentadas y testeadas)
│   │   ├── pets.router.js              # Rutas de mascotas (documentadas)
│   │   ├── sessions.router.js          # Rutas de sesiones (documentadas)
│   │   └── users.router.js             # ← Rutas de usuarios (módulo Users documentado)
│   ├── services/
│   │   └── index.js                    # Instancias de servicios/repositorios
│   └── utils/
│       ├── index.js                    # Utilidades (hash, bcrypt, __dirname)
│       └── uploader.js                 # Configuración de Multer para subida de archivos
├── test/
│   └── supertest.test.js               # Tests funcionales — adoption.router.js
├── .env.dev                            # Variables de entorno para desarrollo
├── .env.prod                           # Variables de entorno para producción
├── .gitignore                          # Archivos ignorados por Git
├── Dockerfile                          # Definición de la imagen Docker
└── README.md                           # Este archivo
```

---

## 🔌 Resumen de Endpoints

### Usuarios `/api/users`

| Método | Ruta    | Descripción                |
| ------ | ------- | -------------------------- |
| GET    | `/`     | Obtener todos los usuarios |
| GET    | `/:uid` | Obtener usuario por ID     |
| PUT    | `/:uid` | Actualizar usuario         |
| DELETE | `/:uid` | Eliminar usuario           |

### Mascotas `/api/pets`

| Método | Ruta         | Descripción                |
| ------ | ------------ | -------------------------- |
| GET    | `/`          | Obtener todas las mascotas |
| POST   | `/`          | Crear mascota              |
| POST   | `/withimage` | Crear mascota con imagen   |
| PUT    | `/:pid`      | Actualizar mascota         |
| DELETE | `/:pid`      | Eliminar mascota           |

### Adopciones `/api/adoptions`

| Método | Ruta         | Descripción                  |
| ------ | ------------ | ---------------------------- |
| GET    | `/`          | Obtener todas las adopciones |
| GET    | `/:aid`      | Obtener adopción por ID      |
| POST   | `/:uid/:pid` | Registrar nueva adopción     |

### Sesiones `/api/sessions`

| Método | Ruta                  | Descripción                                |
| ------ | --------------------- | ------------------------------------------ |
| POST   | `/register`           | Registrar nuevo usuario                    |
| POST   | `/login`              | Iniciar sesión (establece cookie JWT)      |
| GET    | `/current`            | Obtener usuario actual desde JWT           |
| GET    | `/unprotectedLogin`   | Login sin protección (solo testing)        |
| GET    | `/unprotectedCurrent` | Usuario actual desde cookie sin protección |

---

## 🔐 Notas de Seguridad

- Las contraseñas se hashean con **bcrypt** (10 rondas de salt)
- La autenticación utiliza **JWT** almacenado en cookies HTTP
- La imagen de Docker se ejecuta con un **usuario sin privilegios de root**
- Toda la configuración sensible se gestiona a través de archivos `.env` por entorno

---
