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
import UpdateFidelizado from 'src/services/fidelizados/UpdateFidelizado'
import { tiposDocumento, sexos, profesiones } from 'src/constants/catalogosFidelizado'

const UpdateFidelizadoForm = (props) => {
  const [validated, setValidated] = useState(false)
  const [newTipoDocumento] = useState(props.Fidelizado.tipoDocumentoId)
  const [newDocumento] = useState(props.Fidelizado.documento)
  const [newNombre, setNewNombre] = useState(props.Fidelizado.nombre)
  const [newPorcentajePunto, setNewPorcentajePuntoChange] = useState(
    props.Fidelizado.porcentajePuntos,
  )
  const [newTelefono, setNewTelefonoChange] = useState(props.Fidelizado.telefono)
  const [newCelular, setNewCelularChange] = useState(props.Fidelizado.celular)
  const [newDireccion, setNewDireccionChange] = useState(props.Fidelizado.direccion)
  const [newEstrato, setNewEstratoChange] = useState(props.Fidelizado.estrato)
  const [newNumeroHijos, setNewNumeroHijosChange] = useState(props.Fidelizado.numeroHijos)
  const [newSexo, setNewSexoChange] = useState(props.Fidelizado.sexoId)
  const [newCiudad, setNewCiudad] = useState(props.Fidelizado.ciudadId)
  const [newProfesion, setNewProfesion] = useState(props.Fidelizado.profesionId)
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

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (form.checkValidity() === false) {
      event.stopPropagation()
    }
    setValidated(true)
    if (form.checkValidity() === true) {
      let fidelizado = props.Fidelizado
      fidelizado.nombre = newNombre
      fidelizado.porcentajePuntos = newPorcentajePunto
      fidelizado.telefono = newTelefono
      fidelizado.celular = newCelular
      fidelizado.direccion = newDireccion
      fidelizado.estrato = newEstrato
      fidelizado.numero = newNumeroHijos
      fidelizado.sexoId = newSexo
      fidelizado.ciudadId = newCiudad
      fidelizado.profesionId = newProfesion
      if (props.CentroVentaId) {
        fidelizado.centroVentaId = Number(props.CentroVentaId)
      }
      let resultado = await UpdateFidelizado(props.Fidelizado)
      setValidated(false)
      if (resultado.status === 400 || resultado.status === 500) {
        props.toast.current.showToast(resultado.response, 'danger')
      }
      if (resultado.status === 200) {
        props.toast.current.showToast('Fidelizado actualizado con exito', 'success')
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
            <CFormSelect aria-label="Tipo de documento" value={newTipoDocumento} disabled>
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
            <CFormInput placeholder="Documento" value={newDocumento} type="number" disabled />
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>Nombre*:</CCol>
          <CCol xs={9}>
            <CFormInput
              placeholder="Nombre"
              value={newNombre}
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
              value={newPorcentajePunto}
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
              value={newTelefono === '0000000000' ? '' : newTelefono}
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
              value={newCelular}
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
              value={newDireccion}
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
            <CFormInput
              placeholder="Estrato"
              value={newEstrato === 0 ? '' : newEstrato}
              type="number"
              onChange={handleEstratoChange}
            />
          </CCol>
        </CRow>
        <CRow className="mb-2">
          <CCol xs={3}>N&uacute;mero de Hijos:</CCol>
          <CCol xs={9}>
            <CFormInput
              placeholder="N&uacute;mero de Hijos"
              value={newNumeroHijos === 0 ? '' : newNumeroHijos}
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
              value={newSexo}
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
              value={newCiudad}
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
            <CFormSelect
              aria-label="Profesi&ocute;n"
              value={newProfesion}
              onChange={handleProfesionChange}
            >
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
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={props.onCancel}>
          Cerrar
        </CButton>
        <CButton color="primary" type="submit">
          Actualizar
        </CButton>
      </CModalFooter>
    </CForm>
  )
}

export default UpdateFidelizadoForm
