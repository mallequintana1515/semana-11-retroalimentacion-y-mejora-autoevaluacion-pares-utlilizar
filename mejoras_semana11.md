# Semana 11: Retroalimentacion y mejora del artefacto de datos

## Checklist de mejora

- [x] El proyecto abre correctamente en VS Code.
- [x] La estructura de carpetas esta organizada.
- [x] Los archivos CSS, JS y data estan separados correctamente.
- [x] El archivo CSV tiene encabezados claros.
- [x] El archivo JSON tiene estructura valida.
- [x] No hay datos vacios sin justificar.
- [x] No hay cantidades negativas incorrectas.
- [x] No hay datos duplicados innecesarios.
- [x] El sistema muestra mensajes claros sobre la integridad de datos.
- [x] El README explica como ejecutar el proyecto.
- [x] Se aplico al menos una mejora al proyecto.

## Revision por pares

Nombre del companero: mellerly quintana

Fortaleza encontrada: El proyecto presenta los archivos separados por funcion y permite revisar la informacion en tablas claras.

Sugerencia de mejora: Agregar mensajes automaticos que indiquen si los datos tienen campos vacios, duplicados o cantidades negativas.

Aspecto que recomienda revisar: Validar que el archivo CSV y el archivo JSON mantengan datos completos y coherentes.

## Mejora aplicada

Archivo modificado: `js/app.js`

Cambio realizado: Se agregaron validaciones para revisar encabezados, campos obligatorios, cantidades negativas, stock negativo e identificadores duplicados. Tambien se muestran mensajes claros en la pagina principal.

Por que esta mejora fortalece la integridad u organizacion de la informacion: La mejora permite detectar errores comunes en los datos antes de usarlos en el sistema. Asi, la informacion presentada es mas confiable y el proyecto queda mejor organizado porque los datos, la logica y la presentacion estan separados.

## Reflexion final

Organizar bien los archivos de un proyecto es importante porque permite entender rapidamente donde esta cada parte del sistema. En este trabajo se separaron los estilos en la carpeta `css`, la logica en `js`, los datos en `data` y las evidencias en su propia carpeta. Aprendi que un archivo CSV debe tener encabezados claros y registros completos, mientras que un archivo JSON debe conservar una estructura valida con campos obligatorios bien definidos. Mantener la integridad de la informacion significa evitar datos vacios, duplicados innecesarios o cantidades negativas que puedan afectar los resultados del sistema. La mejora aplicada fue agregar validaciones en JavaScript para revisar el CSV y el JSON, y mostrar mensajes claros sobre el estado de los datos. Esta mejora es importante porque ayuda a encontrar errores antes de que la informacion sea usada por la pagina. En proyectos web reales, esta practica facilita el mantenimiento, mejora la confianza en los datos y permite que otros companeros comprendan el proyecto con mayor facilidad.
