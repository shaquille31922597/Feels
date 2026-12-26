import {Routes, Route} from 'react-router-dom'
import Home from './pages/home/Home'
import ChatRoom from './pages/chatRoom/ChatRoom'
import Settings from './pages/settings/Settings'
import Profile from './pages/profile/Profile'

const RoutePaths=()=> {
    return (
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/chatRoom" element={<ChatRoom />}/>
            <Route path="/settings" element={<Settings />}/>
            <Route path="/profile" element={<Profile />}/>
        </Routes>
    )
}
export default RoutePaths;