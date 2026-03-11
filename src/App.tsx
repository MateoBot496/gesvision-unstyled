import './App.css'
import DefaultLayout from './layout/layout'
import logoUrl from "./assets/gv-logo.svg"
function App() {

  return (
    <DefaultLayout>
      <div className='w-full h-full pt-20'>
        <div className='main-hero flex px-20 justify-center items-center'>
          <div className='hero-text flex flex-col gap-5'>
            <p className='text-5xl font-bold'>El <span className='gradient-text'>software para ópticas</span> más avanzado</p>
            <p>Gesvision te da todo lo que tu óptica necesita, en un solo lugar.</p>
            <b>Gestiona tus ventas y gastos de manera eficáz</b>Gestiona tus ventas y gastos de manera eficáz
            <b>Lleva un seguimiento completo de tus clientes y sus exámenes de optometría y contactología
            pruébalo gratis</b>
          </div>
          <div>
            <img src={logoUrl} alt="" />
          </div>
        </div>
        
      </div>
    </DefaultLayout>
  )
}

export default App
