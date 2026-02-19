# Convenios Internacionales - UNESUM

Visualización interactiva de los convenios internacionales vigentes de la **Universidad Estatal del Sur de Manabí (UNESUM)**, gestionado por la **Dirección de Cooperación e Internacionalización**.

## ✨ Características

- 🗺️ **Mapa Interactivo**: Ubicación de convenios por país con filtrado dinámico.
- 📊 **Panel de Estadísticas**: Gráficas de convenios por año y estado actual (Activo, Caducado, etc.).
- 🔍 **Búsqueda y Filtros**: Filtrado avanzado por país, año, estado y búsqueda de texto.
- 📱 **Diseño Responsivo**: Interfaz optimizada para escritorio y dispositivos móviles.
- 📋 **Vistas Duales**: Alterna entre vista de tarjetas detalladas o tabla compacta.

## 🚀 Tecnologías

- [Svelte 5](https://svelte.dev/)
- [Vite](https://vitejs.dev/)
- [Leaflet](https://leafletjs.com/) (Mapas)
- [PapaParse](https://www.papaparse.com/) (Procesamiento de datos CSV)
- GitHub Pages (Hosting)

## 🛠️ Desarrollo

### Instalación

```sh
npm install
```

### Ejecutar en desarrollo

```sh
npm run dev
```

### Generar archivos para producción

El comando de construcción procesa automáticamente el archivo `convenios.csv` y genera el sitio estático en la carpeta `build/`.

```sh
npm run build
```

## 📄 Datos

Los datos se gestionan a través del archivo `convenios.csv` en la raíz del proyecto. El script `scripts/parse-csv.js` se encarga de convertir estos datos a un formato JSON optimizado durante el proceso de build.

## 👨‍💻 Créditos

Desarrollado por: **paul.amen@unesum.edu.ec**
Dirección de Cooperación e Internacionalización — UNESUM

---
&copy; 2026 Universidad Estatal del Sur de Manabí
