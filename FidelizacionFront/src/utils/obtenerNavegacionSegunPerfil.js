import navigation from '../_nav'
import navigationSuperAdministrador from '../_navSuperAdministrador'
import navigationAdministrador from '../_navAdministrador'
import navigationSupervisor from '../_navSupervisor'
import navigationIslero from '../_navIslero'

const obtenerNavegacionSegunPerfil = () => {
  const perfil = localStorage.getItem('perfil')
  if (perfil === '1') {
    return navigationSuperAdministrador
  }
  if (perfil === '2') {
    return navigationAdministrador
  }
  if (perfil === '3') {
    return navigationSupervisor
  }
  if (perfil === '5') {
    return navigationIslero
  }
  return navigation
}

export default obtenerNavegacionSegunPerfil
