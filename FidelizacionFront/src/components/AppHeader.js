import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  CContainer,
  CHeader,
  CHeaderBrand,
  CHeaderDivider,
  CHeaderNav,
  CHeaderToggler,
  CNavLink,
  CNavItem,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilAccountLogout, cilMenu } from '@coreui/icons'

import { AppBreadcrumb } from './index'
import { logo } from 'src/assets/brand/logo'
import { AppHeaderDropdown } from './header/index'
import obtenerRutaInicioSegunPerfil from 'src/utils/obtenerRutaInicioSegunPerfil'

const AppHeader = () => {
  const rutaInicio = obtenerRutaInicioSegunPerfil()
  const esIslero = localStorage.getItem('perfil') === '5'

  const dispatch = useDispatch()
  const sidebarShow = useSelector((state) => state.sidebarShow)

  return (
    <CHeader position="sticky" className="mb-4">
      <CContainer fluid>
        {!esIslero && (
          <CHeaderToggler
            className="ps-1"
            onClick={() => dispatch({ type: 'set', sidebarShow: !sidebarShow })}
          >
            <CIcon icon={cilMenu} size="lg" />
          </CHeaderToggler>
        )}
        {esIslero ? (
          <CHeaderBrand className="me-auto" to={rutaInicio}>
            <img
              height={40}
              src={require('src/assets/images/sigesLogo.jpeg')}
              alt="SIGES Soluciones"
            />
          </CHeaderBrand>
        ) : (
          <CHeaderBrand className="mx-auto d-md-none" to={rutaInicio}>
            <CIcon icon={logo} height={48} alt="Logo" />
          </CHeaderBrand>
        )}
        <CHeaderNav className="d-none d-md-flex me-auto">
          <CNavItem>
            <CNavLink to={rutaInicio} component={NavLink}>
              {esIslero ? 'Inicio' : 'Dashboard'}
            </CNavLink>
          </CNavItem>
        </CHeaderNav>
        <CHeaderNav className="ms-3">
          <AppHeaderDropdown />
        </CHeaderNav>
      </CContainer>
      <CHeaderDivider />
      <CContainer fluid>
        <AppBreadcrumb />
      </CContainer>
    </CHeader>
  )
}

export default AppHeader
