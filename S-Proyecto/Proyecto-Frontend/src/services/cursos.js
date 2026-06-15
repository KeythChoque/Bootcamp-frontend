//useEffect, nos ayuda a controlar el ciclo de vida de un componente. Creacion, actualizacion y eliminacion del COMPONENTE

export const fetchCursos = async () => {
  const response = await fetch('https://6a2f55ccc9776ca6c0c56457.mockapi.io/api/v1/cursos')

  return await response.json()
}

export const crearCursos = async (payload) => {//ya tienen una plantilla para las aplicaciones
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  }
  const response =await fetch('https://6a2f55ccc9776ca6c0c56457.mockapi.io/api/v1/cursos',options)

  return await response.json()
}

export const getCursosById = async (id) => {
  const response =await fetch(`https://6a2f55ccc9776ca6c0c56457.mockapi.io/api/v1/cursos/${id}`)//comillas hacia dentro para concadenar una direccion web

  return await response.json()
}

export const actualizarCursos = async (payload) => {
  const options = {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      des_curso : payload.des_curso,
      cre_curso : payload.cre_curso
    })
  }

  const response = await fetch(`https://6a2f55ccc9776ca6c0c56457.mockapi.io/api/v1/cursos/${payload.id}`,options)

  return await response.json()
}

export const borrarCursos = async (id) => {
  const options = {
    method: 'DELETE'
  }

  const response = await fetch(`https://6a2f55ccc9776ca6c0c56457.mockapi.io/api/v1/cursos/${id}`,options)

  return await response.json()
}