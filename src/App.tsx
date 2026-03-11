import './App.css'
import DefaultLayout from './layout/layout'
import MainHero from './components/MainHero'
import MiniCarta from './components/miniCarta'
import gv1 from "./assets/gv1.png"
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
function App() {
  
  const calc = (
    <svg viewBox="0 0 24 24" className="w-10 h-10 text-yellow-500 shrink-0">
      <path
        d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"
        fill="currentColor"
      />
      <rect x="8" y="5" width="8" height="3" rx="1" fill="white"/>
      <rect x="8" y="10" width="2" height="2" fill="white"/>
      <rect x="11" y="10" width="2" height="2" fill="white"/>
      <rect x="14" y="10" width="2" height="2" fill="white"/>
      <rect x="8" y="13" width="2" height="2" fill="white"/>
      <rect x="11" y="13" width="2" height="2" fill="white"/>
      <rect x="14" y="13" width="2" height="2" fill="white"/>
      <rect x="8" y="16" width="2" height="2" fill="white"/>
      <rect x="11" y="16" width="5" height="2" fill="white"/>
    </svg>
  )

  return (
    <DefaultLayout>
      <MainHero></MainHero>
        

            {/* MINI CARTAS */} 
            <div className="w-full flex flex-col !gap-10 mt-10 max-w-7xl px-10 6xl:px-0">
                
                <h1 className="text-4xl md:text-5xl font-bold text-center">
                    Sencillamente, <span className="gradient-text ">el mejor </span></h1>

                
                <div className="grid-mini w-full !gap-10">


                    <div className="flex flex-col !gap-6 rounded-xl ">
                        {calc}
                        <MiniCarta titulo="Facturacion" texto="Todo el ciclo de compra-venta completo, lleva un control de tus pedidos, albaranes, tickets y vincula estos documentos entre sí"></MiniCarta>
                    </div>
                    
                    <div className="flex flex-col !gap-6 ">
                        {calc}
                        <MiniCarta titulo="Facturacion" texto="Todo el ciclo de compra-venta completo, lleva un control de tus pedidos, albaranes, tickets y vincula estos documentos entre sí"></MiniCarta>
                    </div>
                    
                    <div className="flex flex-col !gap-6">
                        {calc}
                        <MiniCarta titulo="Facturacion" texto="Todo el ciclo de compra-venta completo, lleva un control de tus pedidos, albaranes, tickets y vincula estos documentos entre sí"></MiniCarta>
                    </div>
                    
                    <div className="flex flex-col !gap-6">
                        {calc}
                        <MiniCarta titulo="Facturacion" texto="Todo el ciclo de compra-venta completo, lleva un control de tus pedidos, albaranes, tickets y vincula estos documentos entre sí"></MiniCarta>
                    </div>  
                    
                    <div className="flex flex-col !gap-6">
                        {calc}
                        <MiniCarta titulo="Facturacion" texto="Todo el ciclo de compra-venta completo, lleva un control de tus pedidos, albaranes, tickets y vincula estos documentos entre sí"></MiniCarta>
                    </div>  
                    
                    <div className="flex flex-col !gap-6">
                        {calc}
                        <MiniCarta titulo="Facturacion" texto="Todo el ciclo de compra-venta completo, lleva un control de tus pedidos, albaranes, tickets y vincula estos documentos entre sí"></MiniCarta>
                    </div>  
                    
                    <div className="flex flex-col !gap-6">
                        {calc}
                        <MiniCarta titulo="Facturacion" texto="Todo el ciclo de compra-venta completo, lleva un control de tus pedidos, albaranes, tickets y vincula estos documentos entre sí"></MiniCarta>
                    </div>  
                    
                    <div className="flex flex-col !gap-6">
                        {calc}
                        <MiniCarta titulo="Facturacion" texto="Todo el ciclo de compra-venta completo, lleva un control de tus pedidos, albaranes, tickets y vincula estos documentos entre sí"></MiniCarta>
                    </div>  
                </div>



            </div>



            {/* Otros */}
            <div className=" bg-redondo !py-50 flex flex-col justify-center items-center !gap-10">

                <div id="ciclo_facturacion_texto" className="max-w-xl flex flex-col !gap-5 justify-center items-center p-5">
                    
                    <h1 className="text-center bg-blue-100 text-blue-900 text-xl md:w-md w-2xs rounded-2xl p-1">Todo lo que necesitas</h1>
                    <h2 className="text-center  text-5xl font-bold"><span className="gradient-text ">Ciclo de facturación </span> completo</h2>
                    <p className="text-center">Gesvision es el mejor software para ópticas, especialmente diseñado para <b>gestionar tu negocio</b>. Hemos pensado en <b>todo lo que tu óptica necesita</b>  para que no tengas que preocuparte por nada.</p>

                </div>


                <div id="ciclo_facturacion_hero" className="flex md:flex-row flex-col  px-10 !gap-10  justify-center items-center max-w-7xl">
                    <img src={gv1} alt="" className="w-1/2 h-1/2" />
                    <div className="flex flex-col !gap-10 flex-grow">

                        <MiniCarta titulo="Control total del proceso de la venta" texto="Así comiences la venta desde un presupuesto o desde unticket podrás generar automáticamente cualquier documento asociado al proceso de venta."></MiniCarta>

                        <MiniCarta titulo="Control total del proceso de la venta" texto="Así comiences la venta desde un presupuesto o desde unticket podrás generar automáticamente cualquier documento asociado al proceso de venta."></MiniCarta>

                        <MiniCarta titulo="Control total del proceso de la venta" texto="Así comiences la venta desde un presupuesto o desde unticket podrás generar automáticamente cualquier documento asociado al proceso de venta."></MiniCarta>

                    </div>

                </div>

                
                <Button className="gradient-button"> Saber mas</Button>


                <div className="w-full md:max-w-7xl mb-2 flex flex-col !gap-5 px-10" >
                    <span className="w-full flex justify-center items-center ">
                        <i className="pi pi-search" />
                        <InputText
                            placeholder="Buscar..."
                            className="w-full"
                        />
                    </span>


                
                </div>
                </div>

    </DefaultLayout>
  )
}

export default App
