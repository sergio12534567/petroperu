document.addEventListener("DOMContentLoaded", () => {
  let pedidos = [...PETRO_DATA.pedidosIniciales];
  let filtroEstadoActual = "Todos";

  const prodSelect = document.getElementById("b2b-producto");
  const volInput = document.getElementById("b2b-volumen");
  const condSelect = document.getElementById("b2b-condicion");
  const montoLabel = document.getElementById("b2b-monto-cotizado");

  // Calcular cotización en tiempo real
  function calcularCotizacion() {
    const opcion = prodSelect.options[prodSelect.selectedIndex];
    const precioUnitario = parseFloat(opcion.getAttribute("data-precio"));
    const volumen = parseFloat(volInput.value) || 0;
    let total = precioUnitario * volumen;

    // Descuento por pago al contado
    if (condSelect.value.includes("Contado")) {
      total = total * 0.98;
    }

    montoLabel.textContent = `S/ ${total.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    return total;
  }

  // Actualizar KPIs y Tabla de Pedidos
  function renderPedidos() {
    const pendientes = pedidos.filter(p => p.estado === "Pendiente").length;
    const aprobados = pedidos.filter(p => p.estado === "Aprobado").length;
    const entregados = pedidos.filter(p => p.estado === "Entregado").length;

    document.getElementById("kpi-pendientes").textContent = pendientes;
    document.getElementById("kpi-aprobados").textContent = aprobados;
    document.getElementById("kpi-entregados").textContent = entregados;

    const filtrados = filtroEstadoActual === "Todos"
      ? pedidos
      : pedidos.filter(p => p.estado === filtroEstadoActual);

    const tbody = document.getElementById("tabla-pedidos-b2b");
    tbody.innerHTML = filtrados.map(p => {
      const badgeClass = p.estado === "Entregado" ? "badge-success"
        : p.estado === "Aprobado" ? "badge-navy" : "badge-warning";

      return `
        <tr>
          <td><strong>${p.id}</strong></td>
          <td>${p.fecha}</td>
          <td>${p.producto}</td>
          <td>${p.volumen.toLocaleString("es-PE")} gal</td>
          <td>${p.condicion}</td>
          <td><strong>S/ ${p.monto.toLocaleString("es-PE", { minimumFractionDigits: 2 })}</strong></td>
          <td><span class="badge ${badgeClass}">${p.estado}</span></td>
        </tr>
      `;
    }).join("");
  }

  window.filtrarPedidosB2B = (estado) => {
    filtroEstadoActual = estado;
    renderPedidos();
  };

  // Auditoría preventiva simulada con IA (Prevención de errores HCI)
  function ejecutarAuditoriaIA() {
    const observaciones = [];
    let tieneErrores = false;

    const vol = parseFloat(volInput.value);
    const checkDGH = document.getElementById("doc-osinergmin").checked;
    const checkOC = document.getElementById("doc-orden-compra").checked;
    const archivo = document.getElementById("doc-archivo-pdf").files.length;

    if (isNaN(vol) || vol < 1000) {
      observaciones.push(`<span style="color:var(--color-danger);"><strong>[Error Crítico]</strong> El volumen (${vol || 0} gal) es inferior al mínimo mayorista de 1,000 galones.</span>`);
      tieneErrores = true;
    } else {
      observaciones.push(`<span style="color:var(--color-success);"><strong>[OK]</strong> Volumen de ${vol.toLocaleString("es-PE")} galones cumple capacidad de cisterna.</span>`);
    }

    if (!checkDGH) {
      observaciones.push(`<span style="color:var(--color-danger);"><strong>[Faltante]</strong> Falta declarar el Registro de Hidrocarburos OSINERGMIN (DGH).</span>`);
      tieneErrores = true;
    } else {
      observaciones.push(`<span style="color:var(--color-success);"><strong>[OK]</strong> Constancia DGH OSINERGMIN verificada.</span>`);
    }

    if (!checkOC) {
      observaciones.push(`<span style="color:var(--color-warning);"><strong>[Observación]</strong> Falta marcar la Orden de Compra Corporativa firmada.</span>`);
      tieneErrores = true;
    }

    if (archivo === 0) {
      observaciones.push(`<span style="color:var(--color-warning);"><strong>[Sugerencia]</strong> No has adjuntado respaldo digital PDF. Se recomienda subirlo para acelerar aprobación comercial.</span>`);
    } else {
      observaciones.push(`<span style="color:var(--color-success);"><strong>[OK]</strong> Archivo digital adjunto listo para validación.</span>`);
    }

    const listaEl = document.getElementById("lista-observaciones-ia");
    listaEl.innerHTML = observaciones.map(o => `<li style="margin-bottom:6px;">${o}</li>`).join("");

    const btnCorreccion = document.getElementById("accion-correccion-ia");
    btnCorreccion.style.display = tieneErrores ? "block" : "none";

    return !tieneErrores;
  }

  // Botón auditar IA
  document.getElementById("btn-auditar-ia").addEventListener("click", () => {
    const todoOk = ejecutarAuditoriaIA();
    if (todoOk) {
      showToast("Auditoría IA completada: Expediente listo para envío.", "success");
    } else {
      showToast("El asistente detectó observaciones en el expediente.", "error");
    }
  });

  // Botón de asistencia para corregir faltantes (Control del usuario)
  document.getElementById("btn-autocompletar-faltantes").addEventListener("click", () => {
    if ((parseFloat(volInput.value) || 0) < 1000) {
      volInput.value = 1000;
      calcularCotizacion();
    }
    document.getElementById("doc-osinergmin").checked = true;
    document.getElementById("doc-orden-compra").checked = true;
    ejecutarAuditoriaIA();
    showToast("Requisitos normativos marcados. Verifica y envía tu solicitud.", "success");
  });

  // Envío formal de solicitud
  document.getElementById("form-solicitud-b2b").addEventListener("submit", (e) => {
    e.preventDefault();
    const vol = parseFloat(volInput.value);
    const checkDGH = document.getElementById("doc-osinergmin").checked;
    const checkOC = document.getElementById("doc-orden-compra").checked;

    if (isNaN(vol) || vol < 1000) {
      volInput.classList.add("is-invalid");
      document.getElementById("err-b2b-volumen").style.display = "block";
      showToast("Corrige el volumen mínimo antes de enviar.", "error");
      return;
    } else {
      volInput.classList.remove("is-invalid");
      document.getElementById("err-b2b-volumen").style.display = "none";
    }

    if (!checkDGH || !checkOC) {
      ejecutarAuditoriaIA();
      showToast("Debes confirmar los documentos obligatorios (DGH y Orden de Compra).", "error");
      return;
    }

    const montoFinal = calcularCotizacion();
    const nuevoPedido = {
      id: `SOL-2026-0${85 + pedidos.length}`,
      producto: prodSelect.value,
      volumen: vol,
      condicion: condSelect.value,
      monto: montoFinal,
      estado: "Pendiente",
      fecha: "12/12/2026"
    };

    pedidos.unshift(nuevoPedido);
    renderPedidos();
    showToast(`Solicitud ${nuevoPedido.id} registrada en estado Pendiente.`, "success");
  });

  // Listeners de cálculo automático
  prodSelect.addEventListener("change", calcularCotizacion);
  volInput.addEventListener("input", calcularCotizacion);
  condSelect.addEventListener("change", calcularCotizacion);
  document.getElementById("btn-recalcular-cotizacion").addEventListener("click", () => {
    calcularCotizacion();
    showToast("Cotización actualizada.");
  });

  // Inicializar
  calcularCotizacion();
  renderPedidos();
});
