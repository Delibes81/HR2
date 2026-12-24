# Objetos 3D de la propuesta editorial

- `tex.html`: arte de sobres (redibujado a partir de las fotos del empaque real) y de cajas (provisional). `node capturar.js` lo convierte en `t_n.png`, `t_l.png`, `b_n.png` y `b_l.png`.
- `lib.py`: modelos (sobre, caja, bola disco, bolsa de hielo, aureola) y luces.
- `esc.py`: imágenes fijas. Ejemplo: `python3 esc.py cn,cl 1 56` (escenas, tamaño, calidad). Giro de cruda a sagrada: `python3 esc.py spin .78 14 0 128`.
- `sec.py`: secuencias animadas `llega` (50 cuadros, más intermedios como `19.5` entre el 0 y el 41, sin el 47 ni el 48), `cn` y `cl` (20), `mix` (18) y `vaso` (44). Ejemplo: `python3 sec.py vaso .6 18 0-43 salida/vaso`.

Necesita Python 3.13, `pip install bpy numpy` y Playwright. Los PNG se recortan y se guardan como WebP (la bola, como AVIF) en `public/propuesta-editorial-2/img`.
