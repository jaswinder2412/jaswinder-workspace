export const profile = {
  name: 'Jaswinder Singh',
  title: 'Full-Stack Developer',
  location: 'Montréal, Québec, Canada',
  summary:
    'Jaswinder Singh is a full-stack developer based in Montréal with 9 years of experience building web applications, e-commerce stores and APIs across React, Next.js, TypeScript, Node.js, PHP/Laravel and AWS — plus AI, SEO and DevOps work through Xavertise.',
  suited:
    'Best suited for full-stack product roles and client builds where end-to-end ownership matters: frontend, backend APIs, databases, deployment and the details that make a site get found by people and AI.',
  email: 'maanjaswinder2404@gmail.com',
  phone: '+1 438-979-2412',
  github: 'https://github.com/jaswinder2412',
  linkedin: 'https://www.linkedin.com/in/jaswinder-singh-maan-b1846913a/',
};

export type Project = {
  slug: string; name: string; kind: string; status: string; period: string;
  description: string; details: string[]; tags: string[]; image?: string; link?: string; linkLabel?: string;
};

export const projects: Project[] = [
  {
    slug: 'daman-construction', name: 'Daman Construction', kind: 'Client website', status: 'Live site', period: 'Mar – Apr 2025',
    description: 'Designed and Developed by Xavertise — live website for a Nepean construction company: concrete, bathroom and basement work, patios, gazebos and painting, with estimation pricing, testimonials and contact.',
    details: ['Service pages for concrete driveways and slabs, bathroom remodels, basement construction, patios and gazebos, and house painting.', 'Project estimation starting prices, customer testimonials and clear contact routes.', 'Designed and developed by Xavertise, live at damanconstruction.com.'],
    tags: ['WordPress', 'Web Design', 'SEO'], image: '/projects/daman-thumbnail.jpg', link: 'https://damanconstruction.com/', linkLabel: 'damanconstruction.com',
  },
  {
    slug: 'xavertise', name: 'Xavertise', kind: 'Company platform', status: 'Live site', period: '2025 – Present',
    description: 'AI-first web design, e-commerce, SEO and agentic AI company site — dark cinematic Three.js design, English/French, technical SEO and a working contact pipeline, live on Cloudflare.',
    details: ['Whole-site EN/FR with prerendered routes, structured data, sitemap and hreflang for search and AI discovery.', 'Services: websites, e-commerce, Android & iOS apps, FDE/LLM and agentic AI, SEO, SMM and advertising.', 'Contact form emails enquiries to the team inbox with spam protection.'],
    tags: ['React', 'Three.js', 'TypeScript', 'SEO'], image: '/projects/xavertise.png', link: 'https://xavertise.com', linkLabel: 'xavertise.com',
  },
  {
    slug: 'devops-series', name: 'DevOps From Scratch', kind: 'Tutorial series', status: 'YouTube', period: '2025 – Present',
    description: 'Animated DevOps tutorial series on the Xavertise YouTube channel — Linux, CI/CD, Git and cloud topics explained step by step for beginners, with Shorts and Reels cuts.',
    details: ['Episode 1: What is DevOps? SDLC, Waterfall vs Agile — stepwise animation synced to voiceover.', 'Short-form episodes on Linux commands, file permissions, VMware labs, Git and zero-downtime deployment.', 'Published across YouTube, Instagram and LinkedIn with captions.'],
    tags: ['DevOps', 'Linux', 'CI/CD', 'YouTube'], image: '/projects/devops-ep1.png', link: 'https://youtu.be/yG3CtL8CJ_w', linkLabel: 'Watch Episode 1',
  },
  {
    slug: 'royal-paan-concept', name: 'Royal Paan — Concept Redesign', kind: 'Concept redesign', status: 'Live demo', period: '2025',
    description: 'Concept redesign for a paan brand: editorial typography and rich green-and-gold art direction. Concept work — no client results claimed.',
    details: ['Single-file build hosted free on GitHub Pages.', 'Labelled clearly as a concept redesign in every portfolio listing.'],
    tags: ['HTML/CSS', 'Design', 'GitHub Pages'], image: '/projects/royal-paan.png', link: 'https://jaswinder2412.github.io/royal-paan-concept/', linkLabel: 'View live concept',
  },
  {
    slug: 'infinity-collection', name: 'Infinity Collection', kind: 'Web application', status: 'Case study', period: 'Client work',
    description: 'Web platform where users design T-shirts with logos, symbols and text, then order on site.',
    details: ['Custom design tooling with logo, symbol and text placement.', 'Ordering flow built on a React, Node.js and MongoDB stack.'],
    tags: ['React', 'Node.js', 'MongoDB'],
  },
  {
    slug: 'getgo-home-loans', name: 'Get Go Home Loans', kind: 'Client website', status: 'External site', period: 'Client work',
    description: 'Website for one of South Africa\u2019s large bond originators, helping customers find and secure home loans.',
    details: ['WordPress, PHP and MySQL build with lead-focused pages.'],
    tags: ['WordPress', 'PHP', 'MySQL'], link: 'https://www.getgohomeloans.com/', linkLabel: 'getgohomeloans.com',
  },
  {
    slug: 'car-rent', name: 'Car Rent', kind: 'Web application', status: 'Case study', period: 'Client work',
    description: 'Platform to search, book and manage car rentals from various providers in one place.',
    details: ['Search, booking and rental management flows in React with a NoSQL backend.'],
    tags: ['React', 'NoSQL', 'Firestore'],
  },
  {
    slug: 'vacation-rental', name: 'Vacation Rental', kind: 'Web application', status: 'Case study', period: 'Client work',
    description: 'Platform to search, book and manage lodges from various providers, with accommodation recommendations.',
    details: ['Booking and lodge management built with React, Node.js and MongoDB.'],
    tags: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
  },
  {
    slug: 'job-it', name: 'Job IT', kind: 'Web application', status: 'Case study', period: 'Client work',
    description: 'Job search application with estimated salary ranges and location-based openings.',
    details: ['REST API driven search with salary estimation and location filtering.'],
    tags: ['React', 'REST APIs', 'SCSS'],
  },
  {
    slug: 'trip-guide', name: 'Trip Guide', kind: 'Travel platform', status: 'Case study', period: 'Client work',
    description: 'Travel booking platform for flights, hotels and rental cars with curated destination recommendations.',
    details: ['Laravel, PHP and MySQL booking platform.'],
    tags: ['Laravel', 'PHP', 'MySQL'],
  },
];

export const experience = [
  { title: 'Full Stack Engineer', company: 'SKM Soft Solutions, Montréal', date: 'February 2023 – Present', points: ['Design and develop full-stack applications using React, Vite, Redux, Node.js, Express.js and MySQL.', 'Build secure REST APIs with JWT authentication and role-based access control.', 'Deploy and maintain applications on AWS using EC2, Ubuntu, Apache, SSL and PM2.', 'Collaborate with clients and development teams to define requirements and deliver reliable solutions.'] },
  { title: 'Full Stack Developer', company: 'RapidSofts IT Services, India', date: 'March 2021 – December 2022', points: ['Developed MERN-stack applications and deployed them on AWS EC2 using Ubuntu and Apache.', 'Integrated Clover and Datatrax APIs for point-of-sale and travel-booking applications.', 'Developed a Laravel charity fundraising platform with Stripe payment integration.', 'Worked with Node.js, Express.js, React, Redux, Laravel, Twilio, Socket.IO, PayPal, Stripe and Amazon S3.'] },
  { title: 'Senior PHP Programmer', company: 'Invito Software Solutions, Mohali', date: 'April 2019 – January 2020', points: ['Developed and deployed PHP applications on AWS using EC2, VPC and S3.', 'Built Laravel and Yii2 admin panels for mobile and web applications.', 'Integrated Socket.IO and Node.js chat functionality.', 'Worked with React, Node.js, PostgreSQL, WordPress and Adobe XD.'] },
  { title: 'PHP Developer', company: 'The Brihaspati Infotech Pvt. Ltd., Mohali', date: 'July 2017 – April 2019', points: ['Developed responsive interfaces using HTML5, CSS3, JavaScript and Bootstrap.', 'Built server-side applications using PHP, MySQL, CodeIgniter and Yii2.', 'Integrated Google APIs, including Analytics, Maps and OAuth.', 'Participated in Agile and Scrum development processes.'] },
  { title: 'PHP Developer', company: 'Iniz Solutions, India', date: 'June 2016 – June 2017', points: ['Developed PHP and WordPress websites and integrated third-party APIs.', 'Collaborated with the software development team to deliver client projects.'] },
];

export const skillGroups = [
  { name: 'Languages', items: ['TypeScript', 'JavaScript', 'PHP', 'SQL', 'HTML/CSS'] },
  { name: 'Libraries & Frameworks', items: ['React', 'Next.js', 'Node.js', 'Express', 'Laravel', 'Tailwind CSS', 'Redux', 'Three.js'] },
  { name: 'Databases & Cloud', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'CI/CD'] },
  { name: 'Platforms & AI Tools', items: ['Git', 'GitHub Actions', 'Figma', 'ChatGPT', 'Claude', 'Copilot', 'Agentic AI'] },
  { name: 'Now Learning (DevOps)', items: ['Linux', 'Kubernetes', 'Terraform', 'Prometheus', 'Grafana'] },
];

export const testimonials = [
  { text: 'Jaswinder made good contribution as a software developer at Invito Software Solutions LLP. He was someone who was innovative in problem solving and was keen to learn and willing to undertake difficult challenges.', name: 'Vipul Bansal', role: 'CTO, Invito Soft Solutions' },
  { text: 'Jaswinder is a good developer and was able to complete the work on time. We were fully satisfied with his performance while he worked with us. He is surely recommended!', name: 'Kunal Khular', role: 'CEO, TBI' },
  { text: 'Jaswinder is self motivated, forward thinking and knowledgeable web developer. We both have worked in various projects based on different technologies. He is very calm and good listener. It was fantastic to work with him.', name: 'Jatin Behl', role: 'CTO, RapidSoft' },
];

export const education = [
  { title: 'Post Graduate Diploma in Web Programming', school: 'CDI College, Montréal', date: 'May 2020 – June 2022' },
  { title: 'Bachelor of Technology in Computer Science', school: 'Adesh Institute of Engineering & Technology, India', date: 'July 2012 – May 2016' },
];
