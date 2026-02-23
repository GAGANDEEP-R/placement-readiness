const SKILL_CATEGORIES = {
    "Core CS": ["DSA", "OOP", "DBMS", "OS", "Networks"],
    "Languages": ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "C#", "Go"],
    "Web": ["React", "Next.js", "Node.js", "Express", "REST", "GraphQL"],
    "Data": ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis"],
    "Cloud/DevOps": ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux"],
    "Testing": ["Selenium", "Cypress", "Playwright", "JUnit", "PyTest"]
};

// Map labels to schema keys
const SCHEMA_MAP = {
    "Core CS": "coreCS",
    "Languages": "languages",
    "Web": "web",
    "Data": "data",
    "Cloud/DevOps": "cloud",
    "Testing": "testing"
};

// Map skills to specific questions
const QUESTION_BANK = {
    "DSA": "How would you optimize search in sorted data?",
    "OOP": "Explain the four pillars of Object-Oriented Programming with real-world examples.",
    "DBMS": "What is normalization and why is it important?",
    "OS": "Explain the difference between a process and a thread.",
    "Networks": "Explain what happens when you type a URL into the browser.",
    "Java": "How does Garbage Collection work in Java?",
    "Python": "What are decorators and how are they used in Python?",
    "JavaScript": "Explain closures and how they work in JavaScript.",
    "TypeScript": "What are generics and why use them in TypeScript?",
    "C": "Explain pointers and dynamic memory allocation in C.",
    "C++": "What are virtual functions and how does dynamic dispatch work?",
    "C#": "Explain LINQ and its advantages.",
    "Go": "How do goroutines differ from OS threads?",
    "React": "Explain state management options in React and when to use them.",
    "Next.js": "What is the difference between SSR, SSG, and CSR?",
    "Node.js": "Explain the Event Loop in Node.js.",
    "Express": "How does middleware work in Express?",
    "REST": "What are the key constraints of a RESTful architecture?",
    "GraphQL": "How does GraphQL solve the over-fetching problem?",
    "SQL": "Explain indexing and when it helps or hurts performance.",
    "MongoDB": "How does MongoDB store documents and handle relations?",
    "PostgreSQL": "What are the advantages of PostgreSQL over MySQL?",
    "MySQL": "Explain ACID properties in the context of MySQL transactions.",
    "Redis": "What are some common use cases for Redis besides caching?",
    "AWS": "Explain the difference between EC2 and Lambda.",
    "Azure": "How do Resource Groups work in Azure?",
    "GCP": "Explain the concept of VPC in Google Cloud.",
    "Docker": "How does a Docker container differ from a Virtual Machine?",
    "Kubernetes": "What is a Pod in Kubernetes?",
    "CI/CD": "Explain the typical stages of a CI/CD pipeline.",
    "Linux": "How would you find and kill a runaway process in Linux?",
    "Selenium": "What are the challenges of locating elements in dynamic web apps?",
    "Cypress": "How does Cypress handle asynchronous commands?",
    "Playwright": "What is the advantage of Playwright over Selenium?",
    "JUnit": "Explain the setup and teardown annotations in JUnit.",
    "PyTest": "How do fixtures work in PyTest?"
};

const GENERAL_QUESTIONS = [
    "Describe a challenging technical problem you solved recently.",
    "How do you handle disagreements with team members over technical decisions?",
    "Walk me through your debugging process when dealing with a critical bug in production.",
    "How do you stay updated with the latest technologies?",
    "What is your approach to testing your own code?",
    "Tell me about a time you had to learn a new technology quickly.",
    "How do you balance code quality with tight deadlines?",
    "Explain a complex concept to someone with no technical background.",
    "What is the most interesting project you've worked on and why?",
    "How do you prioritize tasks when you have multiple competing deadlines?"
];

export function analyzeJobDescription(company, role, jdText) {
    const extractedSkills = {
        coreCS: [],
        languages: [],
        web: [],
        data: [],
        cloud: [],
        testing: [],
        other: []
    };

    const lowerJd = jdText.toLowerCase();
    let categoriesDetectedCount = 0;

    // 1) Extract skills
    Object.entries(SKILL_CATEGORIES).forEach(([category, skills]) => {
        const foundSkills = skills.filter(skill => {
            const escapedSkill = skill.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
            const regex = new RegExp(`\\b${escapedSkill}\\b`, 'i');

            if (skill === "C++") return lowerJd.includes("c++");
            if (skill === "C#") return lowerJd.includes("c#");
            if (skill === "Next.js") return lowerJd.includes("next.js") || lowerJd.includes("nextjs");
            if (skill === "Node.js") return lowerJd.includes("node.js") || lowerJd.includes("nodejs");

            return regex.test(lowerJd) || lowerJd.includes(skill.toLowerCase());
        });

        if (foundSkills.length > 0) {
            extractedSkills[SCHEMA_MAP[category]] = foundSkills;
            categoriesDetectedCount++;
        }
    });

    // Default behavior if no skills detected
    if (categoriesDetectedCount === 0) {
        extractedSkills.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    // Flatten all detected skills for logic checks
    const allDetectedSkills = Object.values(extractedSkills).flat();

    // 2) Calculate baseScore
    let baseScore = 35;
    baseScore += Math.min(categoriesDetectedCount * 5, 30);
    if (company && company.trim().length > 0) baseScore += 10;
    if (role && role.trim().length > 0) baseScore += 10;
    if (jdText && jdText.length > 800) baseScore += 10;
    if (baseScore > 100) baseScore = 100;

    // 3) Generate Checklist
    const checklist = [
        {
            roundTitle: "Round 1: Aptitude / Basics",
            items: [
                "Review basic quantitative aptitude topics",
                "Practice logical reasoning puzzles",
                "Brush up on verbal ability",
                "Read up on the company's recent news and achievements",
                "Prepare a solid 'Tell me about yourself' introduction"
            ]
        },
        {
            roundTitle: "Round 2: DSA + Core CS",
            items: [
                "Practice arrays, strings, and linked list problems",
                "Review time and space complexity analysis",
                categoriesDetectedCount > 0 ? "Brush up on Core CS fundamentals (OS, DBMS, Networks)" : "Review fundamental programming concepts",
                allDetectedSkills.includes("SQL") ? "Practice writing complex SQL queries" : "Understand basic database structures",
                "Solve at least 5 medium-level algorithmic problems"
            ]
        },
        {
            roundTitle: "Round 3: Tech interview (projects + stack)",
            items: [
                "Prepare detailed explanations for 2 key resume projects",
                `Review deep concepts in: ${allDetectedSkills.slice(0, 3).join(", ") || "your primary language"}`,
                "Be ready to explain specific architectural decisions in your projects",
                "Prepare for live coding or pair programming scenario",
                "Think of edge cases for systems you built"
            ]
        },
        {
            roundTitle: "Round 4: Managerial / HR",
            items: [
                "Prepare STAR method answers for behavioral questions",
                "Why do you want to join this specific company?",
                "Where do you see yourself in 3-5 years?",
                "Prepare 3 good questions to ask the interviewer",
                "Review salary expectations and negotiation strategy"
            ]
        }
    ];

    // 4) Generate 7-day plan
    let webTask = "Focus heavily on frontend/backend web fundamentals.";
    let dataTask = "Write down complex database schemas used in your projects.";

    const plan7Days = [
        {
            day: "Day 1-2",
            focus: "Basics + core CS",
            tasks: ["Revise OOPs, OS concepts", "Review basic language syntax", extractedSkills.web.length > 0 ? webTask : "Review CS fundamentals"]
        },
        {
            day: "Day 3-4",
            focus: "DSA + coding practice",
            tasks: ["Solve 10-15 algorithmic problems", "Focus on standard patterns", "Simulate timed environment"]
        },
        {
            day: "Day 5",
            focus: "Project + resume alignment",
            tasks: ["Revisit your top 2 projects", "Align your explanations with the job description", extractedSkills.data.length > 0 ? dataTask : "Practice system architecture diagrams"]
        },
        {
            day: "Day 6",
            focus: "Mock interview questions",
            tasks: ["Do a timed mock interview using custom questions", "Record yourself answering aloud", "Check for clarity and confidence"]
        },
        {
            day: "Day 7",
            focus: "Revision + weak areas",
            tasks: ["Review any weak spots found during mock interviews", "Rest and recover", "Prepare clothes/setup for the interview"]
        }
    ];

    // 5) Generate 10 Questions
    let questions = [];
    allDetectedSkills.forEach(skill => {
        if (QUESTION_BANK[skill]) {
            questions.push(QUESTION_BANK[skill]);
        }
    });

    questions = [...new Set(questions)];
    let generalIndex = 0;
    while (questions.length < 10 && generalIndex < GENERAL_QUESTIONS.length) {
        questions.push(GENERAL_QUESTIONS[generalIndex]);
        generalIndex++;
    }
    questions = questions.sort(() => 0.5 - Math.random()).slice(0, 10);

    // 6) Company Intel Inference
    const KNOWN_ENTERPRISES = ["amazon", "google", "microsoft", "meta", "facebook", "apple", "netflix", "tcs", "infosys", "wipro", "cognizant", "ibm", "accenture", "capgemini", "hcl", "oracle", "sap", "cisco", "intel"];
    let companySize = "Startup (<200)";
    let hiringFocus = "Practical problem solving, fast learning, and deep stack knowledge over theoretical concepts.";

    if (company && company.trim().length > 0) {
        const compLower = company.toLowerCase();
        const isEnterprise = KNOWN_ENTERPRISES.some(ent => compLower.includes(ent));
        if (isEnterprise) {
            companySize = "Enterprise (2000+)";
            hiringFocus = "Strong Data Structures & Algorithms, Core CS fundamentals, System Design, and behavioral fitness.";
        } else if (compLower.includes("inc") || compLower.includes("corp") || compLower.includes("ltd") || compLower.includes("technologies") || compLower.includes("solutions")) {
            companySize = "Mid-size (200-2000)";
            hiringFocus = "Balanced mix of problem-solving skills, specific tech-stack proficiency, and past project experience.";
        }
    }

    const companyIntel = {
        industry: "Technology Services",
        sizeCategory: companySize,
        hiringFocus
    };

    // 7) Dynamic Round Mapping
    let roundMapping = [];
    const hasDSA = extractedSkills.coreCS.includes("DSA") || false;
    const hasWeb = extractedSkills.web.length > 0;

    if (companySize === "Enterprise (2000+)") {
        if (hasDSA) {
            roundMapping = [
                { roundTitle: "Round 1: Online Assessment", focusAreas: ["DSA", "Aptitude"], whyItMatters: "Filters candidates at scale before utilizing human interviewers." },
                { roundTitle: "Round 2: Technical Interview 1", focusAreas: ["DSA", "Coding"], whyItMatters: "Evaluates core problem-solving baseline." },
                { roundTitle: "Round 3: Technical Interview 2", focusAreas: ["Core CS", "System Design"], whyItMatters: "Checks ability to build scalable software." },
                { roundTitle: "Round 4: HR / Bar Raiser", focusAreas: ["Behavioral", "Culture fit"], whyItMatters: "Ensures alignment with company leadership principles." }
            ];
        } else {
            roundMapping = [
                { roundTitle: "Round 1: Screening Test", focusAreas: ["Aptitude", "Fundamentals"], whyItMatters: "Standard initial filter for bulk applications." },
                { roundTitle: "Round 2: Technical Discussion", focusAreas: ["Projects", "Stack"], whyItMatters: "Validates practical experience claimed on the resume." },
                { roundTitle: "Round 3: Managerial Round", focusAreas: ["Scenarios", "Experience"], whyItMatters: "Assesses teamwork and problem-handling maturity." },
                { roundTitle: "Round 4: HR Interview", focusAreas: ["Logistics", "Culture"], whyItMatters: "Finalizes the hiring pipeline details." }
            ];
        }
    } else {
        if (hasWeb) {
            roundMapping = [
                { roundTitle: "Round 1: Take-home / Live Coding", focusAreas: ["Practical App", "Frameworks"], whyItMatters: "Startups need engineers who can ship code immediately." },
                { roundTitle: "Round 2: Technical Deep Dive", focusAreas: ["Architecture", "APIs"], whyItMatters: "Checks code quality and architectural understanding." },
                { roundTitle: "Round 3: Founder / Culture Fit", focusAreas: ["Mentality", "Adaptability"], whyItMatters: "Startups require highly adaptable and culturally aligned team members." }
            ];
        } else {
            roundMapping = [
                { roundTitle: "Round 1: Technical Screening", focusAreas: ["Basics", "Logics"], whyItMatters: "Efficiently verifies technical competence." },
                { roundTitle: "Round 2: Core Engineering Interview", focusAreas: ["Projects", "Language internals"], whyItMatters: "Ensures deep knowledge of the tools being heavily used." },
                { roundTitle: "Round 3: Culture & Vision Alignment", focusAreas: ["Ownership", "Pacing"], whyItMatters: "Ensures ability to thrive in a fast-paced environment." }
            ];
        }
    }

    // Initialize generic default confidence map
    const skillConfidenceMap = {};
    allDetectedSkills.forEach(skill => {
        skillConfidenceMap[skill] = "practice";
    });

    const entry = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        company: company || "",
        role: role || "",
        jdText,
        extractedSkills,
        companyIntel,
        roundMapping,
        checklist,
        plan7Days,
        questions,
        baseScore,
        skillConfidenceMap,
        finalScore: baseScore,
        updatedAt: new Date().toISOString()
    };

    return entry;
}

export function saveToHistory(entry) {
    const existingStr = localStorage.getItem("placement_history");
    let history = [];
    if (existingStr) {
        try {
            history = JSON.parse(existingStr);
            // Validate array structure slightly to guard against pure corruption
            if (!Array.isArray(history)) {
                history = [];
            }
        } catch (e) {
            console.error("Failed to parse history");
            history = []; // reset if corrupted
        }
    }

    // Check if updating an existing entry
    const existingIndex = history.findIndex(h => h.id === entry.id);
    // Guarantee schema updates
    entry.updatedAt = new Date().toISOString();

    if (existingIndex >= 0) {
        history[existingIndex] = entry;
    } else {
        history.unshift(entry); // Add to beginning
    }

    localStorage.setItem("placement_history", JSON.stringify(history));
}

export function getHistory() {
    const existingStr = localStorage.getItem("placement_history");
    if (!existingStr) return { entries: [], hasCorrupted: false };
    try {
        const parsed = JSON.parse(existingStr);
        if (!Array.isArray(parsed)) return { entries: [], hasCorrupted: true };

        // Filter corrupted entries safely and map them fully to schema
        const validHistory = [];
        let corruptionFound = false;

        for (const h of parsed) {
            // A valid entry must now strictly conform to the V2 schema:
            // - checklist MUST be an array of objects
            // - plan7Days MUST exist
            // - baseScore MUST exist
            const isStrictlyValid = h && typeof h === 'object' && h.id && h.extractedSkills
                && Array.isArray(h.checklist) && h.plan7Days && h.baseScore !== undefined;

            if (isStrictlyValid) {
                validHistory.push(h);
            } else {
                corruptionFound = true;
            }
        }

        if (corruptionFound) {
            console.warn("Corrupted or legacy history entries were skipped.");
        }

        return { entries: validHistory, hasCorrupted: corruptionFound };
    } catch (e) {
        return { entries: [], hasCorrupted: true };
    }
}

export function getHistoryById(id) {
    const { entries } = getHistory();
    return entries.find(entry => entry.id === id);
}
