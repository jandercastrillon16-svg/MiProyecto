# Catálogo de Autos Exclusivos - Blazor

Este proyecto es una **aplicación web en Blazor** que muestra un catálogo de autos de lujo, permite agregarlos a un carrito de compras y calcular el total.  

El proyecto está diseñado con **componentes reutilizables** y usa `AppLayout` para manejar el menú de navegación y la estructura de la página.

---

## 📂 Estructura del proyecto

MiProyecto/
│
├─ Components/
│ ├─ AutoCard.razor -> Componente para mostrar cada auto
│ ├─ MyNavMenu.razor -> Componente del menú de navegación
│ ├─ NavItem.cs -> Clase que representa un item del menú
│ └─ MiApp.razor -> Componente principal del catálogo y carrito
│
├─ Layout/
│ └─ AppLayout.razor -> Layout principal de la aplicación
│
├─ Pages/
│ └─ Index.razor -> Página de inicio, renderiza MiApp
│
├─ wwwroot/
│ └─ images/ -> Carpeta con las imágenes de los autos
│
├─ App.razor -> Configuración del router
└─ Program.cs -> Configuración de Blazor

---

## ⚙️ Tecnologías usadas

- [.NET 9](https://dotnet.microsoft.com/) con Blazor WebAssembly
- C#
- HTML y CSS
- Blazor Components (`.razor`)

---

## 🚀 Cómo ejecutar el proyecto

1. Abrir la terminal o CMD en la carpeta raíz del proyecto (`MiProyecto/`).
2. Restaurar dependencias (si es necesario):

```bash
dotnet restore
dotnet run
📝 Características

Menú de navegación con items Inicio, Catálogo y Contacto.

Catálogo de autos con información: nombre, marca, modelo, año, precio y foto.

Componente AutoCard para mostrar cada auto.

Carrito de compras:

Agregar autos al carrito.

Eliminar autos del carrito.

Calcular total en pesos colombianos (COP).

Layout centralizado usando AppLayout.📝 Características

Menú de navegación con items Inicio, Catálogo y Contacto.

Catálogo de autos con información: nombre, marca, modelo, año, precio y foto.

Componente AutoCard para mostrar cada auto.

Carrito de compras:

Agregar autos al carrito.

Eliminar autos del carrito.

Calcular total en pesos colombianos (COP).

Layout centralizado usando AppLayout.

📌 Notas

Las imágenes deben estar dentro de wwwroot/images/ y la ruta en MiApp.razor debe comenzar con /images/.

No se implementa login: la aplicación siempre muestra el catálogo y el carrito.

Los componentes están pensados para ser reutilizables en otras páginas o proyectos.

👤 Autor
        
JANDER CASTRILLON

📄 Licencia

Este proyecto es para fines educativos y de demostración.
