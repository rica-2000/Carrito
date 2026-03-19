# Carrito de Compras - Proyecto React

Este proyecto es una aplicación de carrito de compras desarrollada como práctica utilizando **React** y **Vite**.

## Descripción

La aplicación permite a los usuarios visualizar una lista de productos obtenidos de una API externa y agregarlos a un carrito de compras. Utiliza temas fundamentales de React como el manejo de estado global mediante **Context API** y Hooks.

## Características Principales

- **Integración con API**: Los productos se obtienen dinámicamente desde [Fake Store API](https://fakestoreapi.com/).
- **Manejo de Estado Global**: Implementación de `ProductContext` para la lista de productos y `CarritoContext` para la gestión de los artículos seleccionados.
- **Navegación**: Separación entre la vista de compras (`ComprasPage`) y la vista del carrito (`CarritoPage`).
- **Componentes Reutilizables**: Uso de componentes como `NavBar` y `Card` para una interfaz modular.

## Tecnologías Utilizadas

- React
- Vite
- CSS (Estilos personalizados)
- JavaScript (ES6+)

## Instalación y Uso

1. Instala las dependencias del proyecto:

   ```bash
   npm install
   ```

2. Ejecuta el entorno de desarrollo:
   ```bash
   npm run dev
   ```
