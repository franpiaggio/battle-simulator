# Tumulto · Caos

Simulador de batallas 3D para navegador. Armá dos equipos con 36 tipos de personajes, elegí un escenario y arrancá la pelea. En **Caos → Sin sorpresas** podés comparar las habilidades de cada personaje sin eventos aleatorios.

## Jugar

Abrí `index.html` o ejecutá `python3 -m http.server 8000` desde esta carpeta y entrá a http://localhost:8000. El juego incluye sus recursos en el HTML y guarda el progreso en el navegador.

## Pruebas

Con Node.js 22 o posterior, ejecutá `node tests/attacks.cjs` desde la raíz. Las pruebas cubren los 1.296 cruces de personajes, batallas multitudinarias, animaciones y colisiones.
