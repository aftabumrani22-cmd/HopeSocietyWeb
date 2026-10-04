import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { 
  Users, BookOpen, PenTool, Music, Palette, 
  Globe, Megaphone, ShieldCheck, FileText, Info
} from 'lucide-react';

const departments = [
  { 
    id: 'finance',
    title: 'Finance Club', 
    icon: <ShieldCheck className="h-8 w-8 text-emerald-600" />,
    desc: 'Manages funds, budgets, and ensures financial sustainability and transparency.',
    details: 'Organizes fundraising drives, manages donor relations, and oversees financial health to ensure effective resource utilization.'
  },
  { 
    id: 'publication',
    title: 'Publication Club', 
    icon: <FileText className="h-8 w-8 text-blue-600" />,
    desc: 'Handles the creation and distribution of official documents and reports.',
    details: 'Oversees all publications including the yearly newsletter, magazines, and official society literature.'
  },
  { 
    id: 'outreach',
    title: 'Outreach Club', 
    icon: <Globe className="h-8 w-8 text-teal-600" />,
    desc: 'Expands the society\'s network and engages with external communities.',
    details: 'Launches membership drives, builds institutional partnerships, and works on expanding the impact of Hope Society.'
  },
  { 
    id: 'information',
    title: 'Information Club', 
    icon: <Info className="h-8 w-8 text-indigo-600" />,
    desc: 'Maintains records and ensures seamless internal communication.',
    details: 'Keeps members informed about ongoing initiatives, prepares official reports, and manages the society\'s database.'
  },
  { 
    id: 'peace-league',
    title: 'Peace League', 
    logo: '/peace-league.jpeg',
    icon: <Users className="h-8 w-8 text-amber-600" />,
    desc: 'Manages volunteer drives and promotes peace-building and interfaith harmony.',
    details: 'Conducts workshops, internships, and awareness campaigns focused on community engagement and the progression of volunteers from Change Maker to Shaheen.'
  },
  { 
    id: 'media',
    title: 'Media Club', 
    icon: <Megaphone className="h-8 w-8 text-purple-600" />,
    desc: 'Leads marketing, promotions, and safeguards the public image of the Society.',
    details: 'Manages social media accounts, designs campaigns, and provides complete event coverage through photography and videography.'
  },
  { 
    id: 'writing',
    title: 'Writing & Reading Club', 
    logo: '/writing-reading-club.jpeg',
    icon: <BookOpen className="h-8 w-8 text-cyan-600" />,
    desc: 'Encourages creative writing, book reviews, and literary engagement.',
    details: 'Organizes literary days, competitions, and compiles literature while maintaining connections with esteemed writers.'
  },
  { 
    id: 'poetry',
    title: 'Poetry Club', 
    icon: <PenTool className="h-8 w-8 text-rose-600" />,
    desc: 'Promotes cultural heritage through poetic expression and mushairas.',
    details: 'Motivates members to refine their poetry writing, organizes revival days, and builds networks with the broader literary community.'
  },
  { 
    id: 'art',
    title: 'Art Club', 
    icon: <Palette className="h-8 w-8 text-pink-600" />,
    desc: 'Fosters artistic talents in painting, calligraphy, and visual arts.',
    details: 'Promotes Pakistan’s cultural identity by organizing exhibitions, awareness campaigns, and providing creative support for stage designs.'
  },
  { 
    id: 'music',
    title: 'Music Club', 
    icon: <Music className="h-8 w-8 text-orange-600" />,
    desc: 'Uses music as a tool to spread optimism, peace, and cultural harmony.',
    details: 'Organizes musical evenings and competitions, encouraging youth to showcase their talent and spread positive messages through melodies.'
  }
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export const Departments = () => {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 pt-10">
      
      {/* Header Section */}
      <section className="py-20 bg-emerald-950 text-zinc-50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6"
          >
            Our <span className="text-emerald-400">Departments</span> & Clubs
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed"
          >
            Explore the 10 specialized pillars of Hope Society Pakistan. Each department plays a vital role in executing our vision of Justice and Awareness.
          </motion.p>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, idx) => (
              <motion.div 
                key={dept.id} 
                id={dept.id}
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={fadeIn} 
                transition={{ delay: idx * 0.1 }}
                className="scroll-mt-32"
              >
                <Card className="bg-white border-zinc-200 h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden group">
                  <div className="h-2 w-full bg-emerald-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-4 mb-2">
                      <div className={`${dept.logo ? 'h-20 w-36 bg-white' : 'h-16 w-16 bg-zinc-100'} rounded-2xl flex items-center justify-center group-hover:bg-emerald-50 transition-colors`}>
                        {dept.logo ? <img src={dept.logo} alt={`${dept.title} logo`} className="h-full w-full rounded-xl object-contain" /> : dept.icon}
                      </div>
                      <CardTitle className="text-2xl text-zinc-900 leading-tight">{dept.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-zinc-800 font-medium mb-3">{dept.desc}</p>
                    <p className="text-zinc-500 text-sm leading-relaxed">{dept.details}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
};
