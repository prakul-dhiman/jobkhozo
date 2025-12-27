import React from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage } from '../ui/avatar'
import { LogOut, User2, Moon, Sun, Briefcase } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'
import { useTheme } from '@/contexts/ThemeContext'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isDark, toggleTheme } = useTheme();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }
    return (
        <div className='bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-600/50 sticky top-0 z-50 transition-colors duration-300'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16 px-4'>
                <div className='flex items-center gap-2'>
                    <div className='w-8 h-8 bg-gradient-to-r from-[#F83002] to-[#ff6b35] rounded-lg flex items-center justify-center shadow-lg'>
                        <Briefcase className='w-5 h-5 text-white' />
                    </div>
                    <h1 className='text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent'>
                        Job<span className='bg-gradient-to-r from-[#F83002] to-[#ff6b35] bg-clip-text text-transparent'>Khozo</span>
                    </h1>
                </div>
                <div className='flex items-center gap-8'>
                    <ul className='hidden md:flex font-medium items-center gap-6'>
                        {
                            user && user.role === 'recruiter' ? (
                                <>
                                    <li><Link to="/admin/companies" className='text-gray-700 dark:text-gray-200 hover:text-[#F83002] dark:hover:text-[#F83002] transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700'>Companies</Link></li>
                                    <li><Link to="/admin/jobs" className='text-gray-700 dark:text-gray-200 hover:text-[#F83002] dark:hover:text-[#F83002] transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700'>Jobs</Link></li>
                                </>
                            ) : (
                                <>
                                    <li><Link to="/" className='text-gray-700 dark:text-gray-200 hover:text-[#F83002] dark:hover:text-[#F83002] transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700'>Home</Link></li>
                                    <li><Link to="/jobs" className='text-gray-700 dark:text-gray-200 hover:text-[#F83002] dark:hover:text-[#F83002] transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700'>Jobs</Link></li>
                                    <li><Link to="/browse" className='text-gray-700 dark:text-gray-200 hover:text-[#F83002] dark:hover:text-[#F83002] transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700'>Browse</Link></li>
                                    <li><Link to="/contact" className='text-gray-700 dark:text-gray-200 hover:text-[#F83002] dark:hover:text-[#F83002] transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700'>Contact</Link></li>
                                </>
                            )
                        }
                    </ul>
                    
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={toggleTheme}
                        className='border-gray-300 dark:border-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 bg-white dark:bg-gray-800'
                    >
                        {isDark ? <Sun className="h-4 w-4 text-yellow-500" /> : <Moon className="h-4 w-4 text-gray-600" />}
                    </Button>
                    
                    {
                        !user ? (
                            <div className='flex items-center gap-3'>
                                <Link to="/login"><Button variant="outline" className='hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 border-gray-300 dark:border-gray-500 text-gray-700 dark:text-gray-200'>Login</Button></Link>
                                <Link to="/signup"><Button className="bg-gradient-to-r from-[#6A38C2] to-[#8b5cf6] hover:from-[#5b30a6] hover:to-[#7c3aed] transition-all duration-200 shadow-lg hover:shadow-xl text-white">Signup</Button></Link>
                            </div>
                        ) : (
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Avatar className="cursor-pointer ring-2 ring-gray-200 dark:ring-gray-600 hover:ring-[#F83002] transition-all duration-200">
                                        <AvatarImage src={user?.profile?.profilePhoto} alt="Profile" />
                                    </Avatar>
                                </PopoverTrigger>
                                <PopoverContent className="w-80 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md border-gray-200/50 dark:border-gray-600/50 shadow-xl">
                                    <div className='p-2'>
                                        <div className='flex gap-3 items-center mb-4'>
                                            <Avatar className="w-12 h-12">
                                                <AvatarImage src={user?.profile?.profilePhoto} alt="Profile" />
                                            </Avatar>
                                            <div>
                                                <h4 className='font-semibold text-gray-900 dark:text-gray-100'>{user?.fullname}</h4>
                                                <p className='text-sm text-gray-600 dark:text-gray-300'>{user?.profile?.bio || 'No bio available'}</p>
                                            </div>
                                        </div>
                                        <div className='flex flex-col gap-1'>
                                            {
                                                user && user.role === 'student' && (
                                                    <Link to="/profile" className='flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200'>
                                                        <User2 className='w-4 h-4 text-gray-600 dark:text-gray-300' />
                                                        <span className='text-gray-700 dark:text-gray-200'>View Profile</span>
                                                    </Link>
                                                )
                                            }
                                            <button onClick={logoutHandler} className='flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200 text-red-600 dark:text-red-400'>
                                                <LogOut className='w-4 h-4' />
                                                <span>Logout</span>
                                            </button>
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default Navbar