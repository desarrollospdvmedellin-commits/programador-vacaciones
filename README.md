# Programador de vacaciones

Programador anual de vacaciones para técnicos y personal del centro de servicio, con el calendario de Colombia y sus festivos.

- Calendario de 12 meses que colorea cada día según cuántas personas están de vacaciones, con alerta cuando se pasa el límite.
- Festivos de Colombia calculados para cualquier año: Ley Emiliani (Ley 51 de 1983), Semana Santa según la Pascua y el festivo de la Virgen de Chiquinquirá (Ley 2578 de 2026, desde 2027).
- Vacaciones parciales: cada periodo se define con una fecha de inicio y un número de días. La página calcula la fecha final y el día de regreso.
- El sábado cuenta como día de vacaciones (se puede cambiar por persona). Domingos y festivos no se descuentan.
- Saldo por persona (15 días por defecto) y botón para copiar la tabla a Excel.

## Uso

Abra `index.html` en el navegador. No necesita instalación.

- Publicada como artifact en claude.ai, la página guarda los datos en la base de datos del artifact.
- Abierta como archivo suelto o en GitHub Pages, los datos se guardan en el navegador (localStorage).
