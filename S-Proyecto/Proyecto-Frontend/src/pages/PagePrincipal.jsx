import { useNavigate } from "react-router"

const PagePrincipal = () => {
    const navegarC = useNavigate()
    const navegarA = useNavigate()
  
  const EntrarCurso = () => {
    navegarC('/curso')
  }
  
  const EntrarAlumno = () => {
    navegarA('/alumno')
  }

  return (
    <>
    <h1 class="flex gap-2 items-center justify-center text-3xl font-bold underline">Sistema de Planillas de Cursos y Alumnos</h1>
    
    <section className="flex gap-2 items-center justify-center">
        
        <p>
            <br />
            Este sistema de planillas electronico de cursos y alumnos. Esta diseñado para:
            
            <br />
            <ul class="list-disc list-outside marker:text-black-500 text-black-700 pl-5 space-y-2">
                <li>Podremos registrar los cursos programas o aprobados para ser dictados en el presente año</li>
                <li>Podremos ver un listado de los cursos registrados</li>
                <li>Podremos registrar a los alumnos en un curso para que estos puedan llevar el curso virtual.</li>
                <li>Podremos ver un listado de los alumnos registrados en todos los cursos</li>
            </ul>
        </p>
    </section>
    <section>
        <br />
        <div className="flex gap-2 items-center justify-center">
        <button class="bg-transparent hover:bg-black-500 text-black-700 font-semibold hover:text-white py-2 px-4 border border-black-500 hover:border-transparent rounded" onClick={EntrarCurso}>Modulo de Cursos</button>
        
        <button class="bg-transparent hover:bg-black-500 text-black-700 font-semibold hover:text-white py-2 px-4 border border-black-500 hover:border-transparent rounded" onClick={EntrarAlumno}>Modulo de Alumnos</button>
        </div>
    </section>
    </>
    
  )
}

export default PagePrincipal