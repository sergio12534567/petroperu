document.addEventListener("DOMContentLoaded", () => {
  let rutaActual = PETRO_DATA.rutasCorredores[0]; // Lima - Trujillo por defecto
  let rutasFrecuentes = [
    { id: "lima-trujillo", etiqueta: "Lima → Trujillo" },
    { id: "arequipa-matarani", etiqueta: "Arequipa → Matarani" },
    { id: "piura-talara", etiqueta: "Piura → Talara" }
  ];
  let estacionSeleccionadaId = null;

  const origenSelect = document.getElementById("ruta-origen");
  const destinoSelect = document.getElementById("ruta-destino");

  // Renderizar botones de rutas frecuentes
  function renderRutasFrecuentes() {
    const cont = document.getElementById("contenedor-rutas-frecuentes");
    cont.innerHTML = rutasFrecuentes.map(r => `
      <button type="button" class="btn btn-outline btn-sm" onclick="cargarRutaPorId('${r.id}')">
        ${r.etiqueta}
      </button>
    `).join("");
  }

  // Renderizar visualización vectorial de la ruta (Mapping HCI)
  function renderMapaSVG() {
    const container = document.getElementById("mapa-svg-container");
    const ests = rutaActual.estaciones;

    // Generar nodos SVG proporcionales
    const nodosSVG = ests.map((est, index) => {
      const xPos = 130 + index * 115;
      const esRec = est.recomendada;
      const esSel = est.id === estacionSeleccionadaId;
      const colorNodo = esSel ? "#15803D" : esRec ? "#F26419" : "#13315C";

      return `
        <g>
          <circle cx="${xPos}" cy="90" r="${esRec || esSel ? 12 : 8}" fill="${colorNodo}" stroke="#FFFFFF" stroke-width="2.5"/>
          <text x="${xPos}" y="65" text-anchor="middle" font-size="11" font-weight="bold" fill="#0B2545">Km ${est.km}</text>
          <text x="${xPos}" y="120" text-anchor="middle" font-size="10" fill="#334155">${est.nombre.split(" ")[0]}</text>
          ${esRec ? `<text x="${xPos}" y="135" text-anchor="middle" font-size="9" font-weight="bold" fill="#F26419">★ IA</text>` : ""}
        </g>
      `;
    }).join("");

    container.innerHTML = `
      <svg viewBox="0 0 500 165" width="100%" height="165" aria-label="Mapa de ruta ${rutaActual.origen} a ${rutaActual.destino}">
        <!-- Línea base carretera -->
        <line x1="45" y1="90" x2="455" y2="90" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
        <line x1="45" y1="90" x2="455" y2="90" stroke="#0B2545" stroke-width="2" stroke-dasharray="8,6"/>

        <!-- Origen -->
        <circle cx="45" cy="90" r="11" fill="#0B2545"/>
        <text x="45" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="#0B2545">${rutaActual.origen}</text>

        <!-- Estaciones intermedias -->
        ${nodosSVG}

        <!-- Destino -->
        <circle cx="455" cy="90" r="11" fill="#0B2545"/>
        <text x="455" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="#0B2545">${rutaActual.destino}</text>
      </svg>
    `;

    document.getElementById("ruta-resumen-km").textContent = `${rutaActual.distanciaTotal} • ${rutaActual.tiempoEstimado}`;
  }

  // Actualizar panel del Recomendador IA
  function actualizarRecomendadorIA() {
    const estRecomendada = rutaActual.estaciones.find(e => e.recomendada) || rutaActual.estaciones[0];
    document.getElementById("ia-estacion-titulo").textContent = `${estRecomendada.nombre} (Km ${estRecomendada.km})`;
    document.getElementById("ia-estacion-motivo").textContent = estRecomendada.motivoIA;

    const estadoEl = document.getElementById("estado-parada-seleccionada");
    if (estacionSeleccionadaId) {
      const sel = rutaActual.estaciones.find(e => e.id === estacionSeleccionadaId);
      estadoEl.textContent = `✓ Parada confirmada en hoja de ruta: ${sel.nombre} (Km ${sel.km})`;
      estadoEl.style.color = "var(--color-success)";
    } else {
      estadoEl.textContent = "Parada activa en hoja de ruta: Ninguna confirmada.";
      estadoEl.style.color = "var(--color-primary)";
    }
  }

  // Renderizar tabla de estaciones en ruta
  function renderTablaEstaciones() {
    const tbody = document.getElementById("tabla-estaciones-ruta");
    tbody.innerHTML = rutaActual.estaciones.map(est => {
      const badgeClass = est.nivelStock === "alto" ? "badge-success" : est.nivelStock === "medio" ? "badge-warning" : "badge-danger";
      const esSeleccionada = est.id === estacionSeleccionadaId;

      return `
        <tr style="${esSeleccionada ? 'background-color: #DCFCE7;' : ''}">
          <td>
            <strong>${est.nombre}</strong>
            ${est.recomendada ? '<span class="badge badge-warning" style="margin-left:6px;">Sugerida IA</span>' : ''}
          </td>
          <td>Km ${est.km}</td>
          <td><span class="badge ${badgeClass}">${est.stockDiesel}</span></td>
          <td>${est.patioManiobras ? '&#10003; Apto Semirremolque' : '&#10005; Acceso Estándar'}</td>
          <td><strong>S/ ${est.precioDiesel.toFixed(2)}</strong></td>
          <td>
            <button type="button" class="btn ${esSeleccionada ? 'btn-primary' : 'btn-accent'} btn-sm" onclick="seleccionarEstacionRuta('${est.id}')">
              ${esSeleccionada ? 'Seleccionada' : 'Asignar Parada'}
            </button>
          </td>
        </tr>
      `;
    }).join("");
  }

  function refrescarVistaCompleta() {
    origenSelect.value = rutaActual.origen;
    destinoSelect.value = rutaActual.destino;
    renderMapaSVG();
    actualizarRecomendadorIA();
    renderTablaEstaciones();
  }

  // Acciones globales
  window.cargarRutaPorId = (id) => {
    const encontrada = PETRO_DATA.rutasCorredores.find(r => r.id === id);
    if (encontrada) {
      rutaActual = encontrada;
      estacionSeleccionadaId = null;
      refrescarVistaCompleta();
      showToast(`Corredor ${rutaActual.origen} → ${rutaActual.destino} cargado.`);
    }
  };

  window.seleccionarEstacionRuta = (estId) => {
    estacionSeleccionadaId = estId;
    refrescarVistaCompleta();
    const est = rutaActual.estaciones.find(e => e.id === estId);
    showToast(`Parada asignada: ${est.nombre} (S/ ${est.precioDiesel.toFixed(2)}/gal).`, "success");
  };

  // Formulario de cálculo de ruta con prevención de errores
  document.getElementById("form-ruta-transporte").addEventListener("submit", (e) => {
    e.preventDefault();
    const orig = origenSelect.value;
    const dest = destinoSelect.value;

    // Buscar coincidencia exacta o construir corredor dinámico
    let rutaEncontrada = PETRO_DATA.rutasCorredores.find(
      r => r.origen === orig && r.destino === dest
    );

    if (!rutaEncontrada) {
      // Generación dinámica para combinaciones cruzadas entre terminales
      rutaEncontrada = {
        id: `${orig.toLowerCase()}-${dest.toLowerCase()}`,
        origen: orig,
        destino: dest,
        distanciaTotal: "420 km (Interregional)",
        tiempoEstimado: "6h 45m",
        estaciones: [
          {
            id: "dyn-1",
            nombre: `Estación Enlace Sur-Norte ${orig}`,
            km: 140,
            stockDiesel: "Óptimo (91%)",
            nivelStock: "alto",
            precioDiesel: 15.88,
            patioManiobras: true,
            recomendada: true,
            motivoIA: `Mejor disponibilidad de Diésel DB5 S-50 y patio amplio para el tramo ${orig} - ${dest}.`
          },
          {
            id: "dyn-2",
            nombre: `Estación Terminal ${dest}`,
            km: 390,
            stockDiesel: "Medio (58%)",
            nivelStock: "medio",
            precioDiesel: 16.12,
            patioManiobras: true,
            recomendada: false,
            motivoIA: "Parada cercana al destino final; tarifa ligeramente superior."
          }
        ]
      };
    }

    rutaActual = rutaEncontrada;
    estacionSeleccionadaId = null;
    refrescarVistaCompleta();
    showToast(`Ruta trazada: ${orig} → ${dest}.`, "success");
  });

  // Guardar ruta frecuente
  document.getElementById("btn-guardar-ruta").addEventListener("click", () => {
    const etiqueta = `${rutaActual.origen} → ${rutaActual.destino}`;
    if (rutasFrecuentes.some(r => r.etiqueta === etiqueta)) {
      showToast("Esta ruta ya se encuentra en tus favoritos.");
      return;
    }
    if (!PETRO_DATA.rutasCorredores.some(r => r.id === rutaActual.id)) {
      PETRO_DATA.rutasCorredores.push(rutaActual);
    }
    rutasFrecuentes.push({ id: rutaActual.id, etiqueta });
    renderRutasFrecuentes();
    showToast(`Ruta "${etiqueta}" guardada en favoritos.`, "success");
  });

  // Botones de control de IA
  document.getElementById("btn-aplicar-parada-ia").addEventListener("click", () => {
    const estRec = rutaActual.estaciones.find(e => e.recomendada) || rutaActual.estaciones[0];
    seleccionarEstacionRuta(estRec.id);
  });

  document.getElementById("btn-modificar-ruta").addEventListener("click", () => {
    document.getElementById("seccion-tabla-estaciones").scrollIntoView({ behavior: "smooth" });
    showToast("Selecciona manualmente cualquier estación de la tabla inferior.");
  });

  // Inicializar
  renderRutasFrecuentes();
  refrescarVistaCompleta();
});
