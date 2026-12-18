import './data/bootstrap' // fills service / doctor / route registries before first render
import { Route, Routes } from 'react-router-dom'
import { AppointmentModalProvider } from './hooks/useAppointmentModal'
import { useRoutablePages } from './hooks/useClinicData'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import RouteCurtain from './components/RouteCurtain'
import ScrollManager from './components/ScrollManager'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppointmentModal from './components/AppointmentModal'
import NotFound from './pages/NotFound'

/** Routes are generated from RouteRegistry — add a PageDefinition, get a route. */
export default function App() {
  const pages = useRoutablePages()

  return (
    <AppointmentModalProvider>
      <Preloader />
      <RouteCurtain />
      <CustomCursor />
      <ScrollManager />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          {pages.map(({ id, path, component: Page }) => (
            <Route key={id} path={path} element={<Page />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <AppointmentModal />
    </AppointmentModalProvider>
  )
}
