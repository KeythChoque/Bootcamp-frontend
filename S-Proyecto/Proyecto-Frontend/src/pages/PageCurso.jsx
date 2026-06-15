import { useEffect, useState } from "react"

import Swal from 'sweetalert2'
import { actualizarCursos, borrarCursos, crearCursos, fetchCursos, getCursosById } from "../services/cursos"

const PageCurso = () => {
  const [curso, setCursos] = useState([])
  const [contador, setContador] = useState(0)

  //useEffect(Function, dependecias)
  
  useEffect(()=> {
    fetchCursos() //devuelve una promesa
      .then(data => setCursos(data) )
  }, [])// Este useEffect se ejecuta si o si la primera vez

  const [form, setForm] = useState({
    cod_curso: '',
    des_curso: '',
    cre_curso: ''
  })

  //PARA CREAR UN NUEVO ESTUDIANTE
  //TAMBIEN ACTUALIZAMOS LOS DATOS
  const GuardarC = async (event) => {
    event.preventDefault() // Evitamos que la página se actualice

    const isNew = form.cod_curso === ''

    if (isNew){
      
      const newCursos = {
        des_curso: form.des_curso,
        cre_curso: form.cre_curso,
      }

      //const updatedStudens = [...students, newStudent]
      //setStudents(updatedStudens)

      const response = await crearCursos(newCursos)
    }
    else {
      const response = await actualizarCursos(form)
    }

    // ACTUALIZA LOS DATOS DE LA PAGINA
    const dataCursos = await fetchCursos()
    setCursos(dataCursos)

    setForm({
      cod_curso: '',
      des_curso: '',
      cre_curso: ''
    })
  }

  const ActualizarC = (event) => {
    const { des_curso, value } = event.target

    setForm({ ...form, [des_curso]: value })
  }

  const LeerC = async (cod_curso) => {
    
    const dataCursos = await getCursosById(cod_curso)

    setForm(dataCursos)
  }

  const BorrarC = async (cod_curso) => {
    
    Swal.fire({
      title: "Estas Seguro?",
      text: "Ya no podras revertir esto!",
      icon: "Aviso",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async(result) => {
      if (result.isConfirmed) {
        /*Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });*/
        const response = await borrarCursos(cod_curso)

        const dataCursos = await fetchCursos()
        setCursos(dataCursos)
      }
    });
    
  }

  return (
    <main className="w-96 mx-auto border border-slate-400 rounded-lg mt-6 p-3">
      <h1 className="text-2xl text-center text-slate-700 font-bold mb-4">Curso</h1>

      <form
        className="flex flex-col gap-4 bg-slate-100 p-3 rounded-lg border"
        onSubmit={GuardarC}
      >
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-900">Descripcion</span>
          <input
            className="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg w-full px-3 py-2"
            type="text"
            name="name"
            placeholder="Matematicas"
            required
            onChange={ActualizarC}
            value={form.des_curso}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-900">Creditos</span>
          <input
            className="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg w-full px-3 py-2"
            type="text"
            name="city"
            placeholder="5"
            required
            onChange={ActualizarC}
            value={form.cre_curso}
          />
        </label>

        <div className="flex gap-4">
          <input
            className="bg-blue-700 text-white hover:bg-blue-800 font-medium rounded-lg text-sm w-full px-5 py-3 text-center cursor-pointer"
            type="submit"
            value="Save"
          />
          <input
            className="bg-green-700 text-white hover:bg-green-800 font-medium rounded-lg text-sm w-full px-5 py-3 text-center"
            type="reset"
            value="Clear"
          />
        </div>
      </form>

      <pre>{JSON.stringify(form)}</pre>

      <h2 className="text-center text-slate-700 font-bold my-4">Lista de Cursos</h2>

      <section className="mt-4 flex flex-col gap-2">
        <div
          className="flex justify-between items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg font-semibold"
        >
          <div className="text-left">Descripcion</div>
          <div className="text-left">Creditos</div>
          <div className="flex gap-2">Acciones</div>
        </div>
        {curso.map(cursos => {
          return (
            <div
              key={cursos.cod_curso}
              className="flex justify-between items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border"
            >
              <div className="text-left">{cursos.des_curso}</div>
              <div className="text-left">{cursos.cre_curso}</div>
              <div className="flex gap-2">
                <button onClick={() => LeerC(cursos.cod_curso)}>✏</button>
                <button onClick={() => BorrarC(cursos.cod_curso)}>❌</button>
              </div>
            </div>
          )
        })}
      </section>
    </main>
  )
}

export default PageCurso