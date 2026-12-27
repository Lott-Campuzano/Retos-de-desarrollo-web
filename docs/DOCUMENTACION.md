# Retos de desarrollo web — Documentación completa (Getting Started → Problemas y soluciones)

> Manual de autoservicio para explorar y ejecutar **Retos de desarrollo web** en escritorio o móvil, recorrer los ejercicios (`Diccionario mexicano`, `Herramientas de compositor`, `Referencias`) y resolver problemas sin soporte externo.

- **Sitio web (Vercel):** <https://retos-de-desarrollo-web.vercel.app/>
- **Página de ayuda interactiva:** <https://retos-de-desarrollo-web.vercel.app/ayuda.html>
- **Repositorio:** <https://github.com/Lott-Campuzano/Retos-de-desarrollo-web>

---

## 1. Descripción y arquitectura

**Retos de desarrollo web (RDW)** es una colección de ejercicios prácticos hechos con **HTML, CSS y JavaScript vanilla** (sin frameworks ni build obligatorio), optimizada para escritorio y móvil con tipografía legible (`Atkinson Hyperlegible` + `JetBrains Mono`) y tema adaptativo claro/oscuro.

```text
Retos-de-desarrollo-web/
├── index.html                  # Portada principal con splash y lista de retos
├── ayuda.html                  # Centro de ayuda interactivo (autoservicio)
├── referencias.html            # Referencias y documentación de estudio
├── icon.svg                    # Escudo RDW
├── idea1 Diccionario/          # Reto 1: Diccionario mexicano
├── idea2 Compositor/           # Reto 2: Herramientas de compositor
├── src/
│   ├── estilos.css             # Tema adaptativo, diseño móvil y ayuda (.rdw-help-*)
│   ├── app.js                  # Interacción de la pantalla splash
│   └── help.js                 # Filtro progresivo de ayuda.html
└── docs/
    └── DOCUMENTACION.md        # Este manual completo
```

---

## 2. Getting Started (Inicio rápido)

### Requisitos

- Cualquier navegador moderno (escritorio o móvil).
- Sin build ni instalación de paquetes.

### Ejecutar localmente

```bash
# 1. Clonar el repositorio
git clone https://github.com/Lott-Campuzano/Retos-de-desarrollo-web.git
cd Retos-de-desarrollo-web

# 2. Servir localmente (recomendado para rutas y audio)
python3 -m http.server 4173
```

Abre `http://localhost:4173` y pulsa **Entrar**.

---

## 3. Problemas comunes y soluciones (sin necesidad de soporte)

### 1. La pantalla splash no desaparece al abrir
- **Causa:** Debes pulsar el botón **Entrar** para acceder al índice, o JavaScript está deshabilitado.
- **Solución:** Pulsa **Entrar** (o recarga con `Ctrl+Shift+R` si quedó en caché un `src/app.js` anterior).

### 2. El reproductor de audio no suena
- **Causa:** Políticas de audio del navegador o dispositivo silenciado.
- **Solución:** Pulsa directamente el botón Play del reproductor y verifica que el volumen de la pestaña y del móvil estén activos.

### 3. Alguno de los retos (`Diccionario` o `Compositor`) muestra error 404 en local
- **Causa:** Espacios en el nombre de carpeta si abres una ruta mal codificada.
- **Solución:** Entra siempre mediante los enlaces del índice (`index.html`), que usan `%20` correctamente (`idea1%20Diccionario/index.html`).

### 4. El texto o botones se ven muy grandes o desalineados en móvil
- **Causa:** Caché antigua de `src/estilos.css`.
- **Solución:** Haz recarga forzada en el navegador móvil para cargar el diseño adaptable actual (`375px+` sin desbordamiento horizontal).

### 5. Las fuentes (`Atkinson Hyperlegible` / `JetBrains Mono`) no cargan offline
- **Causa:** Se cargan desde Google Fonts en línea.
- **Solución:** Los retos y la ayuda siguen funcionando con fuentes de respaldo del sistema.

### Checklist de autodiagnóstico (5 pasos)
1. ¿Abriste el sitio desde `http://localhost:4173` o `https://retos-de-desarrollo-web.vercel.app/`?
2. ¿Hiciste recarga forzada (`Ctrl+Shift+R`) si ves estilos viejos?
3. ¿Navegaste a los retos usando los enlaces de `index.html`?
4. ¿Comprobaste que JavaScript esté habilitado?
5. ¿Revisaste `F12 → Console` en caso de algún error de carga?

---

## 4. Contacto oficial (únicos medios)

| Canal | Enlace / Dirección | Qué incluir |
| --- | --- | --- |
| **GitHub Issue** | <https://github.com/Lott-Campuzano/Retos-de-desarrollo-web/issues/new> | Reto afectado, dispositivo (móvil/escritorio) y navegador |
| **Correo electrónico** | [lott-campuzano@proton.me](mailto:lott-campuzano@proton.me) | Asunto `[RDW] ...` |

---

Hecho con <3 por [Lott Campuzano](https://lott-campuzano.vercel.app/)
