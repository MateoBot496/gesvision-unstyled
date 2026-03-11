
import { Button } from "primereact/button"
import dashUrl from "../assets/dash.svg"
import CartaValoracion from "./cartaValoracion"

export default function MainHero(){
    const tick = (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-500 shrink-0">
      <path
        d="M20 6L9 17l-5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
    return(
        <div className='w-full pt-20 bg-gv min-h-screen px-10 6xl:px-0'>
            <div className='main-hero flex flex-col md:flex-row gap-5 justify-center items-center w-full max-w-7xl mx-auto'>
                  <div className='hero-text flex flex-col gap-10 justify-center sm:text-left text-center'>
                    <p className='text-5xl font-bold'>El <span className='gradient-text'>software para ópticas</span> más avanzado</p>
                    <p>Gesvision te da todo lo que tu óptica necesita, en un solo lugar.</p>
                    <b className='flex items-center gap-2'>
                      {tick}
                      Gestiona tus ventas y gastos de manera eficáz
                    </b>

                    <b className='flex items-center gap-2'>
                      {tick}
                      Lleva un seguimiento completo de tus clientes y sus exámenes de optometría y contactología pruébalo gratis
                    </b>
                    <Button className="gradient-button  w-1/2 mx-auto sm:mx-0">Pruébalo gratis</Button>
                  </div>
                  <div>
                    <img src={dashUrl} alt="" />
                  </div>
            </div>
            {/* VALORACIONES */}
            <div className="w-full mx-auto max-w-7xl flex flex-col justify-center items-center !gap-6 p-4 mt-20">
                <p className="max-w-7xl text-5xl font-bold whitespace-normal text-center">Conoce la <span className="gradient-text ">opinión</span> de nuestros clientes</p>
                <div id="valoraciones" className="flex justify-between flex-col md:flex-row gap-5 ">
                    <CartaValoracion />
                    <CartaValoracion />
                    <CartaValoracion />
                </div>
                <p className="font-bold text-blue-500"><a href='/' >Ver todas las valoraciones</a></p>
            </div>
      </div>
    )
}