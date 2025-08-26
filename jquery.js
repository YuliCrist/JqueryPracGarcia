$(document).ready(function () {
    $('#btnAgregar').click(function () {
        let nombre = $('#nombre').val().trim();
        let edad = $('#edad').val().trim();
        let telefono = $('#telefono').val().trim();
        let direccion = $('#direccion').val().trim();

        if (nombre && edad && telefono && direccion) {
            var nuevaFila = `
        <tr>
          <td>${nombre}</td>
          <td>${edad}</td>
          <td>${telefono}</td>
          <td>${direccion}</td>
          <td class="text-center">
            <button class="btn btn-danger btn-sm btnEliminar">
              <i class="bi bi-trash"></i> Eliminar
            </button>
          </td>
        </tr>`;
            $('#tablaBody').append(nuevaFila);

            $('#formAgregar')[0].reset();
        }
    });

    $(document).on('click', '.btnEliminar', function () {
        $(this).closest('tr').remove();
    });
});
