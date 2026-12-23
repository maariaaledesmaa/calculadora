# Calculadora

Calculadora con el aspecto y el comportamiento de la calculadora del iPhone, pensada para instalarse como **PWA** y abrirse a pantalla completa, sin barras del navegador y sin conexión.

Es una calculadora completamente funcional: operaciones básicas con precedencia (también pulsando = entre ellas), porcentaje, cambio de signo, borrado deslizando sobre el display e historial editable (Editar, Eliminar, Borrar todo), con las mismas medidas, colores y símbolos que la original.

> **Web:** https://maariaaledesmaa.github.io/calculadora/

## Instalar en el iPhone

1. Abre la web anterior en **Safari**.
2. Pulsa **Compartir** y elige **Añadir a pantalla de inicio**.
3. Abre la app desde el icono: se muestra a pantalla completa y funciona sin conexión.

Conviene tener activado **Ajustes › General › Fecha y hora › Ajustar automáticamente**, porque la app usa la hora local del dispositivo.

## Ajustes

El **Modo práctica** es un tutorial en tiempo real sobre la propia calculadora: indica qué tecla tocar y explica qué pasa en cada paso. No guarda nada en el historial.

Los cronómetros aparecen encima de la operación (inicio a la izquierda, final a la derecha) y se ocultan pulsando en cualquier parte (la duración se elige en ajustes; con 0 basta un toque). En ajustes también se puede mostrar entre ellos el minuto de la revelación.


El icono del reloj (arriba a la izquierda) abre los ajustes cuando la app está en modo normal. Allí se configuran los tiempos, los cronómetros y la pantalla, y hay un botón para volver a los valores por defecto.

La **Guía de la técnica** está dentro de la propia app, en el primer apartado de los ajustes. Sus valores se actualizan con lo que configures.

## Estructura

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Toda la app: estilos, lógica y ajustes en un único archivo, sin dependencias |
| `manifest.webmanifest` | Datos de la PWA: nombre, iconos, pantalla completa y orientación vertical |
| `sw.js` | Service worker que guarda la app para usarla sin conexión |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | Iconos de la app |
| `icon0-180.png`, `icon0-192.png`, `icon0-512.png` | Opcionales: si existen, se usan en lugar de los iconos anteriores |
| `.nojekyll` | Hace que GitHub Pages sirva los archivos tal cual |

## Probar en local

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Los service workers solo funcionan en `localhost` o con HTTPS.

## Actualizar la app

Si cambias `index.html`, sube también el número de versión de la caché en `sw.js` (`calc-v3`, `calc-v4`…) para que los móviles que ya la tienen instalada descarguen la versión nueva. Si aun así se ve la anterior, cierra la app del todo y ábrela de nuevo.

## Notas

- Todo el almacenamiento (ajustes e historial) es local, en el propio dispositivo. No hay servidor ni se envía ningún dato.
- Hecha para uso en espectáculos de magia. No es una réplica oficial ni está afiliada a Apple; el icono de la app es propio.
