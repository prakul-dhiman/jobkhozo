import { setAllJobs } from '@/redux/jobSlice'
import { JOB_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const useGetAllJobs = () => {
    const dispatch = useDispatch();
    const {searchedQuery} = useSelector(store=>store.job);
    useEffect(()=>{
        const fetchAllJobs = async () => {
            try {
                console.log('Fetching jobs with keyword:', searchedQuery);
                const res = await axios.get(`${JOB_API_END_POINT}/get?keyword=${searchedQuery}`,{withCredentials:true});
                console.log('API Response:', res.data);
                if(res.data.success){
                    console.log('Jobs received:', res.data.jobs);
                    dispatch(setAllJobs(res.data.jobs));
                } else {
                    console.log('API call failed:', res.data);
                }
            } catch (error) {
                console.log('Error fetching jobs:', error);
            }
        }
        fetchAllJobs();
    },[searchedQuery]);
}

export default useGetAllJobs