# Catálogo Interactivo en React

## Descripción

Aplicación web desarrollada con React y TypeScript que permite explorar personajes de una API pública.


## API elegida

- Listado y búsqueda: `https://rickandmortyapi.com/api/character?name=rick`
- Detalle por ID: `https://rickandmortyapi.com/api/character/1`
- No requiere API key.

## Funcionalidades

- Buscador automático por nombre.
- Visualización de personajes mediante tarjetas.
- Paginación de resultados de la API.
- Navegación sin recargar la página.
- Ruta de inicio con grilla de resultados.
- Ruta de detalle para cada personaje.
- Sistema de favoritos con estado global.
- Modo claro y oscuro con Context API.
- Ruta `/login` con formulario validado usando React Hook Form.

## Se Utilizo

- React
- TypeScript
- Vite
- React Router DOM
- React Hook Form
- Context API
- CSS3

## Estructura del proyecto

- `components/`: Componentes reutilizables de la aplicación.
- `context/`: Contexto global de favoritos.
- `hooks/`: Hooks personalizados para consumir la API y usar favoritos.
- `pages/`: Pantallas principales de la SPA.
- `services/`: Funciones para consultar la API.
- `types/`: Interfaces de TypeScript.
- `App.tsx`: Configuración de rutas principales.

## Ejecución del proyecto

Instalar dependencias:

```bash
npm install
```

Ejecutar servidor de desarrollo:

```bash
npm run dev
```

## Autor

Lucas Barcos
# catalogo-react-spa-typescript
