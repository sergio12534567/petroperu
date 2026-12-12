/**
 * Base de datos ficticia centralizada para demostración académica (HCI)
 * Los precios, volúmenes y estaciones son referenciales y no representan datos oficiales.
 */

const PETRO_DATA = {
  // Catálogo de combustibles para conductores particulares
  combustibles: [
    {
      id: "gasohol-regular",
      nombre: "Gasohol Regular",
      octanaje: "90 Octanos",
      precioGalon: 15.89,
      tipoMotor: ["gasolina_estandar"],
      badge: "Uso Urbano",
      descripcion: "Formulación equilibrada para motores de compresión estándar y desplazamientos diarios en ciudad.",
      beneficios: ["Rendimiento económico", "Cumple normativa ambiental vigente"]
    },
    {
      id: "gasohol-premium",
      nombre: "Gasohol Premium",
      octanaje: "96 Octanos",
      precioGalon: 17.45,
      tipoMotor: ["gasolina_turbo", "gasolina_alta_compresion"],
      badge: "Alto Desempeño",
      descripcion: "Aditivado de última generación para motores modernos, inyección directa y turbocompresores.",
      beneficios: ["Mayor limpieza de inyectores", "Previene el cascabeleo del motor", "Máxima potencia"]
    },
    {
      id: "diesel-db5",
      nombre: "Diésel DB5 S-50",
      octanaje: "Bajo Azufre (<50 ppm)",
      precioGalon: 16.20,
      tipoMotor: ["diesel_ligero", "diesel_pesado"],
      badge: "SUV / Pick-up / Carga",
      descripcion: "Combustible destilado de bajo contenido de azufre ideal para camionetas SUV, Pick-up y transporte.",
      beneficios: ["Protege filtros de partículas (DPF)", "Mayor torque en pendiente"]
    }
  ],

  // Estaciones de servicio urbanas (Conductores)
  estacionesUrbanas: [
    {
      id: "est-1",
      nombre: "Estación Red Conecta - Av. Javier Prado",
      distrito: "San Isidro",
      distanciaKm: 1.4,
      estado: "Abierto 24h",
      servicios: ["Tienda", "Aire/Agua", "Pago QR"],
      precios: { "gasohol-regular": 15.85, "gasohol-premium": 17.40, "diesel-db5": 16.15 }
    },
    {
      id: "est-2",
      nombre: "Estación Red Conecta - Av. Elmer Faucett",
      distrito: "Callao",
      distanciaKm: 3.8,
      estado: "Abierto 24h",
      servicios: ["Lavado", "Aire/Agua"],
      precios: { "gasohol-regular": 15.69, "gasohol-premium": 17.25, "diesel-db5": 15.99 }
    },
    {
      id: "est-3",
      nombre: "Estación Red Conecta - Panamericana Sur Km 18",
      distrito: "Villa El Salvador",
      distanciaKm: 6.2,
      estado: "Abierto 24h",
      servicios: ["Tienda", "Minimarket", "Lubricantes"],
      precios: { "gasohol-regular": 15.79, "gasohol-premium": 17.35, "diesel-db5": 16.10 }
    },
    {
      id: "est-4",
      nombre: "Estación Red Conecta - Av. Alfredo Mendiola",
      distrito: "Los Olivos",
      distanciaKm: 5.1,
      estado: "Abierto 24h",
      servicios: ["Aire/Agua", "Pago QR"],
      precios: { "gasohol-regular": 15.75, "gasohol-premium": 17.30, "diesel-db5": 16.05 }
    }
  ],

  // Corredores logísticos y estaciones en carretera (Transportistas)
  rutasCorredores: [
    {
      id: "lima-trujillo",
      origen: "Lima",
      destino: "Trujillo",
      distanciaTotal: "560 km",
      tiempoEstimado: "8h 30m",
      estaciones: [
        {
          id: "tr-1",
          nombre: "Paradero Logístico Chancay",
          km: 82,
          stockDiesel: "Alto (92%)",
          nivelStock: "alto",
          precioDiesel: 16.05,
          patioManiobras: true,
          recomendada: false,
          motivoIA: "Tramo inicial; el tanque suele salir lleno desde Lima."
        },
        {
          id: "tr-2",
          nombre: "Estación Pesada Huarmey Norte",
          km: 295,
          stockDiesel: "Óptimo (96%)",
          nivelStock: "alto",
          precioDiesel: 15.82,
          patioManiobras: true,
          recomendada: true,
          motivoIA: "Punto medio exacto (Km 295), menor precio del corredor norte (S/ 15.82/gal) y bahía amplia para semirremolques."
        },
        {
          id: "tr-3",
          nombre: "Estación Chimbote Industrial",
          km: 430,
          stockDiesel: "Limitado (24%)",
          nivelStock: "bajo",
          precioDiesel: 16.18,
          patioManiobras: false,
          recomendada: false,
          motivoIA: "Stock reducido por alta demanda portuaria; riesgo de espera."
        }
      ]
    },
    {
      id: "arequipa-matarani",
      origen: "Arequipa",
      destino: "Matarani",
      distanciaTotal: "125 km",
      tiempoEstimado: "2h 15m",
      estaciones: [
        {
          id: "am-1",
          nombre: "Estación Repartidor La Joya",
          km: 48,
          stockDiesel: "Óptimo (94%)",
          nivelStock: "alto",
          precioDiesel: 15.90,
          patioManiobras: true,
          recomendada: true,
          motivoIA: "Ubicada antes del descenso hacia la costa, garantiza stock continuo de Diésel DB5 S-50 y balanza certificada."
        },
        {
          id: "am-2",
          nombre: "Terminal Puerto Mollendo",
          km: 112,
          stockDiesel: "Medio (55%)",
          nivelStock: "medio",
          precioDiesel: 16.15,
          patioManiobras: true,
          recomendada: false,
          motivoIA: "Tarifa superior en S/ 0.25 por galón respecto a La Joya."
        }
      ]
    },
    {
      id: "piura-talara",
      origen: "Piura",
      destino: "Talara",
      distanciaTotal: "118 km",
      tiempoEstimado: "1h 50m",
      estaciones: [
        {
          id: "pt-1",
          nombre: "Estación Sullana Panamericana",
          km: 38,
          stockDiesel: "Medio (60%)",
          nivelStock: "medio",
          precioDiesel: 15.75,
          patioManiobras: false,
          recomendada: false,
          motivoIA: "Acceso estrecho para unidades articuladas de más de 18 metros."
        },
        {
          id: "pt-2",
          nombre: "Estación Refinería Conecta Talara",
          km: 110,
          stockDiesel: "Óptimo (99%)",
          nivelStock: "alto",
          precioDiesel: 15.45,
          patioManiobras: true,
          recomendada: true,
          motivoIA: "Abastecimiento directo en nodo norte con tarifa preferencial de flota (S/ 15.45/gal) y disponibilidad garantizada."
        }
      ]
    }
  ],

  // Pedidos B2B iniciales (Empresas)
  pedidosIniciales: [
    {
      id: "SOL-2026-084",
      producto: "Diésel DB5 S-50 Industrial",
      volumen: 12000,
      condicion: "Crédito 30 días",
      monto: 184800.00,
      estado: "Aprobado",
      fecha: "10/12/2026"
    },
    {
      id: "SOL-2026-081",
      producto: "Gasohol Premium Flota",
      volumen: 5000,
      condicion: "Contado / Transferencia",
      monto: 83500.00,
      estado: "Entregado",
      fecha: "04/12/2026"
    },
    {
      id: "SOL-2026-079",
      producto: "Diésel DB5 S-50 Industrial",
      volumen: 15000,
      condicion: "Crédito 45 días",
      monto: 231000.00,
      estado: "Entregado",
      fecha: "28/11/2026"
    }
  ]
};

/**
 * Utilidad compartida para mostrar feedback visual inmediato (Principio HCI: Feedback)
 */
function showToast(mensaje, tipo = "info") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = `toast ${tipo === "error" ? "toast-error" : tipo === "success" ? "toast-success" : ""}`;
  toast.textContent = mensaje;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3800);
}
