import { Outlet } from "react-router"
import { Footer } from "./layout/components/footer/Footer"
import { Header } from "./layout/components/header/Header"

export const FootZoneLayout = () => {
  return (
    <div>
        <Header />
        <main className="main">
          <Outlet />
        </main>
        <Footer />
    </div>
  )
}
