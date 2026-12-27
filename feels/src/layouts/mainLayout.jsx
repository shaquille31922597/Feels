import {Outlet} from 'react-router-dom'
import NavBar from '../components/navBar'
import Header from '../components/header'


const MainLayout=()=> {
    return (
        <main>
            <Header/>
            <NavBar/>
            <Outlet />
        </main>
    )
}
export default MainLayout;