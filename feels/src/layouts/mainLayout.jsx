import {Outlet} from 'react-router-dom'
import NavBar from './components/navBar'

const MainLayout=()=> {
    return (
        <main>
            <NavBar />
            <section>
                <Outlet />
            </section>
            <section></section>
        </main>
    )
}
export default MainLayout;