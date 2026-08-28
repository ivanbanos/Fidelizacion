import { React, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilBuilding, cilLockLocked, cilUser } from '@coreui/icons'
import GetToken from '../../../services/Autenticacion/GetToken'
import obtenerRutaInicioSegunPerfil from '../../../utils/obtenerRutaInicioSegunPerfil'

const Login = () => {
  let navigate = useNavigate()
  localStorage.setItem('token', null)
  localStorage.setItem('perfil', null)
  localStorage.setItem('idUsuario', null)
  localStorage.setItem('idCentroVenta', null)
  localStorage.setItem('idCompania', null)
  const [errorMessages, seterrormessages] = useState({})
  const [first_name, setfirst_name] = useState()
  const [password, setPassword] = useState()
  const [centrosVenta, setCentrosVenta] = useState([])
  const [centroVentaId, setCentroVentaId] = useState('')

  const limpiarCentroVenta = () => {
    setCentrosVenta([])
    setCentroVentaId('')
  }

  const handleFirstNameChange = (event) => {
    setfirst_name(event.target.value)
    limpiarCentroVenta()
  }
  const handlePasswordChange = (event) => {
    setPassword(event.target.value)
    limpiarCentroVenta()
  }
  const handleCentroVentaChange = (event) => {
    setCentroVentaId(event.target.value)
  }

  const handleSubmit = async (event) => {
    //Prevent page reload
    event.preventDefault()

    if (centrosVenta.length > 0 && !centroVentaId) {
      seterrormessages({ name: 'centroVenta', message: 'Seleccione su centro de venta' })
      return
    }

    const resultado = await GetToken(first_name, password, centroVentaId)

    if (resultado.autenticado) {
      const token = resultado.token
      localStorage.setItem('token', token.token)
      localStorage.setItem('perfil', token.perfil)
      localStorage.setItem('idUsuario', token.idUsuario)
      localStorage.setItem('idCentroVenta', token.idCentroVenta)
      localStorage.setItem('idCompania', token.idCompania)
      navigate(obtenerRutaInicioSegunPerfil(), { replace: true })
      return
    }

    if (resultado.requiereCentroVenta) {
      setCentrosVenta(resultado.centrosVenta)
      setCentroVentaId('')
      seterrormessages({ name: 'centroVenta', message: resultado.mensaje })
      return
    }

    limpiarCentroVenta()
    seterrormessages({ name: 'password', message: resultado.mensaje })
  }

  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm>
                    <h1>Login</h1>
                    <p className="text-medium-emphasis">Sign In to your account</p>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Username"
                        name="first_name"
                        value={first_name}
                        autoComplete="username"
                        onChange={handleFirstNameChange}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        name="password"
                        type="password"
                        value={password}
                        placeholder="Password"
                        autoComplete="current-password"
                        onChange={handlePasswordChange}
                      />
                    </CInputGroup>
                    {centrosVenta.length > 0 && (
                      <CInputGroup className="mb-4">
                        <CInputGroupText>
                          <CIcon icon={cilBuilding} />
                        </CInputGroupText>
                        <CFormSelect
                          name="centroVenta"
                          value={centroVentaId}
                          onChange={handleCentroVentaChange}
                        >
                          <option value="">Seleccione su centro de venta</option>
                          {centrosVenta.map((centroVenta) => (
                            <option key={centroVenta.id} value={centroVenta.id}>
                              {centroVenta.nombre}
                            </option>
                          ))}
                        </CFormSelect>
                      </CInputGroup>
                    )}
                    <CRow>
                      <CCol xs={6}>
                        <CButton
                          color="primary"
                          className="px-4"
                          onClick={handleSubmit}
                          navigate={navigate}
                          seterrormessages={seterrormessages}
                        >
                          Login
                        </CButton>
                        <div className="error">{errorMessages.message}</div>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard className="text-white bg-primary py-5" style={{ width: '44%' }}>
                <CCardBody className="text-center">
                  <div>
                    <img
                      id="logo"
                      width={'100%'}
                      src={require('../../../assets/images/sigesLogo.jpeg')}
                    />
                  </div>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
