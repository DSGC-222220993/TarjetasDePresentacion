# MiAppNueva

La aplicación

- Frontend: Angular (Standalone Components).

- Estilos: CSS3.

- Backend Falso: Integración con MockAPI para persistencia de datos.

## Preparación del entorno

Antes de empezar, asegúrate de tener instalado Node.js (versión 18 o superior).

1. Clonar e instalar dependencias

git clone https://github.com/tu-usuario/mi-app-nueva.git
cd mi-app-nueva
npm install

2. Configurar MockAPI
Para que el formulario de contacto funcione, necesitas tu propia llave de API:

- Crea una cuenta en mockapi.io.

- Crea un nuevo proyecto y un recurso llamado messages.

- Define el esquema de messages con los campos: email (string), message (string) y date (date).

- Copia tu API Endpoint y pégalo en la variable MOCK_API_URL dentro de src/app/pages/contacto/contacto.ts.

## Uso en local

Para levantar el servidor de desarrollo:

npx ng serve
Navega a http://localhost:4200/. La aplicación se recargará automáticamente si realizas cambios.