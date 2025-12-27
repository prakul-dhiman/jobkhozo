export const sendMessage = async (req, res) => {
    try {
        const { message } = req.body;
        
        if (!message) {
            return res.status(400).json({
                message: "Message is required",
                success: false
            });
        }

        // Simple chatbot logic with predefined responses
        const reply = generateBotReply(message.toLowerCase());
        
        return res.status(200).json({
            reply,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

const generateBotReply = (message) => {
    // Job search related queries
    if (message.includes('job') || message.includes('work') || message.includes('career') || message.includes('employment')) {
        if (message.includes('search') || message.includes('find') || message.includes('looking')) {
            return "You can search for jobs by visiting our Jobs page. Use filters to find positions that match your skills and preferences!";
        }
        if (message.includes('apply') || message.includes('application')) {
            return "To apply for a job: 1) Browse job listings 2) Click on a job that interests you 3) Click 'Apply Now' 4) Make sure your profile is complete with resume and skills!";
        }
        if (message.includes('remote') || message.includes('work from home')) {
            return "We have many remote job opportunities! Use the location filter and select 'Remote' to see all remote positions available.";
        }
        if (message.includes('how') && (message.includes('apply') || message.includes('get'))) {
            return "Here's how to apply for jobs on JobKhozo: 1) Create/complete your profile 2) Upload your resume 3) Browse job listings 4) Click 'Apply Now' on jobs you like 5) Track applications in your dashboard!";
        }
        return "JobKhozo helps you find your dream job! Browse our job listings, create your profile, and start applying today.";
    }
    
    // Profile related queries
    if (message.includes('profile') || message.includes('resume') || message.includes('cv')) {
        if (message.includes('create') || message.includes('make') || message.includes('build')) {
            return "To create your profile: 1) Sign up/Login 2) Go to Profile section 3) Add your personal info, skills, and experience 4) Upload your resume 5) Save changes. A complete profile increases your job match chances!";
        }
        return "Keep your profile updated! Add your skills, experience, education, and upload your resume to increase your chances of getting hired by top companies.";
    }
    
    // Company related queries
    if (message.includes('company') || message.includes('employer') || message.includes('recruiter')) {
        if (message.includes('post') || message.includes('create') || message.includes('add')) {
            return "Companies can post jobs by: 1) Registering as an employer 2) Accessing the admin dashboard 3) Creating detailed job listings 4) Managing applications through our platform.";
        }
        return "We work with top companies across various industries. Check out our company profiles to learn more about potential employers and their job openings!";
    }
    
    // Application related queries
    if (message.includes('application') || message.includes('status') || message.includes('track')) {
        return "You can track your job applications in your profile under 'Applied Jobs' section. You'll see application status, company responses, and interview updates!";
    }
    
    // Salary related queries
    if (message.includes('salary') || message.includes('pay') || message.includes('wage') || message.includes('money')) {
        return "Salary information is usually mentioned in job descriptions. You can filter jobs by salary range and negotiate during the interview process!";
    }
    
    // Skills and experience
    if (message.includes('skill') || message.includes('experience') || message.includes('qualification')) {
        return "Add relevant skills to your profile! Include technical skills, soft skills, certifications, and years of experience. This helps match you with suitable job opportunities.";
    }
    
    // Interview related
    if (message.includes('interview') || message.includes('preparation')) {
        return "Interview tips: 1) Research the company 2) Practice common questions 3) Prepare examples of your work 4) Dress professionally 5) Ask thoughtful questions. Good luck!";
    }
    
    // Help and support
    if (message.includes('help') || message.includes('support') || message.includes('contact') || message.includes('problem')) {
        return "I'm here to help! For detailed support, visit our Contact page or reach out to our team. You can also ask me about job searching, profiles, applications, or platform features.";
    }
    
    // Greetings
    if (message.includes('hello') || message.includes('hi') || message.includes('hey') || message.includes('good morning') || message.includes('good afternoon')) {
        return "Hello! Welcome to JobKhozo. I'm here to help you with job searching, applications, profile creation, and any questions about our platform. What can I assist you with today?";
    }
    
    // Thank you
    if (message.includes('thank') || message.includes('thanks')) {
        return "You're welcome! Feel free to ask me anything else about JobKhozo, job searching, or career advice. I'm here to help you succeed!";
    }
    
    // Registration/Login
    if (message.includes('register') || message.includes('sign up') || message.includes('login') || message.includes('account')) {
        return "To get started: 1) Click 'Sign Up' to create an account 2) Choose Job Seeker or Employer 3) Fill in your details 4) Verify your email 5) Complete your profile. Already have an account? Just click 'Login'!";
    }
    
    // How questions
    if (message.startsWith('how')) {
        return "I can help you with: \n• How to search and apply for jobs \n• How to create a strong profile \n• How to track applications \n• How companies post jobs \n• How to prepare for interviews \nWhat specifically would you like to know?";
    }
    
    // What questions
    if (message.startsWith('what')) {
        return "JobKhozo is a comprehensive job portal where: \n• Job seekers find opportunities \n• Companies post job listings \n• Users can apply and track applications \n• Employers manage recruitment \nWhat specific feature interests you?";
    }
    
    // Default response
    return "I'm here to help you with JobKhozo! You can ask me about: \n• Job searching and applications \n• Creating and updating profiles \n• Company information \n• Interview preparation \n• Platform features \nWhat would you like to know?";
};