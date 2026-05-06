const notas = [];

    const form = document.getElementById("formAlumno");
    const tabla = document.getElementById("tablaLibreta");

    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const nota = {
        alumno: document.getElementById("nombreAlumno").value,
        materia: document.getElementById("nombreMateria").value,
        primeraNota: document.getElementById("primeraNota").value,
        segundaNota: document.getElementById("segundaNota").value
      };

      notas.push(nota);
      mostrarNotas();
      form.reset();
    });



    function mostrarNotas() {
      tabla.innerHTML = "";

      const h2 = document.getElementById("nombreh2");
      h2.innerHTML = `Alumno: ${notas[0].alumno}`;

      document.getElementById("nombreAlumno").disabled = true;

      notas.forEach(a => {
        const fila = `
          <tr>
            <td>${a.materia}</td>
            <td>${a.primeraNota}</td>
            <td>${a.segundaNota}</td>
          </tr>
        `;
        tabla.innerHTML += fila;
      });
    }

    function limpiarTabla() {
        const h2 = document.getElementById("nombreh2");
        h2.innerHTML = `Alumno: ...`;
        document.getElementById("nombreAlumno").disabled = false;
        notas.length = 0; 
        mostrarNotas();   
    }
    