import { React, useState, useEffect, useRef } from 'react'
import CIcon from '@coreui/icons-react'
import { cilContact, cilPencil, cilGift } from '@coreui/icons'
import {
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardTitle,
  CCardText,
  CModal,
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import GetCiudades from 'src/services/configuraciones/GetCiudades'
import AddFidelizadoForm from 'src/views/fidelizados/AddFidelizadoForm'
import BuscarYModificarFidelizado from './BuscarYModificarFidelizado'
import SeleccionarYEntregarPremio from './SeleccionarYEntregarPremio'
import Toast from '../notifications/toasts/Toasts'

const acciones = [
  {
    id: 'agregar',
    icon: cilContact,
    titulo: 'Agregar fidelizado',
    texto: 'Registra un nuevo cliente fidelizado en tu centro de venta.',
  },
  {
    id: 'modificar',
    icon: cilPencil,
    titulo: 'Modificar fidelizado',
    texto: 'Busca un fidelizado por documento y edita su información.',
  },
  {
    id: 'entregar',
    icon: cilGift,
    titulo: 'Entregar premio',
    texto: 'Selecciona un premio vigente y entrégalo a un fidelizado.',
  },
]

const AccesoRapido = () => {
  const perfil = localStorage.getItem('perfil')
  const [accionActiva, setAccionActiva] = useState(null)
  const [ciudades, setCiudades] = useState([])
  const toastRef = useRef()
  const cerrarAccion = () => setAccionActiva(null)

  useEffect(() => {
    const fetchCiudades = async () => {
      let resultado = await GetCiudades()
      if (resultado.status === 200) {
        setCiudades(resultado.response)
      }
    }
    fetchCiudades()
  }, [])

  return (
    <>
      <Toast ref={toastRef}></Toast>
      <CRow className="justify-content-center mt-4">
        {acciones.map((a) => (
          <CCol xs={12} md={4} key={a.id} className="mb-4">
            <CCard
              className="h-100 text-center"
              style={{ cursor: 'pointer' }}
              onClick={() => setAccionActiva(a.id)}
            >
              <CCardBody className="d-flex flex-column align-items-center justify-content-center py-5">
                <CIcon icon={a.icon} size="3xl" className="mb-3" />
                <CCardTitle>{a.titulo}</CCardTitle>
                <CCardText>{a.texto}</CCardText>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
      </CRow>
      <CModal visible={accionActiva === 'agregar'} alignment="center" onClose={cerrarAccion}>
        <CModalHeader>
          <CModalTitle>Agregar fidelizado</CModalTitle>
        </CModalHeader>
        <AddFidelizadoForm
          ciudades={ciudades}
          Perfil={perfil}
          CentroVentas={[]}
          toast={toastRef}
          onCancel={cerrarAccion}
          onSuccess={cerrarAccion}
        />
      </CModal>
      <BuscarYModificarFidelizado
        visible={accionActiva === 'modificar'}
        ciudades={ciudades}
        toast={toastRef}
        onClose={cerrarAccion}
      />
      <SeleccionarYEntregarPremio
        visible={accionActiva === 'entregar'}
        toast={toastRef}
        onClose={cerrarAccion}
      />
    </>
  )
}

export default AccesoRapido
