import { Link, Outlet } from "react-router"

const LayoutPrincipal = () => {
  return (
    <>
      <header className="bg-yellow-300 p-4 ">
        <div className="container mx-auto flex justify-between">
          <h1 className="font-bold">SISTEMA DE PLANILLAS</h1>

          <nav className="flex gap-4 font-medium">
            <Link to='/'>Pagina Principal</Link>
            <Link to='/curso'>Cursos</Link>
            <Link to='/alumno'>Alumnos</Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto m-6">
        <Outlet />
      </main>
    </>
  )
}

export default LayoutPrincipal