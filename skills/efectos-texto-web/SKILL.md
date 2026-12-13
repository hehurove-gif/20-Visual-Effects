---
name: efectos-texto-web
description: Catálogo de 20 animaciones y efectos de texto para web (máquina de escribir, blur in, marcador, contador, glitch, onda, tachar y reemplazar, etc.) con código propio sin dependencias. Úsala siempre que se pida animar texto, títulos o cifras, dar más vida a una landing, elegir un efecto visual o revisar si una animación conviene, aunque no se nombre ningún efecto.
---

# Efectos de texto para web

Código listo en `assets/`: `text-fx.js`, `text-fx.css` y `demo.html` (ábrelo para verlos todos).

## Cómo elegir

1. Pregunta qué debe transmitir el sitio y qué texto quiere destacar. El efecto sirve a ese texto; si no hay motivo, no se anima.
2. Recomienda **uno o dos** por página. Muchos efectos juntos compiten entre sí y se ven como plantilla.
3. Antes de implementar, di cuáles propones, dónde y por qué, y cuáles descartas.
4. No inventes cifras para `count-up` ni "precios anteriores" para `strike-replace`: solo datos reales del cliente.

## Catálogo

| # | `data-fx` | Qué hace | Conviene | Evitar |
|---|---|---|---|---|
| 01 | `typewriter` | Escribe letra por letra con cursor | Frase corta, portafolios, tecnología | Titulares largos: obliga a esperar |
| 02 | `mask-rise` | Cada palabra sube desde una máscara | Titulares editoriales | Párrafos |
| 03 | `scramble` | Signos al azar hasta formar la palabra | Tecnología, ciberseguridad | Salud, mentoría, legal |
| 04 | `gradient-flow` | Color que se desplaza | Una palabra de marca | Texto pequeño (contraste); degradados ajenos a la marca (se lee como hecho por IA) |
| 05 | `word-stagger` | Entrada palabra por palabra | Propuesta de valor | Más de 15 palabras |
| 06 | `blur-in` | De borroso a nítido | Marcas serenas: claridad, bienestar | Bloques grandes (cuesta rendimiento) |
| 07 | `letter-bounce` | Rebote por letra | Infantil, lúdico | Marcas serias |
| 08 | `marker` | Trazo de marcatextos | La condición o beneficio clave | Varios en la misma pantalla |
| 09 | `count-up` | La cifra sube hasta el valor | Prueba social con datos reales (una sola cifra: `1,500`, `4.9`) | Cifras inventadas, precios, rangos |
| 10 | `rotating-word` | Alterna palabras (`data-words="a\|b\|c"`) | Varios roles o beneficios | Si deben leerse todos a la vez |
| 11 | `tracking` | El espaciado se abre | Palabra corta en mayúsculas | Frases |
| 12 | `outline-fill` | Contorno que se rellena | Títulos grandes | Tipografías finas |
| 13 | `glitch` | Separación de color | Videojuegos, eventos | Casi todo lo demás |
| 14 | `wave` | Las letras ondulan | Marcas alegres | Texto informativo |
| 15 | `letter-flip` | Giro 3D por letra | Palabra destacada | Frases largas |
| 16 | `squiggle` | Subrayado ondulado | Acento cercano, hecho a mano | Enlaces (parece error de ortografía) |
| 17 | `extrude` | Relieve en capas | Carteles, retro | Diseños limpios |
| 18 | `zoom-punch` | Golpe de zoom con onda | Lanzamientos, anuncios | Sitios de acompañamiento |
| 19 | `strike-replace` | Tacha y muestra otra (`data-nuevo`) | Cambio de idea o de oferta | Descuentos falsos |
| 20 | `split-halves` | Dos mitades que se juntan | Revelar una palabra | Sobre fondos sin ajustar `--fx-color` |

## Implementar

```html
<link rel="stylesheet" href="text-fx.css">
<h1 data-fx="blur-in">Texto del titular</h1>
<script src="text-fx.js"></script>
```

- En un sitio existente, copia solo las reglas y la función del efecto elegido, no los 20.
- Los efectos que parten el texto (01, 02, 05, 06, 07, 14, 15) esperan texto plano: sin `<em>` ni enlaces dentro.
- Si el elemento ya tiene una animación de entrada, quítala; dos entradas se pisan.
- Colores: `--fx-accent` y `--fx-accent-2` con los de la marca. El subrayado ondulado lleva el color escrito dentro del SVG.

## Accesibilidad (no quitar)

- Con "reducir movimiento" activo el texto se queda quieto y completo.
- Al partir el texto se conserva una copia para lectores de pantalla.
- Nada se repite sin fin: todo termina en 5 segundos o menos, así no hace falta botón de pausa.

## Comprobar antes de entregar

Navegador a 375 px y escritorio, consola sin errores, texto completo al terminar y también con "reducir movimiento".
