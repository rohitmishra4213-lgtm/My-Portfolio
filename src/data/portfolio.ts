import resumeFile from "@/assets/Rohit_ Mishra_ Resume_Quality_Engineer.pdf";
import certificateFile from "@/assets/Rohit_ Mishra_8D_Certificate.pdf";
import summaryFile from "@/assets/Rohit_ Mishra_Single_pag_ Summary.pdf";

export const portfolio = {    
  
  profile: {
    name: "Rohit Mishra",
    title: "Quality Engineer",
    specialties: "Die Casting · Machining · Sheet Metal",
    location: "Prayagraj, Uttar Pradesh, India",
    phones: ["+91 9695376166", "+91 7318577179"],
    email: "rohitmishra4213@gmail.com",
    linkedIn: "https://www.linkedin.com/in/rohitmishra1991",
    whatsapp: "https://wa.me/919695376166",
    summary:
      "Quality Engineer with 5+ years in automotive manufacturing (Die Casting, Machining & Sheet Metal). Currently in a Tier-1 organization handling vacuum pump components for OEM customers. Strong in data analysis, Advanced Excel (MIS, Dashboard, VBA), 8D problem solving, SPC, MSA and process improvement.",
  },
  seo: {
    title: "Rohit Mishra | Quality Engineer – Die Casting & Machining",
    description:
      "Rohit Mishra is a Quality Engineer with 5+ years in automotive manufacturing, specializing in die casting, machining, sheet metal, SPC, MSA, 8D problem solving, and process improvement.",
  },
  navigation: [
    { id: "work", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "achievements", label: "Achievements" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
    { id: "audio", label: "Audio" },
    { id: "contact", label: "Contact" },
  ],
  projects: [
    {
      category: "Quality improvement",
      title: "AMT Oil Pump & Vacuum Pump Components",
      description:
        "Inspected die casting and machining processes to improve output quality, reduce customer complaints, and support defect-free dispatches.",
      skills: ["SPC", "MSA", "Defect Analysis", "Process Audit"],
    },
    {
      category: "Process reliability",
      title: "Solenoid Valve Components",
      description:
        "Monitored critical process parameters, rejection trends, and in-process controls for high-precision valve components in machining and die casting.",
      skills: ["8D", "CAPA", "GD&T", "Inspection"],
    },
    {
      category: "Customer quality",
      title: "Brake Pedal & Holder Parts (HPDC & GDC)",
      description:
        "Handled HPDC and GDC quality checks, rejection analysis, and corrective action plans to support customer delivery and quality compliance.",
      skills: ["CLR", "Rejection Analysis", "Dashboarding", "VBA"],
    },
  ],
  experience: [
    {
      company: "Padmini VNA Mechatronics Ltd.",
      role: "Quality Assurance Engineer",
      date: "Jun 2024 – Present",
      highlights: [
        "End-to-end quality of vacuum pump components for Tier-1 automotive OEM customers",
        "Customer complaints via 8D & CAPA; SPC, MSA, process audits",
        "Reduce rejection/rework through root cause analysis",
        "Documentation as per IATF 16949; leading quality improvement initiatives",
      ],
    },
    {
      company: "Minda Corporation Ltd.",
      role: "Process Quality Engineer",
      date: "Nov 2022 – Jun 2024",
      highlights: [
        "Process quality monitoring in die casting & machining",
        "Inspection, defect analysis, process improvements",
        "Handling Customer Line Rejection (CLR)",
      ],
    },
    {
      company: "Sage Metal Pvt. Ltd.",
      role: "DET (Quality)",
      date: "Sep 2021 – Nov 2022",
      highlights: [
        "Inspection of die casting parts and defect analysis",
        "Supporting audits and quality documentation",
        "Worked on SPC, MSA and 7 QC tools",
      ],
    },
  ],
  achievements: [
    {
      kind: "rejection",
      title: "Rejection reduction",
      description: "Reduced rejection rate through data-driven process improvement.",
    },
    {
      kind: "award",
      title: "Kaizen Award",
      description: "Received for improving process efficiency and eliminating bottlenecks.",
    },
    {
      kind: "dashboard",
      title: "Quality monitoring dashboards",
      description: "Developed VBA-based dashboards and check sheets for better quality monitoring.",
    },
  ],
  certifications: [
    {
      kind: "Resume",
      name: "Quality Engineer Resume",
      issuer: "Rohit Mishra",
      description:
        "Career history, automotive manufacturing quality experience, project work, and technical skills.",
      details: [
        { label: "Experience", value: "5+ years" },
        { label: "Processes", value: "Die casting, machining, sheet metal" },
        { label: "Quality focus", value: "SPC, MSA, 8D, CAPA" },
      ],
      file: resumeFile,
      action: "Download resume",
      download: true,
    },
    {
      kind: "Certificate",
      name: "Problem Solving Techniques 8D, PDCA & A3",
      issuer: "Quality HUB India",
      description: "Professional training certificate in structured problem solving.",
      details: [
        { label: "Exam date", value: "14 March 2026" },
        { label: "Issued", value: "15 March 2026" },
        { label: "Duration", value: "12 hrs" },
        { label: "Certificate no.", value: "QHI-PST-25-3270" },
      ],
      file: certificateFile,
      action: "View certificate",
      download: false,
    },
    {
      kind: "Summary",
      name: "Single-page Professional Summary",
      issuer: "Rohit Mishra",
      description:
        "A concise recruiter overview of quality engineering experience, manufacturing strengths, and education.",
      details: [
        { label: "Experience", value: "5+ years" },
        { label: "Specialties", value: "Automotive manufacturing quality" },
        { label: "Education", value: "Diploma in Mechanical Engineering" },
      ],
      file: summaryFile,
      action: "Download summary",
      download: true,
    },
  ],
  skillGroups: [
    {
      title: "Quality Tools",
      skills: [
        "7 QC Tools",
        "SPC",
        "MSA",
        "8D",
        "CAPA",
        "PDCA",
        "A3",
        "GD&T & Drawing Reading",
        "Rejection Analysis",
        "5S",
        "Kaizen",
        "Poka-Yoke",
        "4M Change",
        "IATF 16949",
      ],
    },
    {
      title: "Manufacturing",
      skills: [
        "Die Casting (Hot & Cold Chamber)",
        "Machining (CNC / VMC / HMC)",
        "Sheet Metal & Surface Treatment",
      ],
    },
    {
      title: "Software",
      skills: [
        "Advanced Excel (MIS, Dashboard, VLOOKUP, XLOOKUP, Power Query, VBA)",
        "SAP (QM Module)",
        "Minitab",
        "AutoCAD",
        "Creo (Profile Inspection)",
      ],
    },
    {
      title: "Instruments",
      skills: [
        "VMM",
        "Profile Projector",
        "Contour Measuring Instrument",
        "Roughness Tester",
        "Bore Gauge",
        "Height Gauge",
        "Vernier",
        "Micrometer",
        "Feeler Gauge",
        "Bevel Protractor",
        "Paint DFT Meter",
        "Hardness Tester",
        "Spectro",
      ],
    },
    {
      title: "Core Strengths",
      skills: [
        "Problem Solving & RCA",
        "Process Improvement & Cost Reduction",
        "Quality Assurance & Control",
        "Data Analysis & Decision Making",
        "Team Leadership & Coordination",
      ],
    },
  ],
  education: [
    {
      qualification: "Diploma – Mechanical Engineering",
      institution: "Govt. Polytechnic Kaushambi",
      year: "2021",
    },
    {
      qualification: "12th – UP Board",
      institution: "UP Board",
      year: "2018",
    },
    {
      qualification: "10th – UP Board",
      institution: "UP Board",
      year: "2016",
    },
  ],
  resumeFile,
} as const;
