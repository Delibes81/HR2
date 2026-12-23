# Objetos 3D de la propuesta editorial

- `tex.html`: arte provisional de sobres y cajas. Se captura cada bloque como `t_n.png`, `t_l.png`, `b_n.png` y `b_l.png`; aquí entra el empaque real.
- `lib.py`: modelos (sobre, caja, bola disco, bolsa de hielo, aureola) y luces.
- `esc.py`: escenas. Ejemplo: `python3 esc.py cn,cl 1 64` (escenas, tamaño, calidad). El giro: `python3 esc.py spin .8 36 0 26`.

Necesita Python 3.13 y `pip install bpy numpy`. Los PNG se recortan y se guardan como WebP en `public/propuesta-editorial/img`.
