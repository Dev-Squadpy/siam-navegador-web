# Siam · Sitio oficial

[Visitar la web](https://dev-squadpy.github.io/siam-navegador-web/) · [Repositorio del navegador](https://github.com/Dev-Squadpy/siam-navegador-official)

La sección de widgets muestra la beta 0.35.1 ejecutándose en Windows con tareas de ejemplo. Las seis capturas de la galería de escritorio se tomaron en el portable de Siam 0.31.0 para Windows con un perfil de prueba. La galería móvil procede de la [prueba instrumentada en Android 15](https://github.com/Dev-Squadpy/siam-navegador-official/actions/runs/53190897595). Se capturó el inicio y después se cerró la actividad principal antes de abrir el notch. La galería admite gestos, flechas y ampliación. La demo de la isla es independiente y utiliza datos de ejemplo en memoria. Las transiciones respetan el movimiento reducido.

## Vista previa

Abre index.html en Chrome o ejecuta `python -m http.server 8080` desde la raíz. El sitio es estático y se publica desde la rama main en GitHub Pages.

## Descargas

[Windows x64 · ZIP](https://github.com/Dev-Squadpy/siam-navegador-official/releases/download/v0.35.1/Siam-0.35.1-windows.zip) · [Android Beta · APK](https://github.com/Dev-Squadpy/siam-navegador-official/releases/download/v0.35.1/Siam-0.35.1-android.apk) · [Código fuente](https://github.com/Dev-Squadpy/siam-navegador-official/releases/download/v0.35.1/Siam-0.35.1-source.zip) · [SHA-256](https://github.com/Dev-Squadpy/siam-navegador-official/releases/download/v0.35.1/SHA256SUMS.txt)

Android Beta se instala por separado. El ZIP de Windows es portable y lleva una firma de prueba autofirmada. Comprueba las sumas SHA-256 de los archivos al cambiar de versión.

La sección «Donde lo dejaste» incluye tres capturas de la interfaz de Siam 0.32 a 360 px en Chromium, con datos de prueba. Los enlaces de descarga apuntan a la beta 0.35.1.

En dos arranques de Windows por versión, con perfiles temporales y cuatro procesos, la memoria privada total a los seis segundos fue de 352 y 348 MiB en 0.32.0 y de 338 y 333 MiB en 0.34.0. Son mediciones locales de inicio, sin páginas externas abiertas.

Al comparar 0.33.0 y 0.34.0 con el mismo protocolo y orden alternado, se midieron 328 y 341 MiB frente a 206 y 212 MiB. En 0.34.0 se comprobó la carga del índice con 104.781 reglas de red. No son mediciones de Android.

La captura de Dock muestra el navegador a 360 px con un perfil local. El informe Android contiene los resultados del emulador de la rama 0.35.

En la comparación local de 0.34 y 0.35 registramos 218,0 y 210,6 MiB frente a 206,4 y 211,0 MiB de memoria privada a los seis segundos, en orden alternado con cuatro procesos.
