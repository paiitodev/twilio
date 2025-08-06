# Proyecto Twilio

Este es un proyecto de demostración que utiliza la API de Twilio para realizar llamadas telefónicas. El proyecto está estructurado con un backend en Node.js y Express, y un frontend simple en HTML.

## 📋 Descripción

El proyecto implementa funcionalidades básicas de Twilio para:
- Realización de llamadas telefónicas
- Integración con TwiML Bins

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución de JavaScript
- **Express.js** - Framework web para Node.js
- **Twilio SDK** - SDK oficial de Twilio para Node.js
- **dotenv** - Manejo de variables de entorno

### Frontend
- **HTML** - Estructura básica de la interfaz

## 📁 Estructura del Proyecto

```
twilio/
├── backend/
│   ├── app.js              # Archivo principal del servidor
│   ├── package.json        # Dependencias y scripts de Node.js
│   ├── .env               # Variables de entorno (no incluido en Git)
│   └── .env.example       # Ejemplo de variables de entorno
├── frontend/
│   └── index.html         # Interfaz de usuario
├── .gitignore            # Archivos ignorados por Git
└── README.md             # Este archivo
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- **Node.js** (versión 14 o superior)
- **npm** (incluido con Node.js)
- Cuenta de **Twilio** activa
- **Git** instalado en tu sistema

### Paso 1: Clonar el Repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd twilio
```

### Paso 2: Instalar Dependencias

Navega al directorio del backend e instala las dependencias:

```bash
cd backend
npm install
```

### Paso 3: Configurar Variables de Entorno

1. Copia el archivo de ejemplo:
```bash
cp .env.example .env
```

2. Edita el archivo `.env` con tus credenciales de Twilio:
```bash
# Credenciales de Twilio
TWILIO_ACCOUNT_SID=tu_account_sid_aqui
TWILIO_AUTH_TOKEN=tu_auth_token_aqui
TWILIO_PHONE_NUMBER=tu_numero_twilio_aqui

# URL del TwiML Bin
TWIML_BIN_URL=https://handler.twilio.com/twiml/tu_twiml_bin_id_aqui

# URL del servidor
SERVER_URL=http://localhost:3000
```

### Paso 4: Obtener Credenciales de Twilio

1. Regístrate o inicia sesión en [Twilio Console](https://console.twilio.com/)
2. En el Dashboard, encontrarás tu `Account SID` y `Auth Token`
3. Compra un número de teléfono de Twilio o usa uno de prueba
4. Crea un TwiML Bin si es necesario para manejar llamadas

## 🎯 Uso

### Ejecutar el Servidor

Desde el directorio `backend`:

```bash
node app.js
```

El servidor se ejecutará en `http://localhost:3000`

### Acceder a la Aplicación

1. Abre tu navegador web
2. Navega a `http://localhost:3000`
3. Abre el archivo `frontend/index.html` en tu navegador

## 🔧 Configuración Adicional

### Variables de Entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `TWILIO_ACCOUNT_SID` | Identificador de cuenta de Twilio | `ACxxxxxxxxxxxxx` |
| `TWILIO_AUTH_TOKEN` | Token de autenticación de Twilio | `xxxxxxxxxxxxxxxx` |
| `TWILIO_PHONE_NUMBER` | Número de teléfono de Twilio | `+1234567890` |
| `TWIML_BIN_URL` | URL del TwiML Bin para llamadas | `https://handler.twilio.com/twiml/EHxxxxx` |
| `SERVER_URL` | URL base del servidor | `http://localhost:3000` |

## 📝 Scripts Disponibles

En el directorio `backend`, puedes ejecutar:
- `node app.js` - Inicia el servidor de desarrollo


## 🆘 Soporte

Si tienes problemas:

1. Verifica que todas las dependencias estén instaladas
2. Asegúrate de que las credenciales de Twilio sean correctas
3. Revisa la documentación oficial de [Twilio](https://www.twilio.com/docs)
4. Consulta los logs del servidor para errores específicos

## 🔗 Enlaces Útiles

- [Documentación de Twilio](https://www.twilio.com/docs)
- [Twilio Console](https://console.twilio.com/)
- [SDK de Twilio para Node.js](https://www.twilio.com/docs/libraries/node)
- [Express.js Documentation](https://expressjs.com/)

---

**Nota**: Nunca compartas tus credenciales de Twilio públicamente. Asegúrate de que el archivo `.env` esté incluido en tu `.gitignore`.
