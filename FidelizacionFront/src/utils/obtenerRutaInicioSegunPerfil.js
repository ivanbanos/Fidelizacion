const obtenerRutaInicioSegunPerfil = () => {
  const perfil = Number(localStorage.getItem('perfil'))
  if (perfil < 3) {
    return '/dashboard'
  }
  if (perfil === 5) {
    return '/islero'
  }
  return '/companias'
}

export default obtenerRutaInicioSegunPerfil
