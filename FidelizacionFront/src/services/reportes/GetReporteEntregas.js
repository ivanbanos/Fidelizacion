import configData from '../../config.json'

const GetReporteEntregas = async (filtros) => {
  try {
    const token = localStorage.getItem('token')
    const params = new URLSearchParams()
    if (filtros.fechaInicio) params.append('fechaInicio', filtros.fechaInicio)
    if (filtros.fechaFin) params.append('fechaFin', filtros.fechaFin)
    if (filtros.isleroGuid) params.append('isleroGuid', filtros.isleroGuid)
    if (filtros.centroVentaId) params.append('centroVentaId', filtros.centroVentaId)
    if (filtros.premioGuid) params.append('premioGuid', filtros.premioGuid)

    const response = await fetch(
      configData.SERVER_URL + '/api/Reportes/Entregas?' + params.toString(),
      {
        method: 'GET',
        mode: 'cors',
        headers: {
          'Access-Control-Allow-Origin': '*',
          accept: 'text/plain',
          Authorization: 'Bearer ' + token,
          'sec-fetch-mode': 'cors',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Allow-Methods': 'OPTIONS,POST,GET',
        },
      },
    )
    if (response.status === 200) {
      let reporte = await response.json()
      return { status: response.status, response: reporte }
    }
    if (response.status === 400 || response.status === 403 || response.status === 500) {
      return { status: response.status, response: await response.text() }
    }
    return { status: response.status, response: await response.text() }
  } catch (error) {
    return { status: 500, response: error }
  }
}

export default GetReporteEntregas
