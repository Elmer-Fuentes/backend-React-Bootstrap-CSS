# Backend – Node.js + Express

API REST desarrollada con **Node.js** y **Express** para la gestión de tareas (*Task Manager API*), incorporando middleware de seguridad, control de acceso básico y persistencia temporal de datos en memoria.

---

## 📌 Descripción del Proyecto

Este backend proporciona un conjunto de endpoints REST que permiten realizar operaciones básicas sobre un listado de tareas:

- Consultar tareas registradas
- Agregar nuevas tareas
- Eliminar tareas existentes

La aplicación utiliza:

- **Express** para la creación del servidor
- **CORS** para permitir solicitudes externas
- **Middleware de autorización** para proteger todas las rutas
- **Persistencia en memoria** mediante un arreglo local de objetos

> ⚠️ Nota: La información no se almacena en base de datos; al reiniciar el servidor, los datos se pierden.

---

## ⚙️ Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instaladas las siguientes versiones (o superiores):

- **Node.js:** `v24.13.1`
- **npm:** `v11.8.0`

Puedes verificar tus versiones locales ejecutando:

```bash
node -v
npm -v
```

---

## 📥 Instalación

### 1. Clonar o descargar el repositorio

```bash
git clone <url-del-repositorio>
```

### 2. Navegar a la carpeta del proyecto

```bash
cd backend-React-Bootstrap-CSS
```

### 3. Instalar dependencias

```bash
npm install
```

---

## 🔐 Seguridad — Middleware de Autorización

El backend implementa una validación de seguridad global configurada en `app.js`.

Todas las peticiones HTTP deben incluir el siguiente header de autorización; de lo contrario, el servidor responderá con:

```bash
401 Unauthorized
```

### Header requerido

| Header | Valor |
|--------|-------|
| `authorization` | `123456` |

### Ejemplo en Postman / Frontend

```javascript
headers: {
   authorization: "123456"
}
```

---

## 🚀 Ejecución del Proyecto

Para iniciar el servidor en entorno local:

```bash
npm start
```

El servidor quedará disponible en:

```bash
http://localhost:3000
```

---

## 📡 API Endpoints

Todas las rutas están agrupadas bajo el prefijo:

```bash
/tasks
```

### Endpoints disponibles

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/tasks/getTasks` | Obtiene el listado completo de tareas registradas. |
| `POST` | `/tasks/addTask` | Agrega una nueva tarea con ID generado aleatoriamente. |
| `DELETE` | `/tasks/removeTask/:id` | Elimina una tarea específica según el ID enviado por parámetro. |

---

## 🧩 Estructura Principal del Proyecto

```bash
backend-React-Bootstrap-CSS/
│
├── app.js
├── routes/
│   └── tasks.js
├── package.json
├── package-lock.json
└── .gitignore
```

### Descripción de archivos

- **app.js**  
  Archivo principal del servidor. Configura:
  - Express
  - CORS
  - Middleware de autorización
  - Enrutamiento general

- **routes/tasks.js**  
  Contiene:
  - El arreglo `tasks[]`
  - La lógica CRUD de las tareas
  - Generación de IDs

- **.gitignore**  
  Configurado para excluir archivos innecesarios del repositorio como:

```bash
node_modules/
```

---

## 📝 Persistencia de Datos

Actualmente el proyecto maneja un almacenamiento temporal en memoria mediante un arreglo de objetos JavaScript.

Ejemplo:

```javascript
let tasks = [
   {
      id_: "abc123",
      title: "Mi tarea",
      description: "Descripción de ejemplo"
   }
]
```

> Esto significa que no existe conexión con base de datos en esta versión.

---

## 🛠️ Tecnologías Utilizadas

- Node.js
- Express.js
- CORS
- JavaScript ES6
- npm

---

## 👨‍💻 Autor

Proyecto desarrollado como práctica de construcción de API REST con middleware de seguridad y manipulación de datos.

---

## 📄 Control de Versiones

El proyecto incluye un archivo `.gitignore` configurado para mantener limpio el repositorio, evitando subir dependencias pesadas o archivos innecesarios.

---

## ✅ Estado del Proyecto

✔ Funcional para pruebas locales  
✔ CRUD básico implementado  
✔ Middleware de autorización activo  
✔ Listo para conexión futura con base de datos
