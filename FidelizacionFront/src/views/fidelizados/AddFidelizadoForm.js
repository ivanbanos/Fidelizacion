import { React, useState } from 'react'
import {
  CButton,
  CRow,
  CCol,
  CFormInput,
  CModalBody,
  CModalFooter,
  CFormSelect,
  CForm,
} from '@coreui/react'
import AddFidelizado from 'src/services/fidelizados/AddFidelizado'
import { tiposDocumento, sexos, profesiones } from 'src/constants/catalogosFidelizado'

const AddFidelizadoForm = (props) => {
  const centroVenta = localStorage.getItem('idCentroVenta')
  const [validated, setValidated] = useState(false)
  const inputCentroVentaVisible = props.Perfil === '1' || props.Perfil === '2'
  const [newTipoDocumento, setNewTipoDocumento] = useState()
  const [newDocumento, setNewDocumento] = useState()
  const [newNombre, setNewNombre] = useState()
  const [newPorcentajePunto, setNewPorcentajePuntoChange] = useState()
  const [newTelefono, setNewTelefonoChange] = useState('0000000000')
  const [newCelular, setNewCelularChange] = useState()
  const [newDireccion, setNewDireccionChange] = useState()
  const [newEstrato, setNewEstratoChange] = useState(0)
  const [newNumeroHijos, setNewNumeroHijosChange] = useState(0)
  const [newSexo, setNewSexoChange] = useState()
  const [newCiudad, setNewCiudad] = useState()
  const [newProfesion, setNewProfesion] = useState(0)
  const [newCentroVenta, setNewCentroVentaChange] = useState(centroVenta)
  const handleTipoDocumentoChange = (event) => {
    setNewTipoDocumento(event.target.value)
  }
  const handleDocumentoChange = (event) => {
    setNewDocumento(event.target.value)
  }
  const handleNombreChange = (event) => {
    setNewNombre(event.target.value)
  }
  const handlePorcentajePuntoChange = (event) => {
    setNewPorcentajePuntoChange(event.target.value)
  }
  const handleTelefonoChange = (event) => {
    setNewTelefonoChange(event.target.value)
  }
  const handleCelularChange = (event) => {
    setNewCelularChange(event.target.value)
  }
  const handleDireccionChange = (event) => {
    setNewDireccionChange(event.target.value)
  }
  const handleEstratoChange = (event) => {
    setNewEstratoChange(event.target.value)
  }
  const handleNumeroHijosChange = (event) => {
    setNewNumeroHijosChange(event.target.value)
  }
  const handleSexoChange = (event) => {
    setNewSexoChange(event.target.value)
  }
  const handleCiudadChange = (event) => {
    setNewCiudad(event.target.value)
  }
  const handleProfesionChange = (event) => {
    setNewProfesion(event.target.value)
  }
  const handleCentroVentaChange = (event) => {
    setNewCentroVentaChange(event.target.value)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (form.checkValidity() === false) {
      event.stopPropagation()
    }
    setValidated(true)
    if (form.checkValidity() === true) {
      let resultado = await AddFidelizado(
        newDocumento,
        newTipoDocumento,
        newNombre,
        newPorcentajePunto,
        newCentroVenta,
        newTelefono,
        newCelular,
        newDireccion,
        newEstrato,
        newNumeroHijos,
        newSexo,
        newCiudad,
        newProfesion,
      )
      setValidated(false)
      if (resultado.status === 400 || resultado.status === 500) {
        props.toast.current.showToast(resultado.response, 'danger')
      }
      if (resultado.status === 200) {
        props.toast.current.showToast('Fidelizado agregado con exito', 'success')
        props.onSuccess()
      }
    }
  }

  return (
    <CForm
      className="row g-3 needs-validation"
      noValidate
      validated={validated}
      onSubmit={handleSubmit}
    >
      <CModalBody>
        <CRow className="mb-2">
          <CCol xs={3}>Tipo documento*:</CCol>
          <CCol xs={9}>
            <CFormSelect
              aria-label="Tipo de documento"
              feedbackInvalid="Este campo es requerido"
              onChange={handleTipoDocumentoChange}
              required
            >
              <option selected="" value="">
                Seleccione una opci&oacute;n
              </option>
              {tiposDocumento.map((tipoDocumento) => (
                <option key={tipoDocumento.value} value={tipoDocumento.value}>
                  {tipoDocumento.name}
                </option>
              ))}
            </CFormSelect>
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Documento*:</CCol>
          <CCol xs={9}>
            <CFormInput
              placeholder="Documento"
              type="number"
              feedbackInvalid="Este campo es requerido"
              onChange={handleDocumentoChange}
              required
            />
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Nombre*:</CCol>
          <CCol xs={9}>
            <CFormInput
              placeholder="Nombre"
              type="text"
              feedbackInvalid="Este campo es requerido"
              onChange={handleNombreChange}
              required
            />
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Porcentaje de Puntos*:</CCol>
          <CCol xs={9}>
            <CFormInput
              placeholder="Porcentaje de Puntos"
              type="number"
              feedbackInvalid="Este campo es requerido"
              onChange={handlePorcentajePuntoChange}
              required
            />
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Tel&eacute;fono:</CCol>
          <CCol xs={9}>
            <CFormInput
              placeholder="Tel&eacute;fono"
              type="number"
              onChange={handleTelefonoChange}
            />
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Celular*:</CCol>
          <CCol xs={9}>
            <CFormInput
              placeholder="Celular"
              type="number"
              feedbackInvalid="Este campo es requerido"
              onChange={handleCelularChange}
              required
            />
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Direcci&oacute;n*:</CCol>
          <CCol xs={9}>
            <CFormInput
              placeholder="Direcci&oacute;n"
              type="text"
              feedbackInvalid="Este campo es requerido"
              onChange={handleDireccionChange}
              required
            />
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Estrato:</CCol>
          <CCol xs={9}>
            <CFormInput placeholder="Estrato" type="number" onChange={handleEstratoChange} />
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>N&uacute;mero de Hijos:</CCol>
          <CCol xs={9}>
            <CFormInput
              placeholder="N&uacute;mero de Hijos"
              type="number"
              onChange={handleNumeroHijosChange}
            />
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Sexo*:</CCol>
          <CCol xs={9}>
            <CFormSelect
              aria-label="Sexo"
              feedbackInvalid="Este campo es requerido"
              onChange={handleSexoChange}
              required
            >
              <option selected="" value="">
                Seleccione una opci&oacute;n
              </option>
              {sexos.map((sexo) => (
                <option key={sexo.value} value={sexo.value}>
                  {sexo.name}
                </option>
              ))}
            </CFormSelect>
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Ciudad*:</CCol>
          <CCol xs={9}>
            <CFormSelect
              aria-label="Ciudad"
              feedbackInvalid="Este campo es requerido"
              onChange={handleCiudadChange}
              required
            >
              <option selected="" value="">
                Seleccione una opci&oacute;n
              </option>
              {props.ciudades.map((ciudad) => (
                <option key={ciudad.id} value={ciudad.id}>
                  {ciudad.nombre}
                </option>
              ))}
            </CFormSelect>
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Profesi&oacute;n:</CCol>
          <CCol xs={9}>
            <CFormSelect aria-label="Profesi&ocute;n" onChange={handleProfesionChange}>
              <option selected="" value="">
                Seleccione una opci&oacute;n
              </option>
              {profesiones.map((profesion) => (
                <option key={profesion.value} value={profesion.value}>
                  {profesion.name}
                </option>
              ))}
            </CFormSelect>
          </CCol>
        </CRow>
        {inputCentroVentaVisible && (
          <CRow className="mb-2">
            <CCol xs={3}>Centro de Venta*:</CCol>
            <CCol xs={9}>
              <CFormSelect
                aria-label="Default select example"
                feedbackInvalid="Este campo es requerido"
                onChange={handleCentroVentaChange}
                required
              >
                <option selected="" value="">
                  Seleccione una opci&oacute;n
                </option>
                {props.CentroVentas.map((centroVenta) => (
                  <option key={centroVenta.id} value={centroVenta.id}>
                    {centroVenta.nombre}
                  </option>
                ))}
              </CFormSelect>
            </CCol>
          </CRow>
        )}
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={props.onCancel}>
          Cerrar
        </CButton>
        <CButton color="primary" type="submit">
          Agregar
        </CButton>
      </CModalFooter>
    </CForm>
  )
}

export default AddFidelizadoForm
