import { Outlet } from 'react-router-dom'
import Header from "../Ui/Header"
import Footer from '../Ui/Footer'
function MainLayout() {
  return (
    <div className='App flex flex-col h-screen'>
        <Header />
        <main className="main flex-1">
            <Outlet />
        </main>
      <Footer />
    </div>
  )
}

export default MainLayout
