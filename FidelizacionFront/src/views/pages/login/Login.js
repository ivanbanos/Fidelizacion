import { React, useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import Select from 'react-select'
import CIcon from '@coreui/icons-react'
import { cilBuilding, cilLockLocked, cilUser } from '@coreui/icons'
import GetToken from '../../../services/Autenticacion/GetToken'
import GetCentroVentasParaLogin from '../../../services/centroVentas/GetCentroVentasParaLogin'
import obtenerRutaInicioSegunPerfil from '../../../utils/obtenerRutaInicioSegunPerfil'

const estilosCentroVentaSelect = {
  control: (base, state) => ({
    ...base,
    minHeight: '38px',
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    borderColor: state.isFocused ? '#86b7fe' : '#ced4da',
    boxShadow: state.isFocused ? '0 0 0 0.25rem rgba(13, 110, 253, 0.25)' : 'none',
    '&:hover': { borderColor: state.isFocused ? '#86b7fe' : '#ced4da' },
  }),
  valueContainer: (base) => ({ ...base, padding: '2px 12px' }),
  placeholder: (base) => ({ ...base, color: '#6c757d' }),
  menu: (base) => ({ ...base, zIndex: 10 }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? 'var(--cui-primary, #321fdb)'
      : state.isFocused
      ? 'rgba(50, 31, 219, 0.1)'
      : 'transparent',
    color: state.isSelected ? '#fff' : '#212529',
    cursor: 'pointer',
  }),
}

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
  const [centroVentas, setCentroVentas] = useState([])
  const [centroVentaId, setCentroVentaId] = useState('')

  useEffect(() => {
    const fetchCentroVentas = async () => {
      const resultado = await GetCentroVentasParaLogin()
      if (resultado.status === 200) {
        setCentroVentas(resultado.response)
      }
    }
    fetchCentroVentas()
  }, [])

  const handleFirstNameChange = (event) => {
    setfirst_name(event.target.value)
  }
  const handlePasswordChange = (event) => {
    setPassword(event.target.value)
  }
  const handleCentroVentaChange = (opcionSeleccionada) => {
    setCentroVentaId(opcionSeleccionada ? opcionSeleccionada.value : '')
  }
  const opcionesCentroVenta = centroVentas.map((centroVenta) => ({
    value: centroVenta.id,
    label: centroVenta.nombre,
  }))
  const handleSubmit = async (event) => {
    //Prevent page reload
    event.preventDefault()
    const token = await GetToken(first_name, password, centroVentaId || undefined)
    // Compare user info
    if (token) {
      localStorage.setItem('token', token.token)
      localStorage.setItem('perfil', token.perfil)
      localStorage.setItem('idUsuario', token.idUsuario)
      localStorage.setItem('idCentroVenta', token.idCentroVenta)
      localStorage.setItem('idCompania', token.idCompania)
      navigate(obtenerRutaInicioSegunPerfil(), { replace: true })
    } else {
      // Username not found
      seterrormessages({ name: 'password', message: 'Username or Password incorrect' })
    }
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
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilBuilding} />
                      </CInputGroupText>
                      <Select
                        className="flex-grow-1"
                        styles={estilosCentroVentaSelect}
                        aria-label="Centro de venta"
                        placeholder="Busca tu centro de venta"
                        noOptionsMessage={() => 'Sin resultados'}
                        options={opcionesCentroVenta}
                        value={opcionesCentroVenta.find((o) => o.value === centroVentaId) || null}
                        onChange={handleCentroVentaChange}
                        isClearable
                      />
                    </CInputGroup>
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
