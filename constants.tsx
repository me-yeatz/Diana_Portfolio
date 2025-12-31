
import { ExperienceItem, EducationItem, ProjectItem, ReferenceItem } from './types';

export const PERSONAL_INFO = {
  name: "DIANA BINTI MOHD IDRIS",
  title: "Microbiology Graduate & Clinical Professional",
  email: "dianaidris10101@gmail.com",
  phone: "(+60) 1151264745",
  address: "Shah Alam, Selangor",
  summary: "Experienced microbiology graduate committed to the highest standards of research and laboratory practices. Possesses strong project management and teamwork skills with a versatile background in clinical and veterinary assistance.",
};

export const EDUCATION: EducationItem[] = [
  {
    institution: "Universiti Teknologi Mara (UiTM) Shah Alam",
    degree: "Bachelor of Science (Hons) Applied Microbiology",
    period: "2021 - 2024"
  },
  {
    institution: "Universiti Teknologi Mara (UiTM) Jengka",
    degree: "Diploma in Applied Science",
    period: "2016 - 2019"
  }
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    role: "CLINIC ASSISTANT",
    company: "CLOVER CLINIC SEKSYEN 7",
    period: "Oct 2025 - Present",
    tasks: [
      "Set up and prepared nebulizer treatments per instructions.",
      "Assisted in dispensary, medications preparation and dosage labeling.",
      "Managed appointment and booking coordination.",
      "Prepared vaccinations for administration and documented correctly."
    ]
  },
  {
    role: "VETERINARY ASSISTANT INTERN",
    company: "KLINIK HAIWAN DAN SURGERI I-CITY",
    period: "Oct 2023 - Jan 2024",
    tasks: [
      "Prepared and sanitized medical equipment for surgeries.",
      "Monitored animals for behavior changes and reported to vets.",
      "Performed x-ray development and microbiological sampling.",
      "Issued prescriptions and advised on animal medication frequency."
    ]
  },
  {
    role: "SERVICE CREW",
    company: "BREADSTORY",
    period: "2022 - 2024",
    tasks: [
      "Maintained hygiene of work areas.",
      "Handled cashier duties using POS systems.",
      "Coached new hires and maintained customer satisfaction."
    ]
  },
  {
    role: "SERVICE CREW",
    company: "KRISPY KREME DOUGHNUTS",
    period: "2020 - 2021",
    tasks: [
      "Assisted customers with food and beverage selections.",
      "Managed clean shifts and ensured on-time online order delivery.",
      "Supported team members to maintain smooth operations."
    ]
  }
];

export const CORE_COMPETENCIES = [
  "Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint",
  "Animal Health Checks", "Surgery Booking Coordination", "Customer Service",
  "Microbiological Sampling", "Laboratory Safety"
];

export const ACHIEVEMENTS = [
  "Dean's List Award: Semester 4 (UiTM Shah Alam)",
  "Dean's List Award: Semester 5 (UiTM Jengka)"
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Antimicrobial Activity of Nigella Sativa L. Seed Oil",
    description: "Study against Multidrug Resistant Staphylococcus Aureus isolated from Impetigo."
  },
  {
    title: "Effectiveness of Fluoride and Non-fluoride Toothpaste",
    description: "Comparative study towards oral bacteria effectiveness."
  }
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: "Dr. Norfatimah Mohamed Yunus",
    phone: "+6017-2858616",
    position: "Supervisor for FYP - UiTM Shah Alam"
  },
  {
    name: "Puan Salmi Suhana Abdul Mutalib",
    phone: "+6011-11539883",
    position: "Internship Supervisor - Klinik Haiwan i-City"
  }
];
