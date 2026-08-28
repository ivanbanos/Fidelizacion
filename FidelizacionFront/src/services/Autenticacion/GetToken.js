import configData from '../../config.json'

const leerCuerpo = async (response) => {
  const texto = await response.text()
  try {
    return JSON.parse(texto)
  } catch (error) {
    return texto
  }
}

const GetToken = async (username, password, centroVentaId) => {
  try {
    const cuerpo = { nombreUsuario: username, contrasena: password }
    if (centroVentaId) {
      cuerpo.centroVentaId = Number(centroVentaId)
    }
    const response = await fetch(configData.SERVER_URL + '/api/Usuarios/Autenticar', {
      method: 'POST',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify(cuerpo),
    })

    const contenido = await leerCuerpo(response)

    if (response.status === 200) {
      return { autenticado: true, token: contenido }
    }

    if (response.status === 409 && contenido && contenido.centrosVenta) {
      return {
        autenticado: false,
        requiereCentroVenta: true,
        centrosVenta: contenido.centrosVenta,
        mensaje: contenido.mensaje,
      }
    }

    return {
      autenticado: false,
      mensaje:
        typeof contenido === 'string' && contenido ? contenido : 'No fue posible iniciar sesión',
    }
  } catch (error) {
    return { autenticado: false, mensaje: 'No fue posible conectarse con el servidor' }
  }
}

export default GetToken
