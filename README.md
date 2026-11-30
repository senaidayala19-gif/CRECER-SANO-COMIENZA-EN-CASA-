# Crecer sano comienza en casa

Sitio estático preparado para GitHub Pages.

## Publicación
1. Crea un repositorio en GitHub y sube el contenido de esta carpeta conservando las carpetas.
2. En el repositorio abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/ (root)`. Guarda.
5. Abre la URL que GitHub Pages mostrará cuando termine la publicación.

El archivo `index.html` está en la raíz y usa rutas relativas para admitir una URL de proyecto como `usuario.github.io/nombre-del-repositorio/`.

## Consideraciones
- No requiere backend ni compilación.
- El progreso y las respuestas se guardan en LocalStorage del navegador; no se sincronizan ni se envían a docentes.
- Los foros son reflexiones individuales. Para interacción y recepción de entregas se requiere un servicio externo.
- El temporizador y límite de intentos funcionan en el navegador y no constituyen una evaluación segura contra manipulación.
- Las tipografías se cargan desde Google Fonts; el sitio mantiene su contenido si no hay conexión a ese servicio.


## Identidad visual
- `assets/images/logo-curso.jpeg`: logo del curso, utilizado en la bienvenida y el pie de página.
- `assets/images/logo-universidad.jpeg`: logo institucional, utilizado en el encabezado y el pie de página.
- Las imágenes se referencian mediante rutas relativas para que funcionen en GitHub Pages desde un repositorio de proyecto.
