import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen, Download, FileText, User } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import { useSelector } from 'react-redux'
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs'

const Profile = () => {
    useGetAppliedJobs();
    const [open, setOpen] = useState(false);
    const {user} = useSelector(store=>store.auth);

    return (
        <div className='min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300'>
            <Navbar />
            <div className='max-w-4xl mx-auto px-4 py-8'>
                {/* Profile Card */}
                <div className='bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl p-8 shadow-lg mb-8'>
                    <div className='flex justify-between items-start mb-6'>
                        <div className='flex items-center gap-6'>
                            <Avatar className="h-24 w-24 ring-4 ring-gray-200 dark:ring-gray-600">
                                <AvatarImage 
                                    src={user?.profile?.profilePhoto || "https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg"} 
                                    alt="profile" 
                                />
                            </Avatar>
                            <div>
                                <h1 className='text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2'>{user?.fullname}</h1>
                                <p className='text-gray-600 dark:text-gray-300 mb-2'>{user?.profile?.bio || 'No bio available'}</p>
                                <div className='flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400'>
                                    <div className='flex items-center gap-1'>
                                        <Mail className='w-4 h-4' />
                                        <span>{user?.email}</span>
                                    </div>
                                    <div className='flex items-center gap-1'>
                                        <Contact className='w-4 h-4' />
                                        <span>{user?.phoneNumber}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <Button 
                            onClick={() => setOpen(true)} 
                            variant="outline" 
                            className='flex items-center gap-2 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600'
                        >
                            <Pen className='w-4 h-4' />
                            Edit Profile
                        </Button>
                    </div>
                    
                    {/* Skills Section */}
                    <div className='mb-6'>
                        <h2 className='text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2'>
                            <User className='w-5 h-5' />
                            Skills
                        </h2>
                        <div className='flex flex-wrap gap-2'>
                            {
                                user?.profile?.skills?.length > 0 ? (
                                    user.profile.skills.map((skill, index) => (
                                        <Badge 
                                            key={index} 
                                            className='bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-200 dark:border-blue-700'
                                        >
                                            {skill}
                                        </Badge>
                                    ))
                                ) : (
                                    <span className='text-gray-500 dark:text-gray-400 italic'>No skills added yet</span>
                                )
                            }
                        </div>
                    </div>
                    
                    {/* Resume Section */}
                    <div>
                        <h2 className='text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2'>
                            <FileText className='w-5 h-5' />
                            Resume
                        </h2>
                        {
                            user?.profile?.resume ? (
                                <a 
                                    href={user.profile.resume} 
                                    target='_blank' 
                                    rel='noopener noreferrer'
                                    className='inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors duration-200 border border-green-200 dark:border-green-700'
                                >
                                    <Download className='w-4 h-4' />
                                    {user.profile.resumeOriginalName || 'Download Resume'}
                                </a>
                            ) : (
                                <div className='flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-lg border border-gray-200 dark:border-gray-600'>
                                    <FileText className='w-4 h-4' />
                                    <span>No resume uploaded</span>
                                </div>
                            )
                        }
                    </div>
                </div>
                
                {/* Applied Jobs Section */}
                <div className='bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl p-8 shadow-lg'>
                    <h2 className='text-xl font-bold text-gray-900 dark:text-gray-100 mb-6'>Applied Jobs</h2>
                    <AppliedJobTable />
                </div>
            </div>
            <UpdateProfileDialog open={open} setOpen={setOpen}/>
        </div>
    )
}

export default Profile