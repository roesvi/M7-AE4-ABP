# Proyecto "Te lo Vendo" - Pruebas Unitarias en Vue.js

## Descripción del Proyecto

La empresa **"Te lo Vendo"** es un emprendimiento desarrollado por un grupo de jóvenes emprendedores. Este proyecto tiene como objetivo implementar pruebas unitarias utilizando **Vitest** (en lugar de Jest) para garantizar la calidad y funcionalidad de los componentes Vue.js.

## Tecnologías Utilizadas

- **Vue 3** - Framework progresivo para construir interfaces de usuario
- **Vite** - Herramienta de desarrollo rápida para proyectos modernos
- **Vitest** - Framework de testing unitario nativo de Vite
- **Vue Test Utils** - Utilidades oficiales para testing de componentes Vue
- **Testing Library Vue** - Librería adicional para testing

## Estructura del Proyecto

```
src/
├── components/
│   └── Header.vue          # Componente Header con props título y color
├── App.vue                # Componente principal de la aplicación
└── assets/                # Recursos estáticos

test/
└── header.spec.js         # Archivo de pruebas unitarias del componente Header
```

## Requerimientos de Implementación

### 1. Componente Header

Crear un componente Vue llamado `Header` que debe:

- Recibir dos props:
  - `title` (String, requerido): El título a mostrar en el header
  - `color` (String, requerido): El color de fondo del header

**Ubicación**: `src/components/Header.vue`

### 2. Archivo de Pruebas Unitarias

Crear el archivo `header.spec.js` que debe contener dos pruebas:

#### Prueba 1: Verificación del título como prop
```javascript
it('renderiza el título correctamente cuando se pasa como prop', () => {
  // Debe verificar que el título se renderice correctamente
  // cuando se pasa como prop al componente Header
})
```

#### Prueba 2: Verificación del título y color como props
```javascript
it('aplica el título y el color correctamente cuando se pasan como props', () => {
  // Debe verificar que tanto el título como el color
  // se apliquen correctamente al componente Header
})
```

**Ubicación**: `test/header.spec.js`

## Instalación y Ejecución

### Instalación de dependencias
```bash
npm install
```

### Ejecutar la aplicación en modo desarrollo
```bash
npm run dev
```

### Ejecutar las pruebas unitarias
```bash
npm run test
```

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la aplicación construida
- `npm run test` - Ejecuta las pruebas unitarias con Vitest

## Características del Componente Header

El componente `Header` debe:

1. **Recibir props**: `title` y `color`
2. **Renderizar el título**: Mostrar el título recibido como prop
3. **Aplicar estilo**: Usar el color recibido como color de fondo
4. **Estructura HTML**: Contener un elemento `<header>` con un `<h1>` para el título

## Ejemplo de Uso

```vue
<template>
  <Header title="Te lo Vendo" color="#FF0000" />
</template>

<script setup>
import Header from './components/Header.vue'
</script>
```

## Criterios de Aceptación de las Pruebas

Las pruebas deben verificar:

1. ✅ Que el componente renderice correctamente el título recibido como prop
2. ✅ Que el componente aplique correctamente el color de fondo recibido como prop
3. ✅ Que ambos props (título y color) funcionen simultáneamente
4. ✅ Que las pruebas sean ejecutables con el comando `npm run test`

## Estado del Proyecto

- ✅ Componente Header creado con props título y color
- ✅ Archivo header.spec.js creado con pruebas unitarias
- ✅ Configuración de Vitest para ejecución de pruebas
- ✅ Todas las pruebas implementadas según requerimientos

---

**Empresa**: Te lo Vendo
**Desarrolladores**: Grupo de jóvenes emprendedores
**Tecnología**: Vue.js 3 + Vitest
**Estado**: Completado ✅