# Mi App Tarjetas de Presentacion

Tarjetas de Presentación - Monster High es una galería interactiva de personajes con las siguientes características:

## Funcionalidades

- Galería de Tarjetas: Visualiza personajes con nombre, edad, especie e imagen.
- Sistema de Votos: Dale like o dislike a cada personaje. Puedes cambiar tu voto en cualquier momento (sumar o restar).
- Agregar Personajes: Usa el botón flotante (esquina inferior derecha) para abrir un modal y agregar nuevos personajes con sus datos.
- Persistencia Local: Todos los votos y personajes agregados se guardan automáticamente en el navegador.
- Sincronización: Los cambios se sincronizan entre pestañas del mismo navegador en tiempo real.


## Estructura Técnica

- Desarrollada con Angular 21 (standalone components)
- Uso de FormsModule para formularios reactivos
- LocalStorage para persistencia de datos
- Diseño responsivo con CSS Grid
- Tema Monster High con colores rosa (#ff007f) y morado (#8b00ff)

##  Cómo Correr en Otro Dispositivo (Primera Vez)

1. Clonar o copiar el proyecto
   cd TarjetasDePresentacion/mi-app

2. Instalar dependencias
   npm install

3. Iniciar el servidor de desarrollo
   ng serve

4. Abrir en el navegador
    Local: http://localhost:4200/
    Desde otro dispositivo en la red: http://<IP-DE-TU-PC>:4200/

5. Usar la aplicación
    Explora las tarjetas existentes
    Vota por tus personajes favoritos
    Agrega nuevos personajes usando el botón flotante

## Notas Importantes
- Los datos se guardan localmente en cada navegador/dispositivo
- Para compartir cambios entre dispositivos en tiempo real se necesaría un backend
- Al limpiar datos del navegador (cache), se pierden los votos y personajes agregados

<img width="874" height="854" alt="image" src="https://github.com/user-attachments/assets/6814943e-2cad-450a-861b-b2a068a57c7b" />

<img width="888" height="874" alt="image" src="https://github.com/user-attachments/assets/8bbfde70-4632-4b03-8022-5a78145238e2" />



