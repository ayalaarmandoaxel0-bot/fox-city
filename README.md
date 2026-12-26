# Fox City

Red social abierta de videos cortos estilo TikTok **pero diferente**: cualquier persona puede entrar sin registro obligatorio (con un *Pase de Zorro* editable), navegar por **distritos urbanos**, dejar **Huellas** y **Vibras**, crear **Respuestas en Cadena** y publicar videos reales (`MP4`, `WebM`, `MOV`), grabar con cámara o crear *Reels Fox* animados al instante.

## Verla en vivo

- **Vista pública (GitHub Pages):** `https://ayalaarmandoaxel0-bot.github.io/fox-city/`
- **Modo multi-usuario real (Node.js / Render):** incluye `server.js` y `render.yaml` para que varias personas compartan los mismos videos en tiempo real desde distintos celulares y PCs.

## Qué la hace diferente de TikTok

- **Acceso inmediato sin contraseñas:** cualquiera entra con un Pase de Zorro configurable en 1 clic.
- **Distritos de la ciudad:** `Plaza Central`, `Azotea Música`, `Calle Humor`, `Estudio Arte`, `Cocina Nocturna` y `Taller Tech`.
- **Huellas + Vibras:** doble toque para lanzar huellas naranjas animadas y votos rápidos (`Fuego`, `Risa`, `Genio`, `Top`).
- **Respuestas en Cadena:** cualquier video puede continuar el hilo de otro clip con un enlace directo al video original.
- **Estudio Reel Fox integrado:** genera clips animados con beats de audio en vivo (Web Audio API) incluso sin subir archivo.

## Cómo ejecutar el servidor multi-usuario

No requiere instalar paquetes (`0` dependencias externas, Node.js >= 18):

```bash
npm start
```

Luego abre `http://localhost:3000`. La app detecta automáticamente si hay backend disponible; si se publica como sitio estático (como en GitHub Pages), guarda los videos localmente en `IndexedDB`.

### Endpoints API

| Método | Ruta | Función |
|---|---|---|
| `GET` | `/api/health` | Verifica si el servidor multi-usuario está activo |
| `GET` | `/api/videos?district=&q=` | Lista clips filtrados por distrito o búsqueda |
| `POST` | `/api/upload` | Sube un video binario (`video/mp4`, `video/webm`, `video/quicktime`, máx. 60 MB) |
| `POST` | `/api/videos` | Publica la ficha del video en el feed |
| `DELETE` | `/api/videos/:id` | Elimina un video y su archivo en `uploads/` |
| `POST` | `/api/videos/:id/paw` | Suma o resta una Huella |
| `POST` | `/api/videos/:id/vibe` | Envía una Vibra (`Fuego`, `Risa`, `Genio`, `Top`) |
| `POST` | `/api/videos/:id/comments` | Publica un comentario en tiempo real |
