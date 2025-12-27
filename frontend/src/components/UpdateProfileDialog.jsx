import React, { useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Loader2, Upload, FileText, X } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const UpdateProfileDialog = ({ open, setOpen }) => {
    const [loading, setLoading] = useState(false);
    const { user } = useSelector(store => store.auth);

    const [input, setInput] = useState({
        fullname: user?.fullname || "",
        email: user?.email || "",
        phoneNumber: user?.phoneNumber || "",
        bio: user?.profile?.bio || "",
        skills: user?.profile?.skills?.join(', ') || "",
        file: null
    });
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const fileChangeHandler = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file type
            if (file.type !== 'application/pdf') {
                toast.error('Please upload a PDF file only');
                return;
            }
            // Validate file size (5MB limit)
            if (file.size > 5 * 1024 * 1024) {
                toast.error('File size should be less than 5MB');
                return;
            }
            setInput({ ...input, file });
            toast.success('Resume selected successfully');
        }
    }

    const removeFile = () => {
        setInput({ ...input, file: null });
        document.getElementById('file').value = '';
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("bio", input.bio);
        formData.append("skills", input.skills);
        if (input.file) {
            formData.append("file", input.file);
        }
        try {
            setLoading(true);
            const res = await axios.post(`${USER_API_END_POINT}/profile/update`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
                setOpen(false);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Update failed');
        } finally{
            setLoading(false);
        }
    }

    return (
        <div>
            <Dialog open={open}>
                <DialogContent className="sm:max-w-[500px] bg-white dark:bg-gray-800" onInteractOutside={() => setOpen(false)}>
                    <DialogHeader>
                        <DialogTitle className='text-gray-900 dark:text-gray-100'>Update Profile</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={submitHandler}>
                        <div className='grid gap-4 py-4'>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="fullname" className="text-right text-gray-700 dark:text-gray-300">Name</Label>
                                <Input
                                    id="fullname"
                                    name="fullname"
                                    type="text"
                                    value={input.fullname}
                                    onChange={changeEventHandler}
                                    className="col-span-3 dark:bg-gray-700 dark:text-gray-100"
                                />
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="email" className="text-right text-gray-700 dark:text-gray-300">Email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={input.email}
                                    onChange={changeEventHandler}
                                    className="col-span-3 dark:bg-gray-700 dark:text-gray-100"
                                />
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="phoneNumber" className="text-right text-gray-700 dark:text-gray-300">Phone</Label>
                                <Input
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    value={input.phoneNumber}
                                    onChange={changeEventHandler}
                                    className="col-span-3 dark:bg-gray-700 dark:text-gray-100"
                                />
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="bio" className="text-right text-gray-700 dark:text-gray-300">Bio</Label>
                                <Input
                                    id="bio"
                                    name="bio"
                                    value={input.bio}
                                    onChange={changeEventHandler}
                                    className="col-span-3 dark:bg-gray-700 dark:text-gray-100"
                                    placeholder="Tell us about yourself"
                                />
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="skills" className="text-right text-gray-700 dark:text-gray-300">Skills</Label>
                                <Input
                                    id="skills"
                                    name="skills"
                                    value={input.skills}
                                    onChange={changeEventHandler}
                                    className="col-span-3 dark:bg-gray-700 dark:text-gray-100"
                                    placeholder="React, Node.js, Python (comma separated)"
                                />
                            </div>
                            <div className='grid grid-cols-4 items-center gap-4'>
                                <Label htmlFor="file" className="text-right text-gray-700 dark:text-gray-300">Resume</Label>
                                <div className="col-span-3">
                                    <div className="flex items-center gap-2">
                                        <Input
                                            id="file"
                                            name="file"
                                            type="file"
                                            accept=".pdf"
                                            onChange={fileChangeHandler}
                                            className="hidden"
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => document.getElementById('file').click()}
                                            className="flex items-center gap-2 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
                                        >
                                            <Upload className="w-4 h-4" />
                                            Choose PDF
                                        </Button>
                                        {input.file && (
                                            <div className="flex items-center gap-2 px-3 py-1 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                                <FileText className="w-4 h-4 text-green-600 dark:text-green-400" />
                                                <span className="text-sm text-green-700 dark:text-green-300 truncate max-w-[150px]">
                                                    {input.file.name}
                                                </span>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={removeFile}
                                                    className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                                                >
                                                    <X className="w-3 h-3" />
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PDF only, max 5MB</p>
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button 
                                type="button" 
                                variant="outline" 
                                onClick={() => setOpen(false)}
                                className="dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
                            >
                                Cancel
                            </Button>
                            {
                                loading ? (
                                    <Button disabled className="bg-blue-600 hover:bg-blue-700">
                                        <Loader2 className='mr-2 h-4 w-4 animate-spin' /> 
                                        Updating...
                                    </Button>
                                ) : (
                                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                                        Update Profile
                                    </Button>
                                )
                            }
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default UpdateProfileDialog