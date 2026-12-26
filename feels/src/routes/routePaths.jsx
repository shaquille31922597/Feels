import { Routes, Route } from 'react-router-dom'
import Home from './pages/home/Home'
import MainLayout from './layouts/mainLayout'
import ChatRoom from './pages/chatRoom/ChatRoom'
import Settings from './pages/settings/Settings'
import Profile from './pages/profile/Profile'

const RoutePaths=()=> {
    return (
        <Routes>
            <Route element={<MainLayout />}>
            <Route path="/" element={<Home />}/>
            <Route path="/chatRoom" element={<ChatRoom />}/>
            <Route path="/settings" element={<Settings />}/>
            <Route path="/profile" element={<Profile />}/>
            </Route>
        </Routes>
    )
}
export default RoutePaths;