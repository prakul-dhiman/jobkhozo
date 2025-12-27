import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { MoreHorizontal, Download, Mail, Phone, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import { setAllApplicants } from '@/redux/applicationSlice';
import axios from 'axios';

const shortlistingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
    const { applicants } = useSelector(store => store.application);
    const dispatch = useDispatch();

    const statusHandler = async (status, id) => {
        try {
            const res = await axios.post(`${APPLICATION_API_END_POINT}/status/${id}/update`, { status }, { withCredentials: true });
            if (res.data.success) {
                toast.success(res.data.message);
                const updatedApplicants = {
                    ...applicants,
                    applications: applicants.applications.map(app => 
                        app._id === id ? { ...app, status: status.toLowerCase() } : app
                    )
                };
                dispatch(setAllApplicants(updatedApplicants));
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update status');
        }
    }

    const getStatusIcon = (status) => {
        switch(status) {
            case 'accepted': return <CheckCircle className="w-4 h-4" />;
            case 'rejected': return <XCircle className="w-4 h-4" />;
            default: return <Clock className="w-4 h-4" />;
        }
    }

    return (
        <div className='bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-600 overflow-hidden'>
            <Table>
                <TableCaption className='text-gray-500 dark:text-gray-400 py-4'>Recent job applications</TableCaption>
                <TableHeader>
                    <TableRow className='bg-gray-50 dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-200 dark:border-gray-600'>
                        <TableHead className='font-semibold text-gray-900 dark:text-gray-100'>Candidate</TableHead>
                        <TableHead className='font-semibold text-gray-900 dark:text-gray-100'>Contact</TableHead>
                        <TableHead className='font-semibold text-gray-900 dark:text-gray-100'>Resume</TableHead>
                        <TableHead className='font-semibold text-gray-900 dark:text-gray-100'>Applied Date</TableHead>
                        <TableHead className='font-semibold text-gray-900 dark:text-gray-100'>Status</TableHead>
                        <TableHead className="text-right font-semibold text-gray-900 dark:text-gray-100">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        applicants && applicants?.applications?.map((item) => (
                            <TableRow key={item._id} className='hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 border-b border-gray-100 dark:border-gray-600'>
                                <TableCell className='py-4'>
                                    <div className='flex items-center gap-3'>
                                        <div className='w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm'>
                                            {item?.applicant?.fullname?.charAt(0)?.toUpperCase()}
                                        </div>
                                        <div>
                                            <p className='font-medium text-gray-900 dark:text-gray-100'>{item?.applicant?.fullname}</p>
                                            <p className='text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1'>
                                                <Mail className='w-3 h-3' />
                                                {item?.applicant?.email}
                                            </p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className='py-4'>
                                    <div className='flex items-center gap-1 text-gray-600 dark:text-gray-300'>
                                        <Phone className='w-4 h-4' />
                                        <span>{item?.applicant?.phoneNumber}</span>
                                    </div>
                                </TableCell>
                                <TableCell className='py-4'>
                                    {
                                        item.applicant?.profile?.resume ? (
                                            <a 
                                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors duration-200 text-sm font-medium border border-blue-200 dark:border-blue-700" 
                                                href={item?.applicant?.profile?.resume} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                            >
                                                <Download className='w-4 h-4' />
                                                {item?.applicant?.profile?.resumeOriginalName || 'Resume'}
                                            </a>
                                        ) : (
                                            <span className='text-gray-400 dark:text-gray-500 text-sm'>No resume</span>
                                        )
                                    }
                                </TableCell>
                                <TableCell className='py-4'>
                                    <div className='flex items-center gap-1 text-gray-600 dark:text-gray-300'>
                                        <Calendar className='w-4 h-4' />
                                        <span>{new Date(item?.applicant.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </TableCell>
                                <TableCell className='py-4'>
                                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${
                                        item.status === 'accepted' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700' :
                                        item.status === 'rejected' ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700' :
                                        'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700'
                                    }`}>
                                        {getStatusIcon(item.status)}
                                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                                    </div>
                                </TableCell>
                                <TableCell className="text-right py-4">
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <button className='p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200 border border-gray-200 dark:border-gray-600'>
                                                <MoreHorizontal className='w-4 h-4 text-gray-600 dark:text-gray-300' />
                                            </button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-40 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 shadow-xl">
                                            <div className='py-1'>
                                                {
                                                    shortlistingStatus.map((status, index) => {
                                                        const isAccept = status === 'Accepted';
                                                        return (
                                                            <button 
                                                                onClick={() => statusHandler(status, item?._id)} 
                                                                key={index} 
                                                                className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors duration-200 ${
                                                                    isAccept 
                                                                        ? 'hover:bg-green-50 dark:hover:bg-green-900/30 text-green-700 dark:text-green-300' 
                                                                        : 'hover:bg-red-50 dark:hover:bg-red-900/30 text-red-700 dark:text-red-300'
                                                                }`}
                                                            >
                                                                {isAccept ? <CheckCircle className='w-4 h-4' /> : <XCircle className='w-4 h-4' />}
                                                                {status}
                                                            </button>
                                                        )
                                                    })
                                                }
                                            </div>
                                        </PopoverContent>
                                    </Popover>
                                </TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default ApplicantsTable