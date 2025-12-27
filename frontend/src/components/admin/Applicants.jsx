import React, { useEffect } from 'react'
import Navbar from '../shared/Navbar'
import ApplicantsTable from './ApplicantsTable'
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';
import { Users, Briefcase, TrendingUp } from 'lucide-react';

const Applicants = () => {
    const params = useParams();
    const dispatch = useDispatch();
    const {applicants} = useSelector(store=>store.application);

    useEffect(() => {
        const fetchAllApplicants = async () => {
            try {
                const res = await axios.get(`${APPLICATION_API_END_POINT}/${params.id}/applicants`, { withCredentials: true });
                dispatch(setAllApplicants(res.data.job));
            } catch (error) {
                console.log(error);
            }
        }
        fetchAllApplicants();
    }, []);

    const totalApplicants = applicants?.applications?.length || 0;
    const acceptedCount = applicants?.applications?.filter(app => app.status === 'accepted').length || 0;
    const rejectedCount = applicants?.applications?.filter(app => app.status === 'rejected').length || 0;
    const pendingCount = applicants?.applications?.filter(app => app.status === 'pending').length || 0;

    return (
        <div className='min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300'>
            <Navbar />
            <div className='max-w-7xl mx-auto px-4 py-8'>
                {/* Header Section */}
                <div className='mb-8'>
                    <div className='flex items-center gap-3 mb-6'>
                        <div className='w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg'>
                            <Users className='w-7 h-7 text-white' />
                        </div>
                        <div>
                            <h1 className='text-3xl font-bold text-gray-900 dark:text-gray-100'>Job Applicants</h1>
                            <p className='text-gray-600 dark:text-gray-300'>Manage and review candidate applications</p>
                        </div>
                    </div>
                    
                    {/* Stats Cards */}
                    <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
                        <div className='bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-sm font-medium text-gray-500 dark:text-gray-400'>Total Applications</p>
                                    <p className='text-3xl font-bold text-gray-900 dark:text-gray-100 mt-1'>{totalApplicants}</p>
                                </div>
                                <div className='w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center'>
                                    <Briefcase className='w-6 h-6 text-blue-600 dark:text-blue-400' />
                                </div>
                            </div>
                        </div>
                        
                        <div className='bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-sm font-medium text-gray-500 dark:text-gray-400'>Accepted</p>
                                    <p className='text-3xl font-bold text-green-600 dark:text-green-400 mt-1'>{acceptedCount}</p>
                                </div>
                                <div className='w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center'>
                                    <TrendingUp className='w-6 h-6 text-green-600 dark:text-green-400' />
                                </div>
                            </div>
                        </div>
                        
                        <div className='bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-sm font-medium text-gray-500 dark:text-gray-400'>Rejected</p>
                                    <p className='text-3xl font-bold text-red-600 dark:text-red-400 mt-1'>{rejectedCount}</p>
                                </div>
                                <div className='w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center'>
                                    <Users className='w-6 h-6 text-red-600 dark:text-red-400' />
                                </div>
                            </div>
                        </div>
                        
                        <div className='bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-sm font-medium text-gray-500 dark:text-gray-400'>Pending Review</p>
                                    <p className='text-3xl font-bold text-yellow-600 dark:text-yellow-400 mt-1'>{pendingCount}</p>
                                </div>
                                <div className='w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center'>
                                    <Users className='w-6 h-6 text-yellow-600 dark:text-yellow-400' />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Applicants Table */}
                <ApplicantsTable />
            </div>
        </div>
    )
}

export default Applicants