import { React, useState, useEffect } from 'react'
import {
  CButton,
  CRow,
  CCol,
  CFormSelect,
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CForm,
} from '@coreui/react'
import GetPremiosVigentesPorCentroVenta from 'src/services/premios/GetPremiosVigentesPorCentroVenta'
import RedimirPremioForm from 'src/views/premios/RedimirPremioForm'

const SeleccionarYEntregarPremio = (props) => {
  const centroVenta = localStorage.getItem('idCentroVenta')
  const [premios, setPremios] = useState([])
  const [premioSeleccionadoGuid, setPremioSeleccionadoGuid] = useState('')
  const [premioConfirmado, setPremioConfirmado] = useState(null)

  useEffect(() => {
    if (!props.visible) {
      setPremioSeleccionadoGuid('')
      setPremioConfirmado(null)
      return
    }
    const fetchPremios = async () => {
      let resultado = await GetPremiosVigentesPorCentroVenta(centroVenta)
      if (resultado.status === 200) {
        setPremios(resultado.response)
      }
    }
    fetchPremios()
  }, [props.visible])

  const handleContinuar = (event) => {
    event.preventDefault()
    let premio = premios.find((p) => p.guid === premioSeleccionadoGuid)
    setPremioConfirmado(premio)
  }

  if (premioConfirmado !== null) {
    return (
      <RedimirPremioForm
        visible={props.visible}
        Premio={premioConfirmado}
        toast={props.toast}
        onClose={props.onClose}
      />
    )
  }

  return (
    <CModal visible={props.visible} alignment="center" onClose={props.onClose}>
      <CModalHeader>
        <CModalTitle>Entregar premio</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CForm className="row g-3" onSubmit={handleContinuar}>
          <CRow className="mb-2">
            <CCol xs={9}>
              <CFormSelect
                aria-label="Premio"
                value={premioSeleccionadoGuid}
                onChange={(event) => setPremioSeleccionadoGuid(event.target.value)}
                required
              >
                <option value="">Seleccione un premio</option>
                {premios.map((premio) => (
                  <option key={premio.guid} value={premio.guid}>
                    {premio.nombre} ({premio.puntos} puntos)
                  </option>
                ))}
              </CFormSelect>
            </CCol>
            <CCol xs={3}>
              <CButton color="primary" type="submit" disabled={premioSeleccionadoGuid === ''}>
                Continuar
              </CButton>
            </CCol>
          </CRow>
        </CForm>
      </CModalBody>
    </CModal>
  )
}

export default SeleccionarYEntregarPremio
