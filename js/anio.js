// Año del aviso de copyright.
// El HTML ya trae un año escrito como reserva: si JavaScript no carga,
// el pie sigue siendo correcto y completo. Aquí solo se actualiza.
document.querySelectorAll('[data-anio]').forEach((nodo) => {
  nodo.textContent = String(new Date().getFullYear());
});
