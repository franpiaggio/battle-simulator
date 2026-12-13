<div align="center">

# Battle Falopa Simulator

**¿Cuántas abuelas hacen falta para frenar a dos patos piratas?**

[**▶ Jugar en el navegador**](https://battle-falopa-simulator.fpiaggio.chatgpt.site/) · [Cómo jugar](#cómo-jugar) · [Correr en local](#correr-en-local)

<a href="https://battle-falopa-simulator.fpiaggio.chatgpt.site/"><img src="docs/ojotas.gif" width="800" alt="En Ojotas al abordaje, las abuelas lanzan sus chancletas contra los patos piratas"></a>

*Ojotas al abordaje* · 9 abuelas contra 2 patos piratas

</div>

Armá dos equipos, elegí dónde arranca cada personaje y tocá **Batalla**. Cuando empieza la pelea, las tropas se mueven solas. Podés seguir de cerca a una de ellas, ver el choque en cámara lenta y volver a probar con otra formación.

Hay **36 personajes** con ataques propios. La chancleta de la abuela rebota entre tres rivales distintos. La pizza atrae a uno con la muzzarella y cura a un compañero. El carpincho contagia fiaca.

## Cómo jugar

1. En **Libre**, abrí **Duelos** y elegí *El 42 a Nordelta*. Son cuatro bondis contra doce carpinchos.
2. Tocá **Batalla**. Elegí un bondi para seguirlo y bajá la velocidad a **¼×** para ver el impacto.
3. Volvé a **Editar** y cambiá la formación. Probá separar a los carpinchos para que un solo bondi no se lleve puesto a todo el grupo.

Para armar tu propia pelea, tocá **Desde cero**. Elegí una ficha y tocá el lado azul o el rojo. Mantené presionado y arrastrá para dibujar filas.

| Si querés… | Probá |
| --- | --- |
| Comparar dos ataques sin interferencias | **Caos → Sin sorpresas** en modo Libre |
| Ver una pelea sin armar equipos | **Azar → Batalla** |
| Ganar con un presupuesto limitado | **Campaña** · 8 niveles con mejoras entre victorias |
| Probar una batalla multitudinaria | **Duelos → 3.000 en el campo** · 1.500 pingüinos por lado |

### ¿Por qué están bailando todos?

*Casamiento de tu prima* es uno de los ocho eventos de **Caos**. Afecta a los dos bandos, incluso si no hay una bola de espejos en el campo. Podés dejar los eventos al azar, elegir uno para repetirlo o apagarlos. **Reiniciar** conserva el sorteo de la pelea. **Revancha** hace uno nuevo.

<p align="center">
  <img width="49%" src="docs/carrera.jpg" alt="Caracoles turbo y paltas skaters chocan al atardecer">
  <img width="49%" src="docs/nieve.jpg" alt="Los lavarropas atrapan a sus rivales en burbujas sobre la nieve">
</p>

## Controles

| Acción | Celular | Computadora |
| --- | --- | --- |
| Colocar tropas | Tocá o arrastrá una ficha | Hacé clic o arrastrá |
| Seguir a un personaje en combate | Tocá el personaje | Hacé clic sobre él |
| Acercar o alejar | Pellizcá con dos dedos | Rueda del mouse |
| Pausar y continuar | Botón de pausa | Espacio |
| Deshacer un cambio | Flecha de deshacer | Z |
| Encuadrar ambos equipos | Botón de encuadre | F |

## Correr en local

El juego y sus recursos están incluidos en [index.html](index.html). Podés abrirlo directamente o servirlo por HTTP con Python 3.

```sh
git clone https://github.com/franpiaggio/battle-simulator.git
cd battle-simulator
python3 -m http.server 8000 --bind 127.0.0.1
```

Abrí [localhost:8000](http://localhost:8000). La vista 3D usa Three.js y WebGL 2. Si el navegador no ofrece WebGL 2, el juego cambia a una vista 2D con fichas. El progreso se guarda en el navegador para cada sitio, así que la partida local y la web son independientes.

## Pruebas

Desde la raíz del repositorio, con Node.js 22 o posterior, ejecutá el siguiente comando. No requiere instalar paquetes.

```sh
node tests/attacks.cjs
```

[La suite](tests/attacks.cjs) simula los 1.296 cruces de personajes, incluidas las peleas entre iguales, y cuatro batallas de 432 unidades. También revisa la preparación del golpe, los efectos de las habilidades y la superposición de los cuerpos con y sin Caos. Las pruebas se ejecutan sobre la simulación y no evalúan la calidad visual del renderizado.
