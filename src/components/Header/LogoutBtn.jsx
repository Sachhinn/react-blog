import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth.js'
import { logout } from '../../store/authSlice.js'
import { useNavigate } from 'react-router-dom';

export default function LogoutBtn() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleLogout = () => {
        authService.logout().then(()=>{
            dispatch(logout())
            navigate('/login')
        })
        }

    return (
        <button
        className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
        onClick={handleLogout}
        >Logout</button>
    )
}