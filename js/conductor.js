document.addEventListener("DOMContentLoaded", () => {
  // Estado inicial de vehículos del usuario
  let vehiculosUsuario = [
    { id: "v1", modelo: "Toyota Yaris", anio: 2021, motor: "gasolina_estandar", motorLabel: "Gasolina Estándar" },
    { id: "v2", modelo: "Volkswagen Tiguan TSI", anio: 2023, motor: "gasolina_turbo", motorLabel: "Gasolina Turbo / GDI" },
    { id: "v3", modelo: "Toyota Hilux 4x4", anio: 2022, motor: "diesel_ligero", motorLabel: "Diésel Ligero" }
  ];

  let vehiculoSeleccionado = vehiculosUsuario[0];
  let combustibleActivoId = "gasohol-regular";
  let recomendacionActualId = "gasohol-regular";

  const selectVehiculo = document.getElementById("select-vehiculo");
  const gridCombustibles = document.getElementById("grid-combustibles");
  const listaEstaciones = document.getElementById("lista-estaciones-urbanas");

  // Renderizar selector de vehículos
  function renderSelectVehiculos() {
    selectVehiculo.innerHTML = vehiculosUsuario.map(v =>
      `<option value="${v.id}" ${v.id === vehiculoSeleccionado.id ? "selected" : ""}>
        ${v.modelo} (${v.anio}) — ${v.motorLabel}
      </option>`
    ).join("");
    document.getElementById("vehiculo-activo-badge").textContent = `Activo: ${vehiculoSeleccionado.modelo}`;
  }

  // Motor de inferencia simulado (IA Explicable)
  function actualizarAsistenteIA() {
    const aiNombre = document.getElementById("ai-vehiculo-nombre");
    const aiSugerido = document.getElementById("ai-combustible-sugerido");
    const aiMotivo = document.getElementById("ai-motivo-texto");
    const aiEstado = document.getElementById("ai-estado-decision");

    aiNombre.textContent = `${vehiculoSeleccionado.modelo} (${vehiculoSeleccionado.anio}) - ${vehiculoSeleccionado.motorLabel}`;
    aiEstado.textContent = "Estado: Pendiente de tu confirmación.";
    aiEstado.style.color = "var(--color-text-muted)";

    if (vehiculoSeleccionado.motor === "gasolina_turbo") {
      recomendacionActualId = "gasohol-premium";
      aiSugerido.textContent = "Gasohol Premium (96 Octanos)";
      aiMotivo.textContent = `El motor turboalimentado / de inyección directa del ${vehiculoSeleccionado.modelo} exige mayor resistencia a la autodetonación (96 octanos) para proteger los inyectores y mantener la relación de compresión óptima.`;
    } else if (vehiculoSeleccionado.motor === "diesel_ligero") {
      recomendacionActualId = "diesel-db5";
      aiSugerido.textContent = "Diésel DB5 S-50 (Bajo Azufre)";
      aiMotivo.textContent = `El sistema de inyección diésel del ${vehiculoSeleccionado.modelo} requiere combustible con menos de 50 ppm de azufre para evitar obstrucciones en el filtro de partículas (DPF).`;
    } else {
      recomendacionActualId = "gasohol-regular";
      aiSugerido.textContent = "Gasohol Regular (90 Octanos)";
      aiMotivo.textContent = `El motor atmosférico estándar del ${vehiculoSeleccionado.modelo} está calibrado para funcionar con 90 octanos, optimizando el costo por kilómetro en ciudad sin pérdida de rendimiento.`;
    }
  }

  // Renderizar tarjetas de combustibles
  function renderCombustibles() {
    gridCombustibles.innerHTML = PETRO_DATA.combustibles.map(c => {
      const esActivo = c.id === combustibleActivoId;
      return `
        <div class="card" style="border: ${esActivo ? '2px solid var(--color-accent)' : '1px solid var(--color-border)'}; background: ${esActivo ? 'var(--color-accent-soft)' : '#FFFFFF'};">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span class="badge ${esActivo ? 'badge-warning' : 'badge-navy'}">${c.octanaje}</span>
            ${esActivo ? '<span class="badge badge-success">Seleccionado</span>' : ''}
          </div>
          <h3 style="color:var(--color-primary); margin-bottom:4px;">${c.nombre}</h3>
          <div style="font-size:1.4rem; font-weight:800; color:var(--color-accent); margin-bottom:8px;">
            S/ ${c.precioGalon.toFixed(2)} <span style="font-size:0.8rem; color:var(--color-text-muted); font-weight:400;">/ galón ref.</span>
          </div>
          <p style="font-size:0.88rem; color:var(--color-text-muted); margin-bottom:10px;">${c.descripcion}</p>
          <ul style="font-size:0.82rem; padding-left:18px; margin-bottom:14px; color:var(--color-text-main);">
            ${c.beneficios.map(b => `<li>${b}</li>`).join("")}
          </ul>
          <button type="button" class="btn ${esActivo ? 'btn-primary' : 'btn-outline'} btn-sm" style="width:100%;" onclick="seleccionarCombustibleManual('${c.id}')">
            ${esActivo ? 'Combustible Activo' : 'Comparar Precios con este Producto'}
          </button>
        </div>
      `;
    }).join("");

    const prodObj = PETRO_DATA.combustibles.find(x => x.id === combustibleActivoId);
    document.getElementById("filtro-combustible-activo").textContent = `Mostrando tarifas: ${prodObj.nombre}`;
  }

  // Renderizar estaciones cercanas
  function renderEstaciones(filtroTexto = "") {
    const query = filtroTexto.trim().toLowerCase();
    const filtradas = PETRO_DATA.estacionesUrbanas.filter(est =>
      est.distrito.toLowerCase().includes(query) || est.nombre.toLowerCase().includes(query)
    );

    if (filtradas.length === 0) {
      listaEstaciones.innerHTML = `
        <div class="card" style="grid-column: 1 / -1; text-align:center; background:#FFF5F5; border-color:#FECACA;">
          <p style="color:var(--color-danger); font-weight:600;">No se encontraron estaciones para "${filtroTexto}".</p>
          <p style="font-size:0.88rem; color:var(--color-text-muted);">Prueba buscando: San Isidro, Callao, Villa El Salvador o Los Olivos.</p>
        </div>
      `;
      return;
    }

    listaEstaciones.innerHTML = filtradas.map(est => {
      const precio = est.precios[combustibleActivoId];
      return `
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
          <div>
            <span class="badge badge-success" style="margin-bottom:4px;">${est.estado} • ${est.distanciaKm} km</span>
            <h4 style="color:var(--color-primary); font-size:1.05rem;">${est.nombre}</h4>
            <p style="font-size:0.85rem; color:var(--color-text-muted);">Distrito: <strong>${est.distrito}</strong> | Servicios: ${est.servicios.join(", ")}</p>
          </div>
          <div style="text-align:right;">
            <div style="font-size:1.3rem; font-weight:800; color:var(--color-primary);">S/ ${precio.toFixed(2)}</div>
            <button type="button" class="btn btn-accent btn-sm" style="margin-top:6px;" onclick="reservarRutaEstacion('${est.nombre}')">
              Ir a Estación
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  // Exponer funciones globales para botones dinámicos
  window.seleccionarCombustibleManual = (id) => {
    combustibleActivoId = id;
    renderCombustibles();
    renderEstaciones(document.getElementById("input-buscar-distrito").value);
    const prod = PETRO_DATA.combustibles.find(c => c.id === id);
    showToast(`Tarifas actualizadas para ${prod.nombre}.`);
  };

  window.reservarRutaEstacion = (nombreEstacion) => {
    showToast(`Navegación iniciada hacia ${nombreEstacion}.`, "success");
  };

  // Evento cambio de vehículo guardado
  selectVehiculo.addEventListener("change", (e) => {
    vehiculoSeleccionado = vehiculosUsuario.find(v => v.id === e.target.value);
    renderSelectVehiculos();
    actualizarAsistenteIA();
    showToast(`Perfil cambiado a ${vehiculoSeleccionado.modelo}.`);
  });

  // Botones de control del usuario sobre la IA
  document.getElementById("btn-ai-aceptar").addEventListener("click", () => {
    combustibleActivoId = recomendacionActualId;
    renderCombustibles();
    renderEstaciones(document.getElementById("input-buscar-distrito").value);
    const aiEstado = document.getElementById("ai-estado-decision");
    aiEstado.textContent = "✓ Recomendación aceptada y aplicada al comparador de precios.";
    aiEstado.style.color = "var(--color-success)";
    showToast("Recomendación del asistente aplicada con éxito.", "success");
  });

  document.getElementById("btn-ai-rechazar").addEventListener("click", () => {
    const aiEstado = document.getElementById("ai-estado-decision");
    aiEstado.textContent = "✕ Sugerencia descartada. Puedes elegir cualquier combustible en el catálogo inferior.";
    aiEstado.style.color = "var(--color-warning)";
    document.getElementById("grid-combustibles").scrollIntoView({ behavior: "smooth" });
    showToast("Has rechazado la sugerencia. Selecciona manualmente abajo.");
  });

  // Validación y registro de nuevo vehículo
  document.getElementById("form-nuevo-vehiculo").addEventListener("submit", (e) => {
    e.preventDefault();
    const modeloInput = document.getElementById("nuevo-modelo");
    const anioInput = document.getElementById("nuevo-anio");
    const motorInput = document.getElementById("nuevo-motor");

    let valido = true;

    // Validación Modelo
    if (modeloInput.value.trim().length < 3) {
      modeloInput.classList.add("is-invalid");
      document.getElementById("err-modelo").style.display = "block";
      valido = false;
    } else {
      modeloInput.classList.remove("is-invalid");
      document.getElementById("err-modelo").style.display = "none";
    }

    // Validación Año
    const anioVal = parseInt(anioInput.value, 10);
    if (isNaN(anioVal) || anioVal < 1990 || anioVal > 2026) {
      anioInput.classList.add("is-invalid");
      document.getElementById("err-anio").style.display = "block";
      valido = false;
    } else {
      anioInput.classList.remove("is-invalid");
      document.getElementById("err-anio").style.display = "none";
    }

    // Validación Motor
    if (!motorInput.value) {
      motorInput.classList.add("is-invalid");
      document.getElementById("err-motor").style.display = "block";
      valido = false;
    } else {
      motorInput.classList.remove("is-invalid");
      document.getElementById("err-motor").style.display = "none";
    }

    if (!valido) {
      showToast("Por favor corrige los campos marcados en rojo.", "error");
      return;
    }

    const motorLabels = {
      gasolina_estandar: "Gasolina Estándar",
      gasolina_turbo: "Gasolina Turbo / GDI",
      diesel_ligero: "Diésel Ligero"
    };

    const nuevoObj = {
      id: "v-" + Date.now(),
      modelo: modeloInput.value.trim(),
      anio: anioVal,
      motor: motorInput.value,
      motorLabel: motorLabels[motorInput.value]
    };

    vehiculosUsuario.push(nuevoObj);
    vehiculoSeleccionado = nuevoObj;
    renderSelectVehiculos();
    actualizarAsistenteIA();
    e.target.reset();
    showToast(`Vehículo ${nuevoObj.modelo} registrado y analizado.`, "success");
  });

  // Buscador de estaciones
  document.getElementById("btn-buscar-estacion").addEventListener("click", () => {
    const val = document.getElementById("input-buscar-distrito").value;
    renderEstaciones(val);
  });

  document.getElementById("btn-limpiar-busqueda").addEventListener("click", () => {
    document.getElementById("input-buscar-distrito").value = "";
    renderEstaciones("");
  });

  // Inicialización
  renderSelectVehiculos();
  actualizarAsistenteIA();
  renderCombustibles();
  renderEstaciones();
});
