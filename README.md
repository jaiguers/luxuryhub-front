# LuxuryHub - Luxury Real Estate Platform

Una aplicación web moderna y responsive para listar propiedades inmobiliarias de lujo, construida con Next.js, TypeScript y Tailwind CSS.

## 🚀 Características

- **Diseño Responsive**: Optimizado para dispositivos móviles, tablets y desktop
- **Filtros Avanzados**: Búsqueda por nombre, dirección y rango de precios
- **Organización por Ciudad**: Las propiedades se agrupan automáticamente por ciudad
- **Páginas de Detalle**: Vista detallada de cada propiedad
- **Arquitectura Limpia**: Código organizado siguiendo principios SOLID
- **Pruebas Unitarias**: Cobertura de pruebas para servicios y componentes
- **Optimización de Performance**: Carga eficiente de datos y componentes

## 🛠️ Tecnologías Utilizadas

- **Next.js 14**: Framework de React con App Router
- **TypeScript**: Tipado estático para mayor seguridad
- **Tailwind CSS**: Framework de CSS utility-first
- **Axios**: Cliente HTTP para llamadas al API
- **Jest**: Framework de pruebas unitarias
- **React Testing Library**: Utilidades para testing de componentes

## 📋 Prerrequisitos

- Node.js 18+ 
- npm o yarn
- Backend API corriendo en `http://localhost:5000`

## 🔧 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd luxuryhub-front
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   # Crear archivo .env.local
   echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api" > .env.local
   ```

4. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 🏗️ Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página principal
│   └── property/[id]/     # Página de detalle de propiedad
├── components/            # Componentes reutilizables
│   ├── Header.tsx         # Header de la aplicación
│   ├── PropertyCard.tsx   # Tarjeta de propiedad
│   ├── PropertyFilters.tsx # Componente de filtros
│   └── PropertyList.tsx   # Lista de propiedades
├── services/              # Servicios y lógica de negocio
│   ├── api.ts            # Cliente HTTP base
│   ├── propertyService.ts # Servicio de propiedades
│   └── __tests__/        # Pruebas unitarias
├── types/                 # Definiciones de tipos TypeScript
│   └── property.ts       # Tipos de propiedades
└── utils/                 # Utilidades y helpers
```

## 🎯 Funcionalidades Principales

### 1. Lista de Propiedades
- Muestra todas las propiedades disponibles
- Organización automática por ciudad
- Diseño de tarjetas similar a Airbnb
- Información de precio, ubicación y calificación

### 2. Sistema de Filtros
- **Filtro por Nombre**: Búsqueda en el nombre de la propiedad
- **Filtro por Dirección**: Búsqueda en la dirección completa
- **Filtro por Precio**: Rango de precios mínimo y máximo
- **Limpiar Filtros**: Botón para resetear todos los filtros

### 3. Página de Detalle
- Vista completa de la propiedad
- Información detallada (código interno, año, propietario)
- Botón de reserva
- Navegación de regreso a la lista

## 🧪 Pruebas

### Ejecutar Pruebas
```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas en modo watch
npm run test:watch

# Ejecutar pruebas con cobertura
npm test -- --coverage
```

### Estructura de Pruebas
- **Pruebas Unitarias**: Servicios y utilidades
- **Pruebas de Integración**: Componentes principales
- **Mocks**: Simulación de llamadas al API

## 🔄 API Integration

La aplicación se conecta a un backend que debe proporcionar:

### Endpoint de Propiedades
```
GET http://localhost:5000/api/properties
```

### Estructura de Datos
```typescript
interface Property {
  id: string
  name: string
  address: string        // Formato: "Street, City, Country"
  price: number
  codeInternal: string
  year: number
  idOwner: string
  owner: any | null
  createdAt: string
  updatedAt: string
}
```

## 🎨 Diseño y UX

### Principios de Diseño
- **Responsive First**: Diseño mobile-first
- **Consistencia Visual**: Paleta de colores y tipografía uniforme
- **Accesibilidad**: Contraste adecuado y navegación por teclado
- **Performance**: Carga rápida y transiciones suaves

### Componentes Reutilizables
- **PropertyCard**: Tarjeta individual de propiedad
- **PropertyFilters**: Sistema de filtros
- **PropertyList**: Lista agrupada por ciudad
- **Header**: Navegación principal

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo
npm run build        # Construir para producción
npm run start        # Servidor de producción
npm run lint         # Linting del código

# Pruebas
npm test             # Ejecutar pruebas
npm run test:watch   # Pruebas en modo watch
```

## 📱 Responsive Design

La aplicación está optimizada para:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

### Breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## 🔧 Configuración Avanzada

### Variables de Entorno
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
```

### Personalización de Tailwind
El archivo `tailwind.config.js` incluye:
- Colores personalizados (primary)
- Configuración de contenido
- Extensiones del tema

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🆘 Soporte

Si tienes problemas o preguntas:
1. Revisar la documentación
2. Buscar en issues existentes
3. Crear un nuevo issue con detalles del problema

## 🔮 Roadmap

- [ ] Autenticación de usuarios
- [ ] Sistema de favoritos
- [ ] Filtros avanzados (amenities, fechas)
- [ ] Integración con mapas
- [ ] Sistema de reseñas
- [ ] Chat en tiempo real
- [ ] PWA (Progressive Web App)
