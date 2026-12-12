# PETROPERÚ Conecta — Caso de Estudio HCI

Plataforma web prototipada en **HTML5, CSS3 y JavaScript Vanilla** enfocada en optimizar la experiencia digital (UX/UI) en la comercialización y abastecimiento de combustibles para tres segmentos diferenciados de usuarios.

## 1. Arquitectura de Entregables

1. **Bocetos UX en Baja Fidelidad (`/bocetos`):**
   - `wireframe-conductor.html`: Distribución estructural para conductores particulares.
   - `wireframe-transportista.html`: Esquema de planificación de rutas y stock en carretera.
   - `wireframe-empresa.html`: Arquitectura de gestión mayorista y auditoría documental.
   - Diseñados estrictamente en escala de grises (`css/wireframes.css`) sin estilos definitivos.

2. **Aplicativo Web Final (Alta Fidelidad):**
   - `index.html`: Portal de acceso unificado y navegación entre perfiles y entregables.
   - `conductor.html`: Gestión vehicular, comparador de octanajes, búsqueda por distrito y asistente IA explicable.
   - `transportista.html`: Planificador de corredores logísticos, mapa vectorial SVG, rutas frecuentes y recomendador de paradas.
   - `empresa.html`: Cotizador mayorista en tiempo real, auditoría preventiva de documentos y seguimiento de estados.

## 2. Principios de Interacción Humano-Computadora (HCI) Aplicados

- **Regla Cromática 60-30-10:** 60% blanco/gris claro (`#F8FAFC`) para reducir carga cognitiva, 30% azul oscuro institucional (`#0B2545`) para jerarquía y navegación, y 10% naranja (`#F26419`) para affordance de acciones principales.
- **Visibilidad del Estado del Sistema:** Indicadores de stock en ruta, contadores KPI de pedidos (`Pendiente`, `Aprobado`, `Entregado`) y notificaciones toast inmediatas.
- **Control y Libertad del Usuario:** Todas las sugerencias de Inteligencia Artificial son simulaciones transparentes que explican el motivo de su recomendación y permiten al usuario aceptarlas o rechazarlas libremente.
- **Prevención de Errores y Constraints:** Validación en formularios (volúmenes mínimos mayoristas, años vehiculares válidos, documentos obligatorios) antes del envío.
- **Reconocimiento antes que Recuerdo:** Listas precargadas de vehículos habituales y acceso directo a rutas frecuentes guardadas.

## 3. Publicación en GitHub Pages

1. Crea un nuevo repositorio público en GitHub llamado `petroperu-conecta`.
2. Sube toda la estructura de carpetas (`index.html`, `conductor.html`, `transportista.html`, `empresa.html`, `bocetos/`, `css/`, `js/`, `img/`, `README.md`) manteniendo las rutas relativas intactas.
3. Ingresa a **Settings > Pages** dentro del repositorio.
4. En **Source**, selecciona `Deploy from a branch`, elige la rama `main` y la carpeta `/ (root)`, y haz clic en **Save**.
5. En menos de 2 minutos el sitio estará activo en `https://<tu-usuario>.github.io/petroperu-conecta/`.

---
*Nota: Los precios, volúmenes, estaciones y respuestas de IA presentados en este proyecto son datos ficticios desarrollados exclusivamente con fines académicos.*
