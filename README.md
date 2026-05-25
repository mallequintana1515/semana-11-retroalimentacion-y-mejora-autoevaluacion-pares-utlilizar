# Proyecto Semana 11

Este proyecto web permite revisar la organizacion de archivos y la integridad de datos simples usando archivos CSV y JSON.

## Estructura

- `index.html`: pagina principal del proyecto.
- `css/styles.css`: estilos visuales de la pagina.
- `js/app.js`: carga de datos, tablas y validaciones.
- `data/produccion_base.csv`: datos base de produccion.
- `data/inventario_base.json`: datos base de inventario.
- `evidencias/`: carpeta para evidencias de entrega.
- `reportes/`: carpeta para salidas o reportes generados.
- `mejoras_semana11.md`: checklist, revision por pares, mejora aplicada y reflexion final.

## Como ejecutar

1. Abrir la carpeta del proyecto en Visual Studio Code.
2. Abrir `index.html` con Live Server.
3. Revisar las tablas y el panel de estado de integridad.

Tambien se puede abrir `index.html` directamente en el navegador. Si el navegador bloquea la lectura de archivos locales, la pagina usa datos de respaldo iguales a los archivos de la carpeta `data`.

## Validaciones incluidas

- Encabezados claros en el CSV.
- Campos obligatorios completos.
- Cantidades y stock sin valores negativos.
- Identificadores sin duplicados.
- Mensajes claros sobre el estado de integridad.
