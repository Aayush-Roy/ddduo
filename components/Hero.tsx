// import { ArrowRightIcon, PlayIcon, ZapIcon, CheckIcon } from 'lucide-react';
// import LogoLoop from "./LogoLoop";
// import { PrimaryButton, GhostButton } from './Buttons';
// import { motion } from 'framer-motion';
// // import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';
// import {
//   SiReact,
//   SiNextdotjs,
//   SiTypescript,
//   SiTailwindcss,
//   SiNodedotjs,
//   SiExpress,
//   SiMongodb,
//   SiPostgresql,
//   SiMysql,
//   SiRedis,
//   SiPrisma,
//   SiDocker,
//   SiGithub,
//   SiHtml5,
//   SiCss3,
//   SiJavascript,
//   SiVercel,
//   SiRender
// } from "react-icons/si";


// export default function Hero() {

//     const trustedUserImages = [
//         'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=50',
//         'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50',
//         'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop'
//     ];

//     // const mainImageUrl = 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?q=80&w=1600&auto=format&fit=crop';
//     const mainImageUrl = 'https://cdn.dribbble.com/userupload/46724307/file/375f63e01902e32280fb4c0e3217c8f1.png?resize=1504x1128&vertical=center'

//     const galleryStripImages = [
//         'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=100',
//         'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=100',
//         'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=100',
//     ];

//     const trustedLogosText = [
//         'Loop',
//         'Scale-ups',
//         'Founders',
//         'Global teams',
//         'Creative brands'
//     ];
//    const techLogos = [
//   { node: <SiReact />, title: "React", href: "https://react.dev" },
//   { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
//   { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
//   { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
//   { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
 
//   { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
//   { node: <SiExpress />, title: "Express.js", href: "https://expressjs.com" },

//   { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com" },
//   { node: <SiPostgresql />, title: "PostgreSQL", href: "https://www.postgresql.org" },
//   { node: <SiMysql />, title: "MySQL", href: "https://www.mysql.com" },
//   { node: <SiRedis />, title: "Redis", href: "https://redis.io" },

//   { node: <SiPrisma />, title: "Prisma", href: "https://www.prisma.io" },
//   { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },

//   { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
//   { node: <SiVercel />, title: "Vercel", href: "https://vercel.com" },
//   { node: <SiRender />, title: "Render", href: "https://render.com" },
// ];

//     return (
//         <>
//             <section id="home" className="relative z-10">
//                 <div className="max-w-6xl mx-auto px-4 min-h-screen max-md:w-screen max-md:overflow-hidden pt-32 md:pt-26 flex items-center justify-center">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
//                         <div className="text-left">
//                             <motion.a href="#!" className="inline-flex items-center gap-3 pl-3 pr-4 py-1.5 rounded-full bg-white/10 mb-6 justify-start"
//                                 initial={{ y: 60, opacity: 0 }}
//                                 whileInView={{ y: 0, opacity: 1 }}
//                                 viewport={{ once: true }}
//                                 transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
//                             >
//                                 <div className="flex -space-x-2">
//                                     {trustedUserImages.map((src, i) => (
//                                         <img
//                                             key={i}
//                                             src={src}
//                                             alt={`Client ${i + 1}`}
//                                             className="size-6 rounded-full border border-black/50"
//                                             width={40}
//                                             height={40}
//                                         />
//                                     ))}
//                                 </div>
//                                 <span className="text-xs text-gray-200/90">
//                                     Trusted by brands & founders worldwide
//                                 </span>
//                             </motion.a>

//                             <motion.h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 max-w-xl"
//                                 initial={{ y: 60, opacity: 0 }}
//                                 whileInView={{ y: 0, opacity: 1 }}
//                                 viewport={{ once: true }}
//                                 transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
//                             >
//                                 We design & build <br />
//                                 <span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-300 to-indigo-400">
//                                     high-impact digital experiences
//                                 </span>
//                             </motion.h1>

//                             <motion.p className="text-gray-300 max-w-lg mb-8"
//                                 initial={{ y: 60, opacity: 0 }}
//                                 whileInView={{ y: 0, opacity: 1 }}
//                                 viewport={{ once: true }}
//                                 transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.2 }}
//                             >
//                                 A creative digital agency helping startups and businesses grow through
//                                 thoughtful design, scalable development and performance-driven strategy.
//                             </motion.p>

//                             <motion.div className="flex flex-col sm:flex-row items-center gap-4 mb-8"
//                                 initial={{ y: 60, opacity: 0 }}
//                                 whileInView={{ y: 0, opacity: 1 }}
//                                 viewport={{ once: true }}
//                                 transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.3 }}
//                             >
//                                 <a href="#!" className="w-full sm:w-auto">
//                                     <PrimaryButton className="max-sm:w-full py-3 px-7">
//                                         Start your project
//                                         <ArrowRightIcon className="size-4" />
//                                     </PrimaryButton>
//                                 </a>

//                                 <GhostButton className="max-sm:w-full max-sm:justify-center py-3 px-5">
//                                     <PlayIcon className="size-4" />
//                                     View our work
//                                 </GhostButton>
//                             </motion.div>

//                             <motion.div className="flex sm:inline-flex overflow-hidden items-center max-sm:justify-center text-sm text-gray-200 bg-white/10 rounded"
//                                 initial={{ y: 60, opacity: 0 }}
//                                 whileInView={{ y: 0, opacity: 1 }}
//                                 viewport={{ once: true }}
//                                 transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
//                             >
//                                 <div className="flex items-center gap-2 p-2 px-3 sm:px-6.5 hover:bg-white/3 transition-colors">
//                                     <ZapIcon className="size-4 text-sky-500" />
//                                     <div>
//                                         <div>Strategy-led execution</div>
//                                         <div className="text-xs text-gray-400">
//                                             Focused on growth & results
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div className="hidden sm:block h-6 w-px bg-white/6" />

//                                 <div className="flex items-center gap-2 p-2 px-3 sm:px-6.5 hover:bg-white/3 transition-colors">
//                                     <CheckIcon className="size-4 text-cyan-500" />
//                                     <div>
//                                         <div>Full-service delivery</div>
//                                         <div className="text-xs text-gray-400">
//                                             Design, dev & marketing
//                                         </div>
//                                     </div>
//                                 </div>
//                             </motion.div>
//                         </div>

//                         {/* Right: modern mockup card */}
//                         <motion.div className="mx-auto w-full max-w-lg"
//                             initial={{ opacity: 0 }}
//                             whileInView={{ opacity: 1 }}
//                             viewport={{ once: true }}
//                             transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.5 }}
//                         >
//                             <motion.div className="rounded-3xl overflow-hidden border border-white/6 shadow-2xl bg-linear-to-b from-black/50 to-transparent">
//                                 <div className="relative aspect-16/10 bg-gray-900">
//                                     <img
//                                         src={mainImageUrl}
//                                         alt="agency-work-preview"
//                                         className="w-full h-full object-cover object-center"
//                                     />

//                                     <div className="absolute left-4 top-4 px-3 py-1 rounded-full bg-black/15 backdrop-blur-sm text-xs">
//                                         Branding • Web • Growth
//                                     </div>

//                                     <div className="absolute right-4 bottom-4">
//                                         <button className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-white/6 backdrop-blur-sm hover:bg-white/10 transition focus:outline-none">
//                                             <PlayIcon className="size-4" />
//                                             <span className="text-xs">See case study</span>
//                                         </button>
//                                     </div>
//                                 </div>
//                             </motion.div>

//                             <div className="mt-4 flex gap-3 items-center justify-start">
//                                 {galleryStripImages.map((src, i) => (
//                                     <motion.div
//                                         key={i}
//                                         initial={{ y: 20, opacity: 0 }}
//                                         whileInView={{ y: 0, opacity: 1 }}
//                                         viewport={{ once: true }}
//                                         transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 + i * 0.1 }}
//                                         className="w-14 h-10 rounded-lg overflow-hidden border border-white/6"
//                                     >
//                                         <img
//                                             src={src}
//                                             alt="project-thumbnail"
//                                             className="w-full h-full object-cover"
//                                         />
//                                     </motion.div>
//                                 ))}
//                                 <motion.div className="text-sm text-gray-400 ml-2 flex items-center gap-2"
//                                     initial={{ y: 60, opacity: 0 }}
//                                     whileInView={{ y: 0, opacity: 1 }}
//                                     viewport={{ once: true }}
//                                     transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.2 }}
//                                 >
//                                     <div className="relative flex h-3.5 w-3.5 items-center justify-center">
//                                         <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping duration-300" />

//                                         <span className="relative inline-flex size-2 rounded-full bg-green-600" />
//                                     </div>
//                                     20+ completed projects
//                                 </motion.div>
//                             </div>
//                         </motion.div>
//                     </div>
                    
//                 </div>
                
//             </section>

//             <motion.section className="border-y border-white/6 bg-white/1 max-md:mt-10"
//                 initial={{ y: 60, opacity: 0 }}
//                 whileInView={{ y: 0, opacity: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
//             >
//                 <div className="max-w-6xl  mx-auto px-6">

//                 <LogoLoop  logos={techLogos}/>
//                 </div>
//             </motion.section>

//             {/* LOGO MARQUEE */}
//             {/* <motion.section className="border-y border-white/6 bg-white/1 max-md:mt-10"
//                 initial={{ y: 60, opacity: 0 }}
//                 whileInView={{ y: 0, opacity: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
//             >
//                 <div className="max-w-6xl mx-auto px-6">
//                     <div className="w-full overflow-hidden py-6">
//                         <div className="flex gap-14 items-center justify-center animate-marquee whitespace-nowrap">
//                             {trustedLogosText.concat(trustedLogosText).map((logo, i) => (
//                                 <span
//                                     key={i}
//                                     className="mx-6 text-sm md:text-base font-semibold text-gray-400 hover:text-gray-300 tracking-wide transition-colors"
//                                 >
//                                     {logo}
//                                 </span>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </motion.section> */}
//         </>
//     );
// };
import { ArrowRightIcon, PlayIcon, ZapIcon, CheckIcon, SparklesIcon } from 'lucide-react';
import LogoLoop from "./LogoLoop";
import { PrimaryButton, GhostButton } from './Buttons';
import { motion } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiPrisma,
  SiDocker,
  SiGithub,
  SiJavascript,
  SiVercel,
  SiRender,
  SiFigma,
  SiStorybook,
  SiJest
} from "react-icons/si";
import { useState, useEffect } from 'react';

// Your tech stack with categories for better organization
const techLogos = [
  // Frontend
  { node: <SiReact />, title: "React", href: "https://react.dev", category: "frontend" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org", category: "frontend" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org", category: "frontend" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", category: "frontend" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", category: "frontend" },
  
  // Backend
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org", category: "backend" },
  { node: <SiExpress />, title: "Express.js", href: "https://expressjs.com", category: "backend" },

  // Databases
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com", category: "database" },
  { node: <SiPostgresql />, title: "PostgreSQL", href: "https://www.postgresql.org", category: "database" },
  { node: <SiMysql />, title: "MySQL", href: "https://www.mysql.com", category: "database" },
  { node: <SiRedis />, title: "Redis", href: "https://redis.io", category: "database" },

  // Tools
  { node: <SiPrisma />, title: "Prisma", href: "https://www.prisma.io", category: "tools" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com", category: "tools" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com", category: "tools" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com", category: "tools" },
  { node: <SiRender />, title: "Render", href: "https://render.com", category: "tools" },
  { node: <SiFigma />, title: "Figma", href: "https://figma.com", category: "tools" },
  { node: <SiStorybook />, title: "Storybook", href: "https://storybook.js.org", category: "tools" },
  { node: <SiJest />, title: "Jest", href: "https://jestjs.io", category: "tools" },
];

// Project showcase data - replace with your actual work
const featuredProjects = [
  {
    id: 1,
    title: "Fintech Dashboard",
    category: "Web App",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Node.js", "MongoDB"]
  },
  {
    id: 2,
    title: "E-commerce Platform",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "PostgreSQL", "Stripe"]
  },
  {
    id: 3,
    title: "Analytics Tool",
    category: "Data Viz",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "D3.js", "Express"]
  }
];

export default function Hero() {
  const [activeProject, setActiveProject] = useState(0);
  
  // Auto-rotate featured projects
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProject((prev) => (prev + 1) % featuredProjects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const trustedUserImages = [
    'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=50&h=50&fit=crop',
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop'
  ];

  return (
    <>
      <section id="home" className="relative z-10 overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-4 min-h-screen pt-32 md:pt-26 flex items-center justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <div className="text-left">
              <motion.a 
                href="#!" 
                className="inline-flex items-center gap-3 pl-3 pr-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm mb-6 transition-all"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70 }}
              >
                <div className="flex -space-x-2">
                  {trustedUserImages.slice(0, 3).map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`Client ${i + 1}`}
                      className="size-6 rounded-full border-2 border-black/50"
                      loading="lazy"
                    />
                  ))}
                  <span className="size-6 rounded-full bg-indigo-500 border-2 border-black/50 flex items-center justify-center text-[10px] font-medium">
                    +{trustedUserImages.length - 3}
                  </span>
                </div>
                <span className="text-xs text-gray-300">
                  Trusted by 50+ founders worldwide
                </span>
              </motion.a>

              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, delay: 0.1 }}
              >
                We build{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-indigo-400 to-purple-400">
                  high-impact
                </span>
                <br />
                digital experiences
              </motion.h1>

              <motion.p 
                className="text-gray-300 text-lg max-w-lg mb-8 leading-relaxed"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, delay: 0.2 }}
              >
                We partner with startups and scale-ups to create thoughtful design, 
                scalable development, and performance-driven digital strategies.
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row items-center gap-4 mb-12"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, delay: 0.3 }}
              >
                <PrimaryButton className="w-full sm:w-auto group">
                  Start your project
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </PrimaryButton>

                <GhostButton className="w-full sm:w-auto group">
                  <PlayIcon className="size-4 transition-transform group-hover:scale-110" />
                  View our work
                </GhostButton>
              </motion.div>

              {/* Value Props - More compact and visual */}
              <motion.div 
                className="grid grid-cols-2 gap-4 max-w-lg"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, delay: 0.4 }}
              >
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="p-2 rounded-lg bg-indigo-500/20">
                    <ZapIcon className="size-4 text-indigo-400" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">Strategy-led</div>
                    <div className="text-xs text-gray-400">Focus on growth</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="p-2 rounded-lg bg-purple-500/20">
                    <CheckIcon className="size-4 text-purple-400" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">Full-service</div>
                    <div className="text-xs text-gray-400">Design, dev & marketing</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right: Dynamic Project Showcase */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {/* Main Showcase Card */}
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-gradient-to-br from-gray-900 to-black">
                <div className="relative aspect-[4/3] bg-gray-800">
                  {featuredProjects.map((project, index) => (
                    <motion.img
                      key={project.id}
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: index === activeProject ? 1 : 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  ))}
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Project tags */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-xs border border-white/10">
                      {featuredProjects[activeProject].category}
                    </span>
                    <SparklesIcon className="size-6 p-1 rounded-full bg-indigo-500/20 text-indigo-400 backdrop-blur-sm" />
                  </div>

                  {/* Project info */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-semibold mb-2">
                      {featuredProjects[activeProject].title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {featuredProjects[activeProject].tags.map((tag) => (
                        <span key={tag} className="text-xs px-2 py-1 rounded-full bg-white/10">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* View button */}
                  <a 
                    href="#!" 
                    className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full px-4 py-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all border border-white/10"
                  >
                    <span className="text-xs">View case study</span>
                    <ArrowRightIcon className="size-3" />
                  </a>
                </div>
              </div>

              {/* Project navigation dots */}
              <div className="flex justify-center gap-2 mt-4">
                {featuredProjects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveProject(index)}
                    className={`h-1.5 rounded-full transition-all ${
                      index === activeProject 
                        ? 'w-8 bg-indigo-400' 
                        : 'w-4 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between mt-4 px-2">
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                    </span>
                    <span>20+ projects</span>
                  </div>
                  <div>✨ 98% client satisfaction</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tech Stack Marquee */}
      <motion.section 
        className="border-y border-white/10 bg-white/5 overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <div className="max-w-6xl mx-auto px-6 py-8">
          <p className="text-xs text-gray-400 mb-4 tracking-wider text-center">
            POWERED BY MODERN TECHNOLOGY
          </p>
          <LogoLoop logos={techLogos} />
        </div>
      </motion.section>
    </>
  );
}