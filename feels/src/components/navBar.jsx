import {NavLink} from 'react-router-dom';

const NavBar=()=> {
    return (
        <nav>
            <ul>
            <li className="font-bold text-lg"><NavLink to="/">Chats</NavLink></li>
            <li className="font-bold text-lg"><NavLink to="/feels">Feels</NavLink></li>
            <li className="font-bold text-lg"><NavLink to="/profile">Profile</NavLink></li>
            </ul>
        </nav>
    )
}
export default NavBar;
