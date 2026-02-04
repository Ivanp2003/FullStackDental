# Consultorio Dental Bosch

Sistema de gestión completo para consultorios dentales con frontend en React y backend en Node.js.

## 🏗️ Estructura del Proyecto

```
CONSULTORIO DENTAL BOSCH/
├── Front-Dental-Bosch/     # Frontend en React + Vite
├── Back-Dental-Bosch/      # Backend en Node.js + Express
└── README.md               # Este archivo
```

## 🚀 Tecnologías Utilizadas

### Frontend
- React 18
- Vite
- TailwindCSS
- React Router
- Axios
- React Toastify

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- Cloudinary
- Nodemailer

## 📋 Funcionalidades

### Para Doctores
- Gestión de pacientes
- Agenda de citas
- Historia clínica
- Inventario de medicamentos
- Perfil personalizable

### Para Pacientes
- Agendar citas
- Ver historial médico
- Perfil personal
- Recordatorios automáticos

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js 18+
- MongoDB
- Git

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd CONSULTORIO-DENTAL-BOSCH
```

### 2. Configurar Backend
```bash
cd Back-Dental-Bosch
npm install
```

#### Variables de entorno
Copia `.env.example` a `.env` y configura:
```env
PORT=4000
MONGODB_URI_LOCAL=mongodb://localhost:27017/consultorio
JWT_SECRET=TU_SECRETO_AQUI
# ... otras variables
```

### 3. Configurar Frontend
```bash
cd ../Front-Dental-Bosch
npm install
```

#### Variables de entorno
Copia `.env.example` a `.env` y configura:
```env
VITE_API_URL=http://localhost:4000
VITE_GOOGLE_MAPS_API_KEY=TU_API_KEY_AQUI
```

### 4. Iniciar los servidores

#### Backend
```bash
cd Back-Dental-Bosch
npm start
# o
node src/index.js
```

#### Frontend
```bash
cd Front-Dental-Bosch
npm run dev
```

## 🔐 Cuentas de Prueba

Para crear una cuenta de doctor:
1. Ve a `/login`
2. Haz clic en "Crear una cuenta"
3. Registra tus datos
4. Confirma el email (o verifica en la base de datos)

## 📝 Notas Importantes

- Los archivos `.env` están en `.gitignore` por seguridad
- Las credenciales sensibles deben configurarse en variables de entorno
- El proyecto incluye configuración para producción (Render, Cloudinary, etc.)

## 🤝 Contribuir

1. Fork del proyecto
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit de cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo licencia privada.
