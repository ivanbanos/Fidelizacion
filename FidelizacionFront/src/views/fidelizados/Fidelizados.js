import { React, useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import GetFidelizados from '../../services/fidelizados/GetFidelizados'
import GetFidelizadosConFiltro from '../../services/fidelizados/GetFidelizadosConFiltro'
import GetFidelizadosPorCentroVenta from '../../services/fidelizados/GetFidelizadosPorCentroVenta'
import GetFidelizadosPorCentroVentaConFiltro from '../../services/fidelizados/GetFidelizadosPorCentroVentaConFiltro'
import CIcon from '@coreui/icons-react'
import { cilPlus, cilPencil, cilX } from '@coreui/icons'
import {
  CButton,
  CRow,
  CCol,
  CTable,
  CTableBody,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CFormInput,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CForm,
  CCard,
  CCardBody,
  CInputGroup,
  CInputGroupText,
} from '@coreui/react'
import DeleteFidelizado from 'src/services/fidelizados/DeleteFidelizado'
import GetCiudades from 'src/services/configuraciones/GetCiudades'
import GetCentroVentas from '../../services/centroVentas/GetCentroVentas'
import GetCentroVentaPorCompania from '../../services/centroVentas/GetCentroVentaPorCompania'
import Toast from '../notifications/toasts/Toasts'
import AddFidelizadoForm from './AddFidelizadoForm'
import UpdateFidelizadoForm from './UpdateFidelizadoForm'

const AddFidelizadoModal = (props) => {
  const [addFidelizadoVisible, setAddFidelizadoVisible] = useState(false)

  return (
    <>
      <CButton style={{ margin: '2pt' }} onClick={() => setAddFidelizadoVisible(true)}>
        <CIcon icon={cilPlus} size="sm" />
      </CButton>
      <CModal
        visible={addFidelizadoVisible}
        alignment="center"
        onClose={() => setAddFidelizadoVisible(false)}
      >
        <CModalHeader>
          <CModalTitle>Agregar Fidelizado</CModalTitle>
        </CModalHeader>
        <AddFidelizadoForm
          ciudades={props.ciudades}
          Perfil={props.Perfil}
          CentroVentas={props.CentroVentas}
          toast={props.toast}
          onCancel={() => setAddFidelizadoVisible(false)}
          onSuccess={() => {
            props.GetFidelizados()
            setAddFidelizadoVisible(false)
          }}
        />
      </CModal>
    </>
  )
}

const TaskFidelizado = (props) => {
  const [updateFidelizadoVisible, setUpdateFidelizadoVisible] = useState(false)
  const [deleteFidelizadoVisible, setDeleteFidelizadoVisible] = useState(false)

  const deleteFidelizado = async () => {
    let resultado = await DeleteFidelizado(props.Fidelizado)
    if (resultado.status === 400 || resultado.status === 500) {
      props.toast.current.showToast(resultado.response, 'danger')
    }
    props.GetFidelizados()
    setDeleteFidelizadoVisible(false)
    if (resultado.status === 200) {
      props.toast.current.showToast('Fidelizado eliminado con exito', 'success')
    }
  }

  return (
    <>
      <CButton style={{ margin: '2pt' }} onClick={() => setUpdateFidelizadoVisible(true)}>
        <CIcon icon={cilPencil} size="sm" />
      </CButton>
      <CModal
        visible={updateFidelizadoVisible}
        alignment="center"
        onClose={() => setUpdateFidelizadoVisible(false)}
      >
        <CModalHeader>
          <CModalTitle>Actualizar Fidelizado</CModalTitle>
        </CModalHeader>
        <UpdateFidelizadoForm
          Fidelizado={props.Fidelizado}
          ciudades={props.ciudades}
          toast={props.toast}
          onCancel={() => setUpdateFidelizadoVisible(false)}
          onSuccess={() => {
            props.GetFidelizados()
            setUpdateFidelizadoVisible(false)
          }}
        />
      </CModal>
      <CButton style={{ margin: '2pt' }} onClick={() => setDeleteFidelizadoVisible(true)}>
        <CIcon icon={cilX} size="sm" />
      </CButton>
      <CModal
        visible={deleteFidelizadoVisible}
        alignment="center"
        onClose={() => setDeleteFidelizadoVisible(false)}
      >
        <CModalHeader>
          <CModalTitle>Eliminar Fidelizado</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CRow>
            <label>Esta seguro?</label>
          </CRow>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setDeleteFidelizadoVisible(false)}>
            Cerrar
          </CButton>
          <CButton color="primary" onClick={deleteFidelizado}>
            Eliminar
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}

const Fidelizados = () => {
  let navigate = useNavigate()
  const perfil = localStorage.getItem('perfil') !== null ? localStorage.getItem('perfil') : 'null'
  const [validated, setValidated] = useState(false)
  const [Fidelizados, setFidelizados] = useState([])
  const [ciudades, setCiudades] = useState([])
  const [CentroVentas, setCentroVentas] = useState([])
  const [filtro, setFiltro] = useState()
  const toastRef = useRef()

  const handleFiltroChange = (event) => {
    setFiltro(event.target.value)
  }

  const fetchFidelizados = async () => {
    let resultado = []
    if (perfil === '1') {
      resultado = await GetFidelizados()
    } else {
      resultado = await GetFidelizadosPorCentroVenta()
    }
    if (resultado.status === 401) {
      navigate('/Login', { replace: true })
    }
    if (resultado.status === 400 || resultado.status === 500) {
      toastRef.current.showToast(resultado.response, 'danger')
    }
    if (resultado.status === 200) {
      setFidelizados(resultado.response)
    }
  }

  const fetchCiudades = async () => {
    let ciudadesResultado = await GetCiudades()
    if (ciudadesResultado.status === 401) {
      navigate('/Login', { replace: true })
    }
    if (ciudadesResultado.status === 400 || ciudadesResultado.status === 500) {
      toastRef.current.showToast(ciudadesResultado.response, 'danger')
    }
    if (ciudadesResultado.status === 200) {
      setCiudades(ciudadesResultado.response)
    }
  }

  const fetchCentroVentas = async () => {
    let centroVentasResultado = []
    if (perfil === '1') {
      centroVentasResultado = await GetCentroVentas()
    } else {
      centroVentasResultado = await GetCentroVentaPorCompania()
    }
    if (centroVentasResultado.status === 401) {
      navigate('/Login', { replace: true })
    }
    if (centroVentasResultado.status === 400 || centroVentasResultado.status === 500) {
      toastRef.current.showToast(centroVentasResultado.response, 'danger')
    }
    if (centroVentasResultado.status === 200) {
      setCentroVentas(centroVentasResultado.response)
    }
  }

  useEffect(() => {
    fetchFidelizados()
    fetchCiudades()
    fetchCentroVentas()
  }, [])

  const handleSubmitFiltro = async (event) => {
    const form = event.currentTarget
    if (form.checkValidity() === false) {
      event.preventDefault()
      event.stopPropagation()
      setValidated(true)
    }
    let resultado = []
    if (perfil === '1') {
      resultado = await GetFidelizadosConFiltro(filtro)
    } else {
      resultado = await GetFidelizadosPorCentroVentaConFiltro(filtro)
    }
    setValidated(false)
    if (resultado.status === 400 || resultado.status === 500) {
      toastRef.current.showToast(resultado.response, 'danger')
    }
    if (resultado.status === 200) {
      setFidelizados(resultado.response)
    }
    event.preventDefault()
  }

  return (
    <>
      <Toast ref={toastRef}></Toast>
      <h1>Fidelizados</h1>
      <CRow>
        <CCol xs={12} className="px-0">
          <CCard>
            <CCardBody>
              <CForm
                className="row mt-1 needs-validation"
                validated={validated}
                onSubmit={handleSubmitFiltro}
              >
                <CRow className="mb-2">
                  <CCol xs={9}>
                    <CInputGroup className="mb-3">
                      <CInputGroupText id="basic-addon1">Filto:</CInputGroupText>
                      <CFormInput
                        placeholder="Filtro"
                        type="text"
                        id="filtro"
                        feedbackInvalid="Este campo es requerido"
                        onChange={handleFiltroChange}
                        required
                      />
                    </CInputGroup>
                  </CCol>
                  <CCol xs={3}>
                    <CButton className="me-3" color="primary" type="submit">
                      Buscar
                    </CButton>
                  </CCol>
                </CRow>
              </CForm>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
      <CRow className="mt-2">
        <CTable align="middle" bordered small hover>
          <CTableHead align="middle">
            <CTableRow>
              <CTableHeaderCell scope="col">Nombre</CTableHeaderCell>
              <CTableHeaderCell scope="col">Puntos</CTableHeaderCell>
              <CTableHeaderCell scope="col">
                <AddFidelizadoModal
                  GetFidelizados={fetchFidelizados}
                  ciudades={ciudades}
                  Perfil={perfil}
                  CentroVentas={CentroVentas}
                  toast={toastRef}
                />
              </CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody align="middle">
            {Fidelizados.map((fidelizado) => (
              <CTableRow key={fidelizado.id}>
                <CTableHeaderCell>{fidelizado.nombre}</CTableHeaderCell>
                <CTableHeaderCell>{fidelizado.puntos ?? 0}</CTableHeaderCell>
                <CTableHeaderCell>
                  <TaskFidelizado
                    GetFidelizados={fetchFidelizados}
                    ciudades={ciudades}
                    Fidelizado={fidelizado}
                    Perfil={perfil}
                    CentroVentas={CentroVentas}
                    toast={toastRef}
                  />
                </CTableHeaderCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </CRow>
    </>
  )
}

export default Fidelizados
