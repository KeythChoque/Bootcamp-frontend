//useEffect, nos ayuda a controlar el ciclo de vida de un componente. Creacion, actualizacion y eliminacion del COMPONENTE

export const fetchStudents = async () => {
  const response = await fetch('https://6a2c6fbf3e2b60ab038fbf7e.mockapi.io/api/v1/students')

  return await response.json()
}

//CREAR UN NUEVO ESTUDIANTE
export const createStudent = async (payload) => {//ya tienen una plantilla para las aplicaciones
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  }
  const response =await fetch('https://6a2c6fbf3e2b60ab038fbf7e.mockapi.io/api/v1/students',options)

  return await response.json()
}

export const getStudentById = async (id) => {
  const response =await fetch(`https://6a2c6fbf3e2b60ab038fbf7e.mockapi.io/api/v1/students/${id}`)//comillas hacia dentro para concadenar una direccion web

  return await response.json()
}

//PARA ACTUALIZAR LOS CAMPOS DE UN ESTUDIANTE
export const updateStudent = async (payload) => {
  const options = {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name : payload.name,
      city : payload.city
    })
  }

  const response = await fetch(`https://6a2c6fbf3e2b60ab038fbf7e.mockapi.io/api/v1/students/${payload.id}`,options)

  return await response.json()
}

//PARA ELIMINAR UN ESTUDIANTE
export const removeStudent = async (id) => {
  const options = {
    method: 'DELETE'
  }

  const response = await fetch(`https://6a2c6fbf3e2b60ab038fbf7e.mockapi.io/api/v1/students/${id}`,options)

  return await response.json()
}