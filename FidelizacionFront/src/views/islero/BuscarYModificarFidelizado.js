import { React, useState, useEffect } from 'react'
import {
  CButton,
  CRow,
  CCol,
  CFormInput,
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CForm,
} from '@coreui/react'
import GetFidelizadoPorCentroVentaYDocumento from 'src/services/fidelizados/GetFidelizadoPorCentroVentaYDocumento'
import UpdateFidelizadoForm from 'src/views/fidelizados/UpdateFidelizadoForm'

const BuscarYModificarFidelizado = (props) => {
  const [documento, setDocumento] = useState('')
  const [fidelizado, setFidelizado] = useState(null)
  const [noEncontrado, setNoEncontrado] = useState(false)

  useEffect(() => {
    if (!props.visible) {
      setDocumento('')
      setFidelizado(null)
      setNoEncontrado(false)
    }
  }, [props.visible])

  const handleBuscar = async (event) => {
    event.preventDefault()
    setNoEncontrado(false)
    let resultado = await GetFidelizadoPorCentroVentaYDocumento(documento)
    if (resultado.status === 400 || resultado.status === 500) {
      props.toast.current.showToast(resultado.response, 'danger')
    }
    if (resultado.status === 200) {
      if (resultado.response.length > 0) {
        setFidelizado(resultado.response[0])
      } else {
        setNoEncontrado(true)
      }
    }
  }

  return (
    <CModal visible={props.visible} alignment="center" onClose={props.onClose}>
      <CModalHeader>
        <CModalTitle>Modificar fidelizado</CModalTitle>
      </CModalHeader>
      {fidelizado === null ? (
        <CModalBody>
          <CForm className="row g-3" onSubmit={handleBuscar}>
            <CRow className="mb-2">
              <CCol xs={9}>
                <CFormInput
                  placeholder="Número de documento"
                  type="text"
                  value={documento}
                  onChange={(event) => setDocumento(event.target.value)}
                  required
                />
              </CCol>
              <CCol xs={3}>
                <CButton color="primary" type="submit">
                  Buscar
                </CButton>
              </CCol>
            </CRow>
            {noEncontrado && (
              <CRow>
                <CCol>No se encontró un fidelizado con ese documento en tu centro de venta.</CCol>
              </CRow>
            )}
          </CForm>
        </CModalBody>
      ) : (
        <UpdateFidelizadoForm
          Fidelizado={fidelizado}
          CentroVentaId={localStorage.getItem('idCentroVenta')}
          ciudades={props.ciudades}
          toast={props.toast}
          onCancel={props.onClose}
          onSuccess={props.onClose}
        />
      )}
    </CModal>
  )
}

export default BuscarYModificarFidelizado
