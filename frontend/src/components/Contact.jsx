import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'

const Contact = () => {
    const [showPopup, setShowPopup] = useState(false)
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`${USER_API_END_POINT.replace('/user', '/feedback')}/submit`, formData)
            if (res.data.success) {
                setShowPopup(true)
                setFormData({ name: '', email: '', message: '' })
            }
        } catch (error) {
            console.log(error)
        }
    }

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    return (
        <div>
            <Navbar />
            <div className='max-w-4xl mx-auto my-10 px-4'>
                <h1 className='text-4xl font-bold text-center mb-8'>Contact Us</h1>
                <div className='grid md:grid-cols-2 gap-8'>
                    <div>
                        <h2 className='text-2xl font-semibold mb-4'>Get in Touch</h2>
                        <div className='space-y-4'>
                            <div>
                                <h3 className='font-medium'>Email</h3>
                                <p className='text-gray-600'>contact@jobkhozo.com</p>
                            </div>
                            <div>
                                <h3 className='font-medium'>Phone</h3>
                                <p className='text-gray-600'>+1 (555) 123-4567</p>
                            </div>
                            <div>
                                <h3 className='font-medium'>Address</h3>
                                <p className='text-gray-600'>123 Business Street<br />City, State 12345</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h2 className='text-2xl font-semibold mb-4'>Send Message</h2>
                        <form onSubmit={handleSubmit} className='space-y-4'>
                            <input 
                                type='text' 
                                name='name'
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder='Your Name' 
                                className='w-full p-3 border border-gray-300 rounded-lg'
                                required
                            />
                            <input 
                                type='email' 
                                name='email'
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder='Your Email' 
                                className='w-full p-3 border border-gray-300 rounded-lg'
                                required
                            />
                            <textarea 
                                name='message'
                                value={formData.message}
                                onChange={handleInputChange}
                                placeholder='Your Message' 
                                rows='5' 
                                className='w-full p-3 border border-gray-300 rounded-lg'
                                required
                            ></textarea>
                            <button 
                                type='submit' 
                                className='w-full bg-[#6A38C2] text-white p-3 rounded-lg hover:bg-[#5b30a6]'
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            
            <Dialog open={showPopup} onOpenChange={setShowPopup}>
                <DialogContent className='sm:max-w-md'>
                    <DialogHeader>
                        <DialogTitle className='text-center text-green-600'>Thank You!</DialogTitle>
                        <DialogDescription className='text-center'>
                            Your feedback has been submitted successfully. We'll get back to you soon!
                        </DialogDescription>
                    </DialogHeader>
                    <div className='flex justify-center mt-4'>
                        <button 
                            onClick={() => setShowPopup(false)}
                            className='bg-[#6A38C2] text-white px-6 py-2 rounded-lg hover:bg-[#5b30a6]'
                        >
                            Close
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
            
            <Footer />
        </div>
    )
}

export default Contact