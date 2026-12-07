# Taller de Python

Aplicación web para practicar los 44 ejercicios del taller de algoritmia. Los estudiantes escriben y ejecutan Python en su navegador; no hace falta instalar Python ni contratar un servidor.

**[Abrir el taller de Python](https://alexx00124.github.io/taller-python/)** · [Ver el código en GitHub](https://github.com/alexx00124/taller-python)

## ¿Qué encontrarás?

- **44 ejercicios:** 16 principales y 28 propuestos, organizados según el taller original.
- Un editor de Python con colores y números de línea.
- Ejecución en el navegador, con entrada de datos en el panel de resultado.
- Pistas, explicaciones de errores frecuentes y pruebas orientativas.
- Guardado automático del código en el navegador del estudiante.

Los ejercicios practican comparaciones, ciclos, sumatorias, figuras geométricas, números primos, conversiones, nómina y otros problemas de lógica.

## Cómo empezar a practicar

1. Abre el [taller en línea](https://alexx00124.github.io/taller-python/) y elige un ejercicio.
2. Lee el reto y la pista. Escribe tu solución en el editor.
3. Pulsa **Ejecutar**. Si tu programa usa `input()`, escribe cada respuesta en el panel de resultado y pulsa Enter.
4. Pulsa **Comprobar** para probar tu solución con los ejemplos disponibles. Lee las indicaciones y vuelve a intentarlo si es necesario.

Las comprobaciones ayudan a practicar, pero no sustituyen la revisión de un docente. Dos ejercicios de reflexión requieren revisión manual.

## Tecnologías

El sitio está construido con HTML, CSS y JavaScript. Usa [Pyodide](https://pyodide.org/) para ejecutar Python y [CodeMirror](https://codemirror.net/5/) para el editor. Está publicado con GitHub Pages y necesita conexión a internet para cargar estas herramientas.

## Probar en tu computadora

Desde esta carpeta, ejecuta:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Es necesario usar un servidor local, no abrir `index.html` directamente, para que funcione el entorno de ejecución.

## Publicar gratis en GitHub Pages

1. Crea un repositorio **público** en GitHub.
2. Sube a la raíz del repositorio los archivos de esta carpeta: `index.html`, `styles.css`, `exercises.js`, `app.js`, `worker.js` y este README.
3. En GitHub, entra en **Settings → Pages**. En **Build and deployment**, elige **Deploy from a branch**, selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
4. Espera a que GitHub muestre el enlace público en esa misma sección y ábrelo.

No incluyas las carpetas personales que están fuera de este proyecto. Esta carpeta se puede convertir en un repositorio independiente; no hace falta publicar el repositorio de tu carpeta personal.

## Cómo funciona

- Los retos están agrupados y numerados como en el PDF. Cada uno tiene su propio enlace `#ejercicio-1`, `#ejercicio-1a`, etc. El contenido está centralizado en `exercises.js`, no en carpetas separadas.
- **Ejecutar** solicita cada dato en el panel de resultado cuando el programa llama a `input()`. **Comprobar** ejecuta ejemplos predefinidos; son orientativos y no garantizan que el programa sea correcto en todos los casos. Los dos ejercicios de reflexión requieren revisión manual.
- Si Python produce un error frecuente, se muestra una explicación orientativa en español y, cuando es posible, la línea correspondiente. Para errores no reconocidos se conserva el detalle original. Si falla una prueba, se muestra la entrada, lo esperado, la salida y la pista del ejercicio. Estas explicaciones no identifican todos los errores de lógica.
- El código se guarda automáticamente en el almacenamiento local del navegador, por ejercicio y dispositivo. No hay cuentas, calificaciones ni sincronización entre dispositivos.
- Python se descarga de jsDelivr mediante Pyodide al iniciar cada ejecución; se necesita conexión a internet. Un worker independiente permite detener la ejecución y limita su duración y salida.
- El editor con colores y números de línea utiliza CodeMirror desde jsDelivr. Si no se carga, se conserva un editor de texto sencillo.
- Para la caja registradora se usa una línea de código vacía como señal de fin. En el ejercicio 15 se consideran años de 365 días y meses de 30, como aproximación, no como calendario real.

## Limitaciones

La comprobación busca valores esperados en orden en la salida. No interpreta la intención de la solución y puede aceptar programas incorrectos o rechazar formatos distintos. No usar como evaluación automática definitiva. Los mensajes escritos por `input()` también forman parte de la salida. Las bibliotecas disponibles dependen de Pyodide; el taller está pensado para Python básico, no para acceso al sistema de archivos o servidores.

Para permitir la entrada interactiva en GitHub Pages sin un servidor especial, cada respuesta reinicia el programa y reproduce las respuestas anteriores. Funciona para los ejercicios básicos deterministas del taller, pero no reproduce fielmente programas con aleatoriedad, tiempo, archivos, red u otros efectos externos. **Comprobar** ejecuta cada caso de una sola vez.
