# Streaming v3

Copia independiente de Temporadas de Nosotros. Conserva los nombres ficticios, diseño, textos, juegos y catálogo original de 12 películas y 3 series. No contiene pedidos de clientes existentes.

Se conservan las ocho canciones originales y se agregan los MP3 proporcionados:

| Canción | Película |
|---|---|
| Christina Perri — A Thousand Years | Encerrados en Pijama |
| Ed Sheeran — Photograph | Nueva Ciudad, Mismo Nosotros |

Los archivos se copiaron completos, sin recortes ni cambios de calidad. Las rutas y títulos se configuran en `plantilla/config.js` para pedidos nuevos y en `docs/demo-regalo/config.js` para la demo.

## Compatibilidad

El reproductor, estilos, juegos, páginas y videos optimizados se copian de streaming 2. Se conservan H.264, reproducción inline, inicio de sonido por interacción, rutas relativas y almacenamiento separado por carpeta. La demo conserva el acceso del original: cualquier contraseña no vacía, con respuestas libres a los retos.

## Uso local

```powershell
node herramientas/preview.cjs
```

Abrir `http://127.0.0.1:8803/demo-regalo/` o `http://127.0.0.1:8803/streaming-us-3/demo-regalo/`.

```powershell
node herramientas/pedido.cjs nombre-del-pedido
node herramientas/verificar.cjs
```

Cada pedido nuevo usa medios compartidos en `docs/comun/` y sus propios medios en `docs/nombre-del-pedido/assets/`. Para regenerar páginas sin sobrescribir la configuración: `node herramientas/pedido.cjs nombre-del-pedido --actualizar URL_BASE_PUBLICA`.

## Publicación

Repositorio independiente: https://github.com/rotfflores/streaming-us-3

Demo: https://rotfflores.github.io/streaming-us-3/demo-regalo/

GitHub Pages publica `main /docs`, con HTTPS. Los metadatos de la demo y el generador de pedidos utilizan esta dirección pública.

El dominio `streaming-us-3.rotfstudio.com` y su proxy de Cloudflare están pendientes de acceso al panel. No se incluye CNAME hasta configurar el dominio.

Para reproducir la configuración de red de streaming 2 se requiere configurar el subdominio nuevo en GitHub Pages y crear su propio CNAME de Cloudflare hacia `rotfflores.github.io`, con el proxy activado. Después, regenerar metadatos con `node herramientas/pedido.cjs demo-regalo --actualizar https://streaming-us-3.rotfstudio.com/` y ajustar la URL por defecto del generador. No cambiar registros ni repositorios de las instalaciones existentes.
