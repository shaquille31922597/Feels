import {Routes, Route} from 'react-router-dom'
import MainLayout from '../layouts/mainLayout'
import Chats from '../pages/chats/chats'
import Feels from '../pages/feels/feels'
import Profile from '../pages/profile/profile'

const RoutePaths=()=> {
    return (
       <Routes>
        <Route element={<MainLayout />}>
            <Route path="/" element={<Chats />} />
            <Route path="/feels" element={<Feels />} />
            <Route path="/profile" element={<Profile />} />
         </Route>
        </Routes>
    )
}

export default RoutePaths;