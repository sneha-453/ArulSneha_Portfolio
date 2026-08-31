export const portfolioData = {
  personal: {
    name: "Arul Sneha A",
    role: "Full Stack Developer | AWS & DevOps | IT Operations",
    email: "arulsneha453@gmail.com",
    phone: "+91 7339574087",
    location: "Tirunelveli, Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/arulsneha/",
    github: "https://github.com/sneha-453",
    resumes: [
      { name: "Java Developer Resume", path: "./assets/resumes/ArulSneha_Resume_Javadeveloper.pdf" },
      { name: "DevOps/AWS Resume", path: "./assets/resumes/ArulSneha_Resume_DevOps.pdf" },
      { name: "IT Service Desk Resume", path: "./assets/resumes/ArulSneha_Resume_ServiceDesk.pdf" }
    ],
    about: [
      "I'm a Computer Science Engineering graduate with a versatile technical background spanning full-stack Java development, AWS cloud infrastructure, DevOps automation, and IT service desk operations.",
      "My experience includes building JWT-authenticated React and Spring Boot platforms, automating AWS infrastructure with Ansible, and managing critical IT service incidents across cross-functional teams.",
      "This combination of development, infrastructure, and operations experience allows me to build reliable applications while understanding the underlying deployment and support requirements."
    ]
  },
  skills: {
    development: [
      { category: "Programming Languages", items: ["Java", "JavaScript", "Python (Basic)"] },
      { category: "Frontend Development", items: ["React.js", "HTML5", "CSS3", "Bootstrap", "JSX"] },
      { category: "Backend Development", items: ["Spring Boot", "Spring Data JPA", "Spring Security", "REST APIs", "Django"] },
      { category: "Databases", items: ["MySQL", "PostgreSQL", "DynamoDB"] }
    ],
    infrastructure: [
      { category: "Cloud (AWS)", items: ["EC2", "S3", "RDS", "VPC", "Lambda", "API Gateway", "ALB", "Amplify", "Lightsail"] },
      { category: "DevOps & CI/CD", items: ["Docker", "Kubernetes", "Jenkins", "Terraform", "AWS CodePipeline", "AWS CodeBuild", "AWS CodeDeploy"] },
      { category: "Automation", items: ["Ansible", "Ansible Playbooks", "Ansible Vault"] },
      { category: "Operating Systems", items: ["Linux", "Command-line fundamentals", "SSH"] }
    ],
    operations: [
      { category: "IT Service Desk", items: ["Incident Management", "Ticket Management", "Escalation Management"] },
      { category: "Monitoring & Observability", items: ["AppDynamics", "Splunk", "BigPanda", "Control-M"] },
      { category: "Support", items: ["Technical Troubleshooting", "Incident Investigation", "Bridge Call Coordination"] }
    ],
    tools: [
      { category: "Development Tools", items: ["Git", "GitHub", "Maven", "Eclipse IDE", "Postman", "Cloudinary", "Render"] },
      { category: "Core Concepts", items: ["OOP", "DBMS", "SDLC", "JWT Authentication", "REST API Design"] }
    ]
  },
  experience: [
    {
      role: "Service Desk Engineer",
      company: "Microland",
      location: "Bangalore",
      period: "Jan 2023 – Jul 2023",
      type: "Professional",
      responsibilities: [
        "Managed IT service tickets and supported incident resolution by investigating application and system-related issues.",
        "Monitored application performance and alerts using AppDynamics, Splunk, and BigPanda.",
        "Investigated alerts and operational issues, supporting troubleshooting and escalation activities.",
        "Monitored scheduled jobs and batch processes using Control-M and supported investigation of job-related issues.",
        "Coordinated bridge calls during critical incidents, supporting real-time incident communication and cross-team coordination."
      ]
    },
    {
      role: "Admin",
      company: "Madras Miles",
      location: "Chennai",
      period: "Feb 2024 – Mar 2025",
      type: "Freelance",
      responsibilities: [
        "Supported lead generation activities and client communication.",
        "Assisted with daily operations support."
      ]
    }
  ],
  internships: [
    {
      role: "DevOps Intern",
      company: "SMIK Systems (OPC) Private Limited",
      location: "Coimbatore",
      period: "Aug 2026",
      responsibilities: [
        "Completed a structured one-month DevOps training internship covering AWS, Docker, Kubernetes, Jenkins, Terraform, and CI/CD concepts through real-time, project-based tasks."
      ]
    },
    {
      role: "Full Stack Intern",
      company: "SMIK Systems (OPC) Private Limited",
      location: "Coimbatore",
      period: "Mar 2026 – Apr 2026",
      responsibilities: [
        "Completed a two-month, project-based full stack development training internship, working on real-time projects and daily assigned technical tasks."
      ]
    }
  ],
  projects: [
    {
      title: "NovaBank — Online Banking Management System",
      stack: ["Java 21", "Spring Boot 3.3", "MySQL", "React 18", "Vite", "Bootstrap 5"],
      category: "Full Stack Development",
      description: "Engineered a full-stack banking platform with stateless JWT authentication, role-based access control, and OTP-verified fund transfers.",
      features: [
        "Designed a normalized MySQL schema with a double-entry, append-only transaction ledger for auditable balance history.",
        "Implemented pessimistic locking with consistent lock ordering on account pairs to prevent deadlocks during concurrent transfers.",
        "Architected a layered Controller-Service-Repository structure with DTO mapping to avoid Hibernate lazy-loading serialization issues.",
        "Built a React SPA with Vite and Bootstrap 5 featuring role-guarded routing and a shared Axios client with JWT/401 interceptors."
      ]
    },
    {
      title: "AWS Infrastructure Automation with Ansible",
      stack: ["Ansible", "AWS EC2", "VPC", "Security Groups", "Nginx", "Ansible Vault"],
      category: "Cloud & DevOps",
      link: "https://github.com/sneha-453/Ansible",
      description: "Automated AWS EC2 provisioning and Linux server configuration using Ansible playbooks.",
      features: [
        "Wrote Ansible playbooks to provision AWS EC2 instances end-to-end: discovering the default VPC and subnet, creating a security group, and launching the instance.",
        "Automated post-provisioning configuration by installing, starting, and validating Nginx and deploying a website via dynamic inventory.",
        "Built a companion teardown playbook to stop services and remove provisioned AWS resources for cost management.",
        "Secured AWS credentials using Ansible Vault (AES256-encrypted variables)."
      ]
    },
    {
      title: "AWS CI/CD Configuration — Java Maven Application",
      stack: ["AWS CodeBuild", "AWS CodeDeploy", "Maven", "Java"],
      category: "Cloud & DevOps",
      link: "https://github.com/sneha-453/AWScodePipline",
      description: "Implemented CI/CD pipelines for Java Maven applications on AWS.",
      features: [
        "Practiced AWS CodeBuild configuration for a Java Maven project by writing a buildspec.yml covering dependency resolution and packaging.",
        "Practiced AWS CodeDeploy configuration by writing an appspec.yml defining artifact placement and lifecycle hooks."
      ]
    },
    {
      title: "Client-Based Architecture & Interior Design Platform",
      stack: ["Django", "PostgreSQL", "HTML", "CSS", "Bootstrap", "JavaScript", "Cloudinary"],
      category: "Full Stack Development",
      description: "Developed a full-stack web application for an architecture and interior design client with a dynamic content management system.",
      features: [
        "Built dynamic content management using Django and a PostgreSQL backend.",
        "Integrated Cloudinary for image upload and optimization.",
        "Deployed on Render via Git/GitHub."
      ]
    },
    {
      title: "Spring Boot Student Management System",
      stack: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "Maven", "Postman"],
      category: "Backend Development",
      description: "Developed RESTful APIs with full CRUD operations using a Spring Boot layered architecture.",
      features: [
        "Integrated MySQL via Spring Data JPA.",
        "Validated endpoints using Postman."
      ]
    },
    {
      title: "TECH — Digital Web Application",
      stack: ["React.js", "Bootstrap", "JSX", "Figma", "Canva"],
      category: "Frontend Development",
      description: "Built a responsive web application using React.js with reusable UI components.",
      features: [
        "Designed UI/UX layouts in Figma and Canva.",
        "Ensured mobile, tablet, and desktop responsiveness."
      ]
    }
  ],
  education: {
    degree: "Bachelor of Engineering – Computer Science and Engineering",
    institution: "Universal College of Engineering and Technology",
    period: "2018 – 2022",
    percentage: "75%"
  },
  certifications: [
    {
      name: "Java Full Stack Development",
      issuer: "Yuva Sakthi Academy (SMIK Systems)",
      period: "Sep 2025 – Feb 2026"
    },
    {
      name: "AWS with DevOps",
      issuer: "Yuva Sakthi Academy (SMIK Systems)",
      period: "May 2026 – Jul 2026"
    }
  ]
};
