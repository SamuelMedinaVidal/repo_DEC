# Copilot Instructions for Web Development Course Exercises

## Project Overview
This is a **Spanish-language web development course** (2º DAW - Desarrollo de Aplicaciones Web Entorno Cliente) focused on vanilla JavaScript learning. The codebase is organized into progressive "Prácticas" (practices/exercises):
- **Práctica 1**: Basic JavaScript (variables, loops, conditionals, functions, alerts/prompts)
- **Práctica 2**: DOM manipulation (createElement, appendChild, insertBefore, replaceChild, removal)
- **Práctica 2.5**: Event handling and DOM interactions (event attributes, state management)
- **Práctica 3**: Advanced DOM operations (more complex interactions)

## Key Architectural Patterns

### File Organization
- **One activity per file**: Each `ActividadN.js` and `ActividadN.html` pair is a standalone exercise
- **Minimal HTML structure**: HTML files contain only basic scaffolding with `<script>` tag pointing to JS file
- **Spanish naming conventions**: All function names and variable names use Spanish (e.g., `mostrarMensaje()`, `borrarParrafo()`)
- **Self-contained functions**: Each JS file contains 1-5 pure functions with no module imports

### Coding Conventions
- **Function-based**: No classes or prototypes; all code organized as independent functions
- **DOM operations through IDs**: Elements selected via `document.getElementById('elemento_id')`
- **Spanish identifiers**: Functions like `nuevoElemento()`, `insertarElemento()`, `reemplazarElemento()`
- **Camel case with Spanish**: Use `miVariable`, `mostrarAlerta()` not snake_case
- **Direct DOM manipulation**: Prefer native DOM methods over libraries (appendChild, insertBefore, replaceChild, remove)

### Common DOM Patterns
```javascript
// Pattern 1: Get element, create new element, append
let elemento = document.createElement('li');
elemento.textContent = "contenido";
let contenedor = document.getElementById('lista_id');
contenedor.appendChild(elemento);

// Pattern 2: Insert at specific position
let siguienteElemento = primerElemento.nextElementSibling;
contenedor.insertBefore(nuevoElemento, siguienteElemento);

// Pattern 3: Replace and remove
contenedor.replaceChild(nuevoElemento, elementoAntiguo);
elementoAntiguo.remove();

// Pattern 4: Clone nodes
let clon = original.cloneNode(true);  // true = deep clone including children
```

### Event Handling
- **Inline event attributes**: Events attached directly in HTML (e.g., `onmouseover="funcionJS()"`)
- **Alert-based feedback**: Use `alert()` for user feedback in basic exercises
- **No event listeners**: Avoid addEventListener; use inline handlers for this course level

## Development Workflow

### Testing Activities
1. Open HTML file in browser (no build tools required)
2. Interact with elements to trigger JavaScript functions
3. Check console for any errors (F12 Developer Tools)
4. Verify DOM changes visually in inspector

### File Naming
- Activities numbered sequentially: Actividad1.js, Actividad2.js, etc.
- Paired HTML: Each JS typically has a corresponding HTML file
- Spanish language throughout

## Common Pitfalls to Avoid
1. **DOM selector timing**: Ensure elements exist in HTML before JS tries to access them
2. **cloneNode depth**: Remember `cloneNode(true)` for deep copies with children
3. **nextElementSibling usage**: For inserting after specific elements
4. **Spanish naming consistency**: Don't mix Spanish and English in same file
5. **Global scope**: All functions are global; no namespace management

## Key Files for Reference
- [Práctica 1](Práctica%201) - Basic JS patterns
- [Práctica 2](Práctica%202) - DOM creation and manipulation fundamentals
- [Práctica 2.5](Práctica%202.5) - Event handling integration
- [Práctica 3](Práctica%203) - Advanced DOM operations
