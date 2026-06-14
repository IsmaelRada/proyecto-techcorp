document.addEventListener("DOMContentLoaded", () => {
  
  const tablaCuerpo = document.getElementById("tablaServiciosCuerpo");
  const inputFiltro = document.getElementById("inputFiltro");

  
  const baseServicios = [
    { id: 1, nombre: "Desarrollo de Aplicaciones Móviles", categoria: "Software", duracion: "12 semanas", costo: "Bs. 25.000" },
    { id: 2, nombre: "Arquitectura e Infraestructura Cloud", categoria: "Nube", duracion: "6 semanas", costo: "Bs. 18.500" },
    { id: 3, nombre: "Portales Webs Corporativos e Interfaces", categoria: "Frontend", duracion: "4 semanas", costo: "Bs. 8.000" },
    { id: 4, nombre: "Optimización de Bases de Datos Relacionales", categoria: "Backend", duracion: "5 semanas", costo: "Bs. 12.000" },
    { id: 5, nombre: "Consultoría en Seguridad de la Información", categoria: "Seguridad", duracion: "3 semanas", costo: "Bs. 15.000" }
  ];

  
  function renderizarTabla(datos) {
    if (!tablaCuerpo) return;
    tablaCuerpo.innerHTML = "";
    
    if (datos.length === 0) {
      tablaCuerpo.innerHTML = `<tr><td colspan="5" class="text-center text-danger py-3 fw-bold">Ninguna solución coincide con los criterios de búsqueda introducidos.</td></tr>`;
      return;
    }

    datos.forEach(servicio => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td><strong>${servicio.id}</strong></td>
        <td>${servicio.nombre}</td>
        <td><span class="badge bg-secondary">${servicio.categoria}</span></td>
        <td>${servicio.duracion}</td>
        <td class="text-primary fw-bold">${servicio.costo}</td>
      `;
      tablaCuerpo.appendChild(fila);
    });
  }

  
  if (inputFiltro) {
    inputFiltro.addEventListener("input", (e) => {
      const busqueda = e.target.value.toLowerCase().trim();
      const datosFiltrados = baseServicios.filter(item => 
        item.nombre.toLowerCase().includes(busqueda) || 
        item.categoria.toLowerCase().includes(busqueda)
      );
      renderizarTabla(datosFiltrados);
    });
  }

  renderizarTabla(baseServicios);

  const formContacto = document.getElementById("formContactoConsultora");
  const contenedorAlerta = document.getElementById("contenedorAlertaFormulario");

  if (formContacto) {
    formContacto.addEventListener("submit", (evento) => {

      evento.preventDefault(); 

      const nombre = document.getElementById("txtNombre").value.trim();
      const email = document.getElementById("txtEmail").value.trim();
      const telefono = document.getElementById("txtTelefono").value.trim();
      const mensaje = document.getElementById("txtMensaje").value.trim();

      
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const regexTelefono = /^\d+$/;

      let errores = [];

   
      if (nombre.length < 3) {
        errores.push("El nombre provisto debe poseer un formato válido (mínimo 3 caracteres).");
      }
      if (!regexEmail.test(email)) {
        errores.push("La estructura del correo electrónico ingresado no corresponde a un formato corporativo real.");
      }
      if (!regexTelefono.test(telefono) || telefono.length < 7) {
        errores.push("El campo telefónico es mandatorio y debe estar compuesto exclusivamente por números enteros (mínimo 7 dígitos).");
      }
      if (mensaje.length < 10) {
        errores.push("La descripción técnica provista para el requerimiento es demasiado breve (mínimo 10 caracteres).");
      }

      if (errores.length > 0) {

        contenedorAlerta.innerHTML = `
          <div class="alert alert-danger alert-dismissible fade show" role="alert">
            <h5 class="alert-heading fw-bold">❌ Error en la validación de datos:</h5>
            <ul class="mb-0 ps-3">
              ${errores.map(err => `<li class="small">${err}</li>`).join("")}
            </ul>
          </div>
        `;
        window.scrollTo({ top: contenedorAlerta.offsetTop - 100, behavior: 'smooth' });
      } else {
        contenedorAlerta.innerHTML = `
          <div class="alert alert-success alert-dismissible fade show" role="alert">
            <h5 class="alert-heading fw-bold"> ¡Solicitud de Consultoría Procesada!</h5>
            <p class="small mb-0">La información técnica ha sido estructurada correctamente. El envío nativo simulado se ejecutó con éxito.</p>
          </div>
        `;
        formContacto.reset();
      }
    });
  }
});