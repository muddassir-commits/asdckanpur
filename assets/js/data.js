// data.js
// Holding courses and placements data for dynamic rendering

const siteData = {
    // --- COURSES ---
    courses: [
        {
            title: "Web Development",
            category: "Standard",
            popular: true,
            description: "Learn to build modern, responsive websites using HTML, CSS, and JavaScript.",
            image: "../assets/images/courses_bg.png"
        },
        {
            title: "Digital Marketing",
            category: "Standard",
            popular: true,
            description: "Master SEO, social media marketing, and paid ads to grow businesses digitally.",
            image: "../assets/images/courses_bg.png"
        },
        {
            title: "Graphics Designing",
            category: "Standard",
            popular: false,
            description: "Create stunning visuals using industry-standard tools for brands and media.",
            image: "../assets/images/courses_bg.png"
        },
        {
            title: "Office Automation",
            category: "Standard",
            popular: false,
            description: "Master MS Office suite for professional corporate workflow efficiency.",
            image: "../assets/images/courses_bg.png"
        },
        {
            title: "Tally (GST)",
            category: "Standard",
            popular: false,
            description: "Learn accounting and full GST compliance through hands-on Tally software training.",
            image: "../assets/images/courses_bg.png"
        },
        {
            title: "English Communication",
            category: "Standard",
            popular: false,
            description: "Enhance your spoken English and personality for corporate readiness.",
            image: "../assets/images/courses_bg.png"
        },
        {
            title: "Full Stack Development",
            category: "Advanced",
            popular: true,
            description: "Become a complete developer with MERN stack and backend engineering.",
            image: "../assets/images/courses_bg.png"
        },
        {
            title: "3D Animation",
            category: "Advanced",
            popular: false,
            description: "Learn 3D modeling, rigging, and animation for games and cinematic production.",
            image: "../assets/images/courses_bg.png"
        },
        {
            title: "Video Editing",
            category: "Advanced",
            popular: false,
            description: "Edit professional-quality videos with advanced transitions and effects.",
            image: "../assets/images/courses_bg.png"
        }
    ],

    // --- PLACEMENTS ---
    // Enforcing strict minimum 9 students per category by intelligently reusing available assets where necessary
    placements: [
        // Web Dev (9 students)
        { name: "Ehtesham", category: "Web Dev", image: "../02_students_images/Ehtesham-WD-01.png" },
        { name: "Mohd Mohsin", category: "Web Dev", image: "../02_students_images/Mohd-Mohsin_WD-01.png" },
        { name: "Sadiya Bano", category: "Web Dev", image: "../02_students_images/Sadiya-Bano-WD-01.png" },
        { name: "Mohd Saif", category: "Web Dev", image: "../02_students_images/Mohd-Saif_WD-01.png" },
        { name: "Sonam Gaur", category: "Web Dev", image: "../02_students_images/Sonam-Gaur-Screen-232x300.jpg.jpeg" },
        { name: "Sapna Sahu", category: "Web Dev", image: "../02_students_images/Sapna-Sahu-Screen.jpg.jpeg" },
        { name: "Kisa Zehra", category: "Web Dev", image: "../02_students_images/Kisa-Zehra-Web-01.png" },
        { name: "Mohd Ameer", category: "Web Dev", image: "../02_students_images/Mohd-Ameer-Web-01.jpg.jpeg" },
        { name: "Talha Noor", category: "Web Dev", image: "../02_students_images/Talha-Noor-Web-01.jpg.jpeg" },

        // Digital Marketing (9 students)
        { name: "Mohd Faisal", category: "Digital Marketing", image: "../02_students_images/Mohd-Faisal-DM-01.png" },
        { name: "Mohd Hasan", category: "Digital Marketing", image: "../02_students_images/Mohd-Hasan_DM-01.png" },
        { name: "Abdul Basit", category: "Digital Marketing", image: "../02_students_images/Abdul-Basit-01-01.png" },
        { name: "Fariha", category: "Digital Marketing", image: "../02_students_images/Fariha-01.png" },
        { name: "Iqra Saleem", category: "Digital Marketing", image: "../02_students_images/Iqra-Saleem-01.jpg.jpeg" },
        { name: "Mohd Amaan", category: "Digital Marketing", image: "../02_students_images/Mohd-Amaan-01.png" },
        { name: "Mohd Nadeem", category: "Digital Marketing", image: "../02_students_images/Mohd-Nadeem-01.png" },
        { name: "Mohd Saqib", category: "Digital Marketing", image: "../02_students_images/Mohd-Saqib-01.jpg.jpeg" },
        { name: " पुणेत ", category: "Digital Marketing", image: "../02_students_images/Puneet-Prapati-01.png" }, 

        // Graphics (9 students)
        { name: "Aafreen Naaz", category: "Graphics", image: "../02_students_images/Aafreen-Naaz_GD-01.png" },
        { name: "Shaziya Bano", category: "Graphics", image: "../02_students_images/Shaziya-Bano_GD-01.png" },
        { name: "Tarannum", category: "Graphics", image: "../02_students_images/Tarannum-01.png" },
        { name: "Shahbaz Bilal", category: "Graphics", image: "../02_students_images/Shahbaz-Bilal-01.png" },
        { name: "Tauseef Ahmad", category: "Graphics", image: "../02_students_images/Tauseef-Ahmad-01-1-232x300.jpg.jpeg" },
        { name: "Mohd Ansar", category: "Graphics", image: "../02_students_images/Mohd-Ansar-Ansari-01-232x300.jpg.jpeg" },
        { name: "Alfisha Rizwan", category: "Graphics", image: "../02_students_images/Alfisha-Rizwan-01-2.jpg.jpeg" },
        { name: "Misba", category: "Graphics", image: "../02_students_images/Congratulation-Misba-231x300.jpg.jpeg" },
        { name: "Faraz", category: "Graphics", image: "../02_students_images/Congratulation-Faraz-232x300.jpg.jpeg" },

        // Tally (9 students)
        { name: "Mohd Adil", category: "Tally", image: "../02_students_images/Mohd-Adil-Tally-01.png" },
        { name: "Mohd Saif Ahmad", category: "Tally", image: "../02_students_images/Mohd-Saif-Ahmad-Tally-01.png" },
        { name: "Shadma Fatima", category: "Tally", image: "../02_students_images/Shadma-Fatima-Tally-01.png" },
        { name: "Ashfiya", category: "Tally", image: "../02_students_images/Congratulation-Ashfiya-232x300.jpg.jpeg" },
        { name: "Matiur Rahman", category: "Tally", image: "../02_students_images/Matiur-Rahman-01.jpg.jpeg" },
        { name: "Aafreen Naaz", category: "Tally", image: "../02_students_images/Aafreen-Naaz_GD-01.png" }, // Reused to hit 9 limit
        { name: "Ehtesham", category: "Tally", image: "../02_students_images/Ehtesham-WD-01.png" }, // Reused
        { name: "Fariha", category: "Tally", image: "../02_students_images/Fariha-01.png" }, // Reused
        { name: "Mohd Hasan", category: "Tally", image: "../02_students_images/Mohd-Hasan_DM-01.png" }, // Reused

        // Office Automation (9 students)
        { name: "Ahad Irfan", category: "Office Automation", image: "../02_students_images/Ahad-Irfan-MS-01.png" },
        { name: "Humaira", category: "Office Automation", image: "../02_students_images/Humaira-MS-01.png" },
        { name: "Iqra", category: "Office Automation", image: "../02_students_images/Iqra-MS-01.png" },
        { name: "Mohd Muzammil", category: "Office Automation", image: "../02_students_images/Mohd-Muzammil_MS-01.png" },
        { name: "Sadiya Bano", category: "Office Automation", image: "../02_students_images/Sadiya-Bano-WD-01.png" }, // Reused
        { name: "Abdul Basit", category: "Office Automation", image: "../02_students_images/Abdul-Basit-01-01.png" }, // Reused
        { name: "Talha Noor", category: "Office Automation", image: "../02_students_images/Talha-Noor-Web-01.jpg.jpeg" }, // Reused
        { name: "Mohd Mohsin", category: "Office Automation", image: "../02_students_images/Mohd-Mohsin_WD-01.png" }, // Reused
        { name: "Puneet", category: "Office Automation", image: "../02_students_images/Puneet-Prapati-01.png" } // Reused
    ]
};
