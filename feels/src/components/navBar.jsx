import { NavLink } from 'react-router-dom'

const NavBar=()=> {
    return (
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to "/feels">Feels</NavLink>
            <NavLink to "/profile">Profile</NavLink>
        </nav>
    )
}
export default NavBar;