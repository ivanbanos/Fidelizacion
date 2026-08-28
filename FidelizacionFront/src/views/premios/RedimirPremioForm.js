import { React, useState, useEffect } from 'react'
import {
  CButton,
  CRow,
  CCol,
  CFormInput,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CForm,
} from '@coreui/react'
import RedimirPremio from 'src/services/premios/RedimirPremio'

const RedimirPremioForm = (props) => {
  const centroVenta = localStorage.getItem('idCentroVenta')
  const [validated, setValidated] = useState(false)
  const [newDocumentoFidelizado, setNewDocumentoFidelizadoChange] = useState()
  const [newCantidad, setNewCantidadChange] = useState()
  const [respuestaRedencionPremio, setRespuestaRedencionPremio] = useState(null)

  useEffect(() => {
    if (!props.visible) {
      setValidated(false)
      setNewDocumentoFidelizadoChange()
      setNewCantidadChange()
      setRespuestaRedencionPremio(null)
    }
  }, [props.visible])

  const handleDocumentoFidelizadoChange = (event) => {
    setNewDocumentoFidelizadoChange(event.target.value)
  }
  const handleCantidadChange = (event) => {
    setNewCantidadChange(event.target.value)
  }

  const redimirPremio = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (form.checkValidity() === false) {
      event.stopPropagation()
      setValidated(true)
    }

    if (form.checkValidity() === true) {
      let resultado = await RedimirPremio(
        props.Premio.guid,
        newCantidad,
        newDocumentoFidelizado,
        centroVenta,
      )
      setValidated(false)
      if (resultado.status === 400 || resultado.status === 403 || resultado.status === 500) {
        props.toast.current.showToast(resultado.response, 'danger')
      }
      if (resultado.status === 200) {
        if (props.onRedimido) {
          props.onRedimido()
        }
        setRespuestaRedencionPremio(resultado.response)
      }
    }
  }

  const handlePrint = () => {
    const printWindow = window.open('', '_blank')
    printWindow.document.write(`
      <html>
        <head>
          <title>Acta de Entrega de Premio</title>
        </head>
        <body>
        <div>
          <h3>Acta de Entrega de Premio</h3>
          <br />
          <br />
          <p>
            En ${respuestaRedencionPremio.ciudadCentroVenta}, a${' '}
            ${respuestaRedencionPremio.fechaRedencion}, se lleva a cabo la ceremonia de entrega del
            premio ${respuestaRedencionPremio.descripcioPremio}, otorgado por${' '}
            ${respuestaRedencionPremio.nombreCentroVenta}, a cambio del consumo de${' '}
            ${respuestaRedencionPremio.puntosConsumidos} puntos.
          </p>
          <br />
          <p>
            Quedando un saldo disponibles ${respuestaRedencionPremio.puntosRestantes} puntos.
          </p>
          <br />
          <br />
          <p>____________________________ </p>
          <p> ${respuestaRedencionPremio.nombreFidelizado}</p>
          <p> ${respuestaRedencionPremio.cedulaFidelizado}</p>
        </div>
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }

  return (
    <CModal visible={props.visible} alignment="center" onClose={props.onClose}>
      {respuestaRedencionPremio === null ? (
        <>
          <CModalHeader>
            <CModalTitle>Redimir Premio</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <CForm
              className="row g-3 needs-validation"
              noValidate
              validated={validated}
              onSubmit={redimirPremio}
            >
              <CRow className="mb-2">
                <CCol xs={3}>Documento Fidelizado*:</CCol>
                <CCol xs={9}>
                  <CFormInput
                    placeholder="Documento Fidelizado"
                    type="number"
                    feedbackInvalid="Este campo es requerido"
                    onChange={handleDocumentoFidelizadoChange}
                    required
                  />
                </CCol>
              </CRow>
              <CRow className="mb-2">
                <CCol xs={3}>Cantidad*:</CCol>
                <CCol xs={9}>
                  <CFormInput
                    placeholder="Cantidad"
                    type="number"
                    feedbackInvalid="Este campo es requerido"
                    onChange={handleCantidadChange}
                    required
                  />
                </CCol>
              </CRow>
              <CModalFooter>
                <CButton color="secondary" onClick={props.onClose}>
                  Cerrar
                </CButton>
                <CButton color="primary" type="submit">
                  Redimir
                </CButton>
              </CModalFooter>
            </CForm>
          </CModalBody>
        </>
      ) : (
        <>
          <CModalHeader>
            <CModalTitle>Premio Redimido Exitosamente!</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <div>
              <h3>Acta de Entrega de Premio</h3>
              <br />
              <br />
              <p>
                En {respuestaRedencionPremio.ciudadCentroVenta}, a{' '}
                {respuestaRedencionPremio.fechaRedencion}, se lleva a cabo la ceremonia de entrega
                del premio {respuestaRedencionPremio.descripcioPremio}, otorgado por{' '}
                {respuestaRedencionPremio.nombreCentroVenta}, a cambio del consumo de{' '}
                {respuestaRedencionPremio.puntosConsumidos} puntos.
              </p>
              <br />
              <p>
                Quedando un saldo disponibles de {respuestaRedencionPremio.puntosRestantes} puntos.
              </p>
              <br />
              <br />
              <p>____________________________ </p>
              <p> {respuestaRedencionPremio.nombreFidelizado}</p>
              <p> {respuestaRedencionPremio.cedulaFidelizado}</p>
            </div>
          </CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={props.onClose}>
              Cerrar
            </CButton>
            <CButton color="primary" onClick={handlePrint}>
              Imprimir
            </CButton>
          </CModalFooter>
        </>
      )}
    </CModal>
  )
}

export default RedimirPremioForm
