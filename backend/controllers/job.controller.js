import { Job } from "../models/job.model.js";

// admin post krega job
export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body;
        const userId = req.id;

        if (!title || !description || !requirements || !salary || !location || !jobType || !experience || !position || !companyId) {
            return res.status(400).json({
                message: "Something is missing.",
                success: false
            })
        };
        const job = await Job.create({
            title,
            description,
            requirements: requirements.split(","),
            salary: Number(salary),
            location,
            jobType,
            experienceLevel: experience,
            position,
            company: companyId,
            created_by: userId
        });
        return res.status(201).json({
            message: "New job created successfully.",
            job,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}
// student k liye
export const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        console.log("Search keyword:", keyword);
        let query = {};
        
        // Handle salary range filtering
        if (keyword === "0-40k") {
            query.salary = { $lte: 40000 };
            console.log("Salary filter: 0-40k", query);
        } else if (keyword === "42-1lakh") {
            query.salary = { $gte: 42000, $lte: 100000 };
            console.log("Salary filter: 42-1lakh", query);
        } else if (keyword === "1lakh to 5lakh") {
            query.salary = { $gte: 100000, $lte: 500000 };
            console.log("Salary filter: 1lakh to 5lakh", query);
        } else if (keyword) {
            // Search by title, description, location, or jobType
            query = {
                $or: [
                    { title: { $regex: keyword, $options: "i" } },
                    { description: { $regex: keyword, $options: "i" } },
                    { location: { $regex: keyword, $options: "i" } },
                    { jobType: { $regex: keyword, $options: "i" } }
                ]
            };
            console.log("Text search query:", query);
        }
        
        const jobs = await Job.find(query).populate({
            path: "company",
            select: "name logo"
        }).sort({ createdAt: -1 });
        
        console.log("Found jobs:", jobs.length);
        console.log("Jobs data:", jobs);
        
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log("Error in getAllJobs:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}
// student
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId).populate({
            path:"applications"
        });
        if (!job) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({ job, success: true });
    } catch (error) {
        console.log(error);
    }
}
// admin kitne job create kra hai abhi tk
export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId }).populate({
            path:'company',
            createdAt:-1
        });
        if (!jobs) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
