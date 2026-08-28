import { React, useState, useEffect, useRef } from 'react'
import {
  CRow,
  CCol,
  CCard,
  CCardBody,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CFormInput,
  CFormSelect,
  CForm,
  CButton,
} from '@coreui/react'
import GetReporteEntregas from 'src/services/reportes/GetReporteEntregas'
import GetUsuarios from 'src/services/usuarios/GetUsuarios'
import GetUsuariosPorCompania from 'src/services/usuarios/GetUsuariosPorCompania'
import GetCentroVentas from 'src/services/centroVentas/GetCentroVentas'
import GetCentroVentaPorCompania from 'src/services/centroVentas/GetCentroVentaPorCompania'
import GetPremiosPorCentroVenta from 'src/services/premios/GetPremiosPorCompania'
import Toast from '../notifications/toasts/Toasts'

const ReporteEntregasIsleros = () => {
  const perfil = localStorage.getItem('perfil')
  const toastRef = useRef()

  const [isleros, setIsleros] = useState([])
  const [centroVentas, setCentroVentas] = useState([])
  const [premios, setPremios] = useState([])

  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')
  const [isleroGuid, setIsleroGuid] = useState('')
  const [centroVentaId, setCentroVentaId] = useState('')
  const [premioGuid, setPremioGuid] = useState('')

  const [detalle, setDetalle] = useState([])
  const [totalesPorIslero, setTotalesPorIslero] = useState([])
  const [totalesPorPremio, setTotalesPorPremio] = useState([])

  const fetchReporte = async (filtros) => {
    let resultado = await GetReporteEntregas(filtros)
    if (resultado.status === 400 || resultado.status === 403 || resultado.status === 500) {
      toastRef.current.showToast(resultado.response, 'danger')
    }
    if (resultado.status === 200) {
      setDetalle(resultado.response.detalle)
      setTotalesPorIslero(resultado.response.totalesPorIslero)
      setTotalesPorPremio(resultado.response.totalesPorPremio)
    }
  }

  useEffect(() => {
    const fetchFiltros = async () => {
      let usuariosResultado = perfil === '1' ? await GetUsuarios() : await GetUsuariosPorCompania()
      if (usuariosResultado.status === 200) {
        setIsleros(usuariosResultado.response.filter((u) => u.perfil === 'Islero'))
      }

      let centroVentasResultado =
        perfil === '1' ? await GetCentroVentas() : await GetCentroVentaPorCompania()
      if (centroVentasResultado.status === 200) {
        setCentroVentas(centroVentasResultado.response)
      }
    }
    fetchFiltros()
    fetchReporte({})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const fetchPremios = async () => {
      if (!centroVentaId) {
        setPremios([])
        setPremioGuid('')
        return
      }
      let premiosResultado = await GetPremiosPorCentroVenta(centroVentaId)
      if (premiosResultado.status === 200) {
        setPremios(premiosResultado.response)
      } else {
        setPremios([])
      }
      setPremioGuid('')
    }
    fetchPremios()
  }, [centroVentaId])

  const handleSubmit = (event) => {
    event.preventDefault()
    fetchReporte({ fechaInicio, fechaFin, isleroGuid, centroVentaId, premioGuid })
  }

  const handleLimpiarFiltros = () => {
    setFechaInicio('')
    setFechaFin('')
    setIsleroGuid('')
    setCentroVentaId('')
    setPremioGuid('')
    fetchReporte({})
  }

  const handleExportarExcel = async () => {
    const XLSX = await import('xlsx')

    const hojaDetalle = XLSX.utils.json_to_sheet(
      detalle.map((entrega) => ({
        'Fecha y hora': entrega.fechaHora,
        Islero: entrega.islero,
        Fidelizado: entrega.fidelizado,
        Documento: entrega.documentoFidelizado,
        Premio: entrega.premio,
        'Puntos redimidos': entrega.puntosRedimidos,
      })),
    )
    const hojaTotalesPorIslero = XLSX.utils.json_to_sheet(
      totalesPorIslero.map((total) => ({
        Islero: total.islero,
        Entregas: total.cantidadEntregas,
        'Puntos redimidos': total.puntosRedimidos,
      })),
    )
    const hojaTotalesPorPremio = XLSX.utils.json_to_sheet(
      totalesPorPremio.map((total) => ({
        Premio: total.premio,
        Entregas: total.cantidadEntregas,
        'Puntos redimidos': total.puntosRedimidos,
      })),
    )

    const libro = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(libro, hojaDetalle, 'Detalle')
    XLSX.utils.book_append_sheet(libro, hojaTotalesPorIslero, 'Totales por Islero')
    XLSX.utils.book_append_sheet(libro, hojaTotalesPorPremio, 'Totales por Premio')
    XLSX.writeFile(libro, `ReporteEntregasIsleros_${new Date().toISOString().slice(0, 10)}.xlsx`)
  }

  return (
    <>
      <Toast ref={toastRef}></Toast>
      <h1>Reporte de Entregas de los Isleros</h1>
      <CRow>
        <CCol xs={12} className="px-0">
          <CCard>
            <CCardBody>
              <CForm className="row g-3 mt-1" onSubmit={handleSubmit}>
                <CCol xs={12} md={2}>
                  Fecha inicio:
                  <CFormInput
                    type="date"
                    value={fechaInicio}
                    onChange={(event) => setFechaInicio(event.target.value)}
                  />
                </CCol>
                <CCol xs={12} md={2}>
                  Fecha fin:
                  <CFormInput
                    type="date"
                    value={fechaFin}
                    onChange={(event) => setFechaFin(event.target.value)}
                  />
                </CCol>
                <CCol xs={12} md={3}>
                  Islero:
                  <CFormSelect
                    value={isleroGuid}
                    onChange={(event) => setIsleroGuid(event.target.value)}
                  >
                    <option value="">Todos</option>
                    {isleros.map((islero) => (
                      <option key={islero.guid} value={islero.guid}>
                        {islero.nombreUsuario}
                      </option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol xs={12} md={3}>
                  Centro de venta:
                  <CFormSelect
                    value={centroVentaId}
                    onChange={(event) => setCentroVentaId(event.target.value)}
                  >
                    <option value="">Todos</option>
                    {centroVentas.map((cv) => (
                      <option key={cv.id} value={cv.id}>
                        {cv.nombre}
                      </option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol xs={12} md={3}>
                  Premio:
                  <CFormSelect
                    value={premioGuid}
                    disabled={!centroVentaId}
                    onChange={(event) => setPremioGuid(event.target.value)}
                  >
                    <option value="">{centroVentaId ? 'Todos' : 'Elija un centro de venta'}</option>
                    {premios.map((premio) => (
                      <option key={premio.guid} value={premio.guid}>
                        {premio.nombre}
                      </option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol xs={12}>
                  <CButton color="primary" type="submit" className="me-2">
                    Buscar
                  </CButton>
                  <CButton
                    color="secondary"
                    type="button"
                    className="me-2"
                    onClick={handleLimpiarFiltros}
                  >
                    Limpiar filtros
                  </CButton>
                  <CButton
                    color="secondary"
                    type="button"
                    disabled={detalle.length === 0}
                    onClick={handleExportarExcel}
                  >
                    Exportar a Excel
                  </CButton>
                </CCol>
              </CForm>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <h5 className="mt-4">Detalle</h5>
      <CRow className="mt-2">
        <CTable align="middle" bordered small hover>
          <CTableHead align="middle">
            <CTableRow>
              <CTableHeaderCell scope="col">Fecha y hora</CTableHeaderCell>
              <CTableHeaderCell scope="col">Islero</CTableHeaderCell>
              <CTableHeaderCell scope="col">Fidelizado</CTableHeaderCell>
              <CTableHeaderCell scope="col">Documento</CTableHeaderCell>
              <CTableHeaderCell scope="col">Premio</CTableHeaderCell>
              <CTableHeaderCell scope="col">Puntos redimidos</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody align="middle">
            {detalle.map((entrega, index) => (
              <CTableRow key={index}>
                <CTableDataCell>{entrega.fechaHora}</CTableDataCell>
                <CTableDataCell>{entrega.islero}</CTableDataCell>
                <CTableDataCell>{entrega.fidelizado}</CTableDataCell>
                <CTableDataCell>{entrega.documentoFidelizado}</CTableDataCell>
                <CTableDataCell>{entrega.premio}</CTableDataCell>
                <CTableDataCell>{entrega.puntosRedimidos}</CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </CRow>

      <CRow className="mt-4">
        <CCol xs={12} md={6}>
          <h5>Totales por Islero</h5>
          <CTable align="middle" bordered small hover>
            <CTableHead align="middle">
              <CTableRow>
                <CTableHeaderCell scope="col">Islero</CTableHeaderCell>
                <CTableHeaderCell scope="col">Entregas</CTableHeaderCell>
                <CTableHeaderCell scope="col">Puntos redimidos</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody align="middle">
              {totalesPorIslero.map((total, index) => (
                <CTableRow key={index}>
                  <CTableDataCell>{total.islero}</CTableDataCell>
                  <CTableDataCell>{total.cantidadEntregas}</CTableDataCell>
                  <CTableDataCell>{total.puntosRedimidos}</CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
        </CCol>
        <CCol xs={12} md={6}>
          <h5>Totales por Premio</h5>
          <CTable align="middle" bordered small hover>
            <CTableHead align="middle">
              <CTableRow>
                <CTableHeaderCell scope="col">Premio</CTableHeaderCell>
                <CTableHeaderCell scope="col">Entregas</CTableHeaderCell>
                <CTableHeaderCell scope="col">Puntos redimidos</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody align="middle">
              {totalesPorPremio.map((total, index) => (
                <CTableRow key={index}>
                  <CTableDataCell>{total.premio}</CTableDataCell>
                  <CTableDataCell>{total.cantidadEntregas}</CTableDataCell>
                  <CTableDataCell>{total.puntosRedimidos}</CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
        </CCol>
      </CRow>
    </>
  )
}

export default ReporteEntregasIsleros
