import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Users, Award, Briefcase, BookOpen, PenTool, Music, Palette, ShieldCheck, Megaphone, Globe, CheckCircle } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const coordinators = [
  {
    title: 'President',
    icon: <Award className="h-7 w-7 text-yellow-500" />,
    responsibilities: [
      'Serves as Head of the Federal Cabinet.',
      'Responsible for formation of the Federal Cabinet.',
      'Supervises the annual national plan in consultation with the Federal Cabinet.',
      'Ensures execution, monitoring, and accountability of all Federal-level activities.',
      'Represents the Society in national and international tours, events, and delegations.',
      'Guides Provincial and Chapter Cabinets to support coordination across the hierarchy.',
      'Presides over the Executive Assembly and Federal Symposium.',
    ]
  },
  {
    title: 'Chapter President (Focal Person)',
    icon: <Briefcase className="h-7 w-7 text-blue-400" />,
    responsibilities: [
      'Serves as Head of the Chapter Cabinet.',
      'Responsible for formation of the Chapter Cabinet.',
      'Supervises the annual chapter plan in consultation with the Chapter Cabinet.',
      'Provides monthly plans to all Embassy Cabinets under jurisdiction.',
      'Supervises execution and accountability at the Chapter level.',
      'Represents the Chapter at Provincial and Federal summits and symposiums.',
      'Responsible for in-city tours, events, and awareness campaigns.',
    ]
  },
  {
    title: 'Chief Ambassador',
    icon: <Users className="h-7 w-7 text-emerald-400" />,
    responsibilities: [
      'Serves as Head of the Embassy Cabinet.',
      'Responsible for formation of the Embassy Cabinet.',
      'Receives monthly plan from Chapter President and communicates to department Coordinators.',
      'Supervises execution of all Hope Society programs within the educational institution.',
      'Ensures active student engagement, recruitment, and promotion of the Society\'s vision.',
    ]
  },
  {
    title: 'Chief Coordinator',
    icon: <Briefcase className="h-7 w-7 text-purple-400" />,
    responsibilities: [
      'Acts as primary link between planning and execution across all levels.',
      'Federal: Collects annual/monthly plans from Federal Coordinators and provides to Chapter Presidents.',
      'Chapter: Collects plans from President and assigns to Chapter-level departmental coordinators.',
      'Embassy: Executes plans at institutional level in coordination with the Chief Ambassador.',
      'Conducts monthly virtual conferences and organizes physical meetings quarterly.',
      'Collects monthly reports from all departments and prepares yearly calendar.',
      'Maintains records of meetings, reports, and decisions and addresses operational issues across levels.',
    ]
  },
  {
    title: 'Finance Coordinator',
    icon: <ShieldCheck className="h-7 w-7 text-yellow-400" />,
    responsibilities: [
      'Collects monthly contributions/funds from members.',
      'Must arrange sponsors and at least 5 events and 3 monthly donors to cover expenses.',
      'Organizes fundraising drives to support the Society’s financial sustainability.',
      'Prepares and maintains the annual budget of the Society.',
      'Keeps complete records of income, expenses, and assets.',
      'Submits regular financial reports at Federal, Provincial, Chapter, and Embassy levels.',
      'Maintains finance records and compilers at each organizational level.',
      'Ensures transparency, accountability, and effective utilization of resources.',
    ]
  },
  {
    title: 'Media Coordinator',
    icon: <Megaphone className="h-7 w-7 text-pink-400" />,
    responsibilities: [
      'Leads media, marketing, and promotion of the Society.',
      'Manages all social media accounts and digital platforms.',
      'Creates posters, content, and video editing for campaigns and events.',
      'Provides event coverage including photography and videography.',
      'Provides live updates and official communications for Society events.',
      'Ensures the Society\'s public image remains aligned with its mission and values.',
    ]
  },
  {
    title: 'Information & Outreach Coordinator',
    icon: <Globe className="h-7 w-7 text-teal-400" />,
    responsibilities: [
      'Maintains updated records of members and affiliates.',
      'Keeps members informed about ongoing activities, events, and initiatives.',
      'Prepares and circulates official reports of the Society.',
      'Launches and supervises the Membership Drive.',
      'Oversees all publications including the Yearly Newsletter.',
      'Supports the Society’s official publications and information outreach.',
    ]
  },
  {
    title: 'Peace League Coordinator',
    icon: <Users className="h-7 w-7 text-amber-400" />,
    responsibilities: [
      'Launches and manages the Volunteer Drive.',
      'Plans and executes volunteer activities at all levels.',
      'Generates innovative ideas to advance Peace League objectives.',
      'Organizes workshops, internships, fellowships, and awareness campaigns.',
      'Runs competitions and community engagement activities focused on peace-building.',
      'Supervises volunteer activities and ensures inclusivity.',
    ]
  },
  {
    title: 'Writing & Reading Club Coordinator',
    icon: <BookOpen className="h-7 w-7 text-indigo-400" />,
    responsibilities: [
      'Prepares annual writing plans and ensures alignment with club objectives.',
      'Motivates members to participate in reading and writing activities.',
      'Provides content for media campaigns, newsletters, and publications.',
      'Organizes literary days, book reviews, and writing competitions.',
      'Maintains connections with writers and organizes writing sessions.',
      'Contributes to the compilation of the Yearly Newsletter.',
    ]
  },
  {
    title: 'Poetry Club Coordinator',
    icon: <PenTool className="h-7 w-7 text-rose-400" />,
    responsibilities: [
      'Prepares annual poetry plans.',
      'Encourages members to develop and refine skills in poetry writing.',
      'Organizes mushairas, revival days, and poetry competitions.',
      'Ensures activities align with club objectives and maintains a record of poets.',
      'Maintains a record of poets and builds networks with the literary community.',
      'Promotes cultural heritage and appreciation of poetry.',
    ]
  },
  {
    title: 'General Coordinator Responsibilities',
    icon: <CheckCircle className="h-7 w-7 text-emerald-500" />,
    responsibilities: [
      'Prepare annual and monthly departmental plans and execute them in line with the Society’s objectives and Code of Conduct.',
      'Submit monthly progress reports to the respective Chief Coordinator.',
      'Motivate and engage members at Federal, Provincial, Chapter, and Embassy levels.',
      'Ensure inclusivity, innovation, and alignment with HOPE’s vision.',
    ]
  },
  {
    title: 'Art Club Coordinator',
    icon: <Palette className="h-7 w-7 text-orange-400" />,
    responsibilities: [
      'Encourages members in painting, sketching, calligraphy, and visual arts.',
      'Organizes exhibitions, competitions, and awareness campaigns.',
      'Promotes Pakistan\'s cultural identity through artistic expression.',
      'Provides creative support for posters, stage designs, and publications.',
    ]
  },
  {
    title: 'Music Club Coordinator',
    icon: <Music className="h-7 w-7 text-cyan-400" />,
    responsibilities: [
      'Promotes cultural and musical activities.',
      'Organizes musical evenings, competitions, and workshops.',
      'Encourages members to showcase their musical talent.',
      'Uses music as a tool to spread optimism and peace.',
    ]
  }
];

export const Leadership = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">

      {/* ── HERO ── */}
      <section className="py-20 bg-blue-950 text-white text-center">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            Leadership & <span className="text-yellow-400">Structure</span>
          </h1>
          <p className="text-blue-200 text-lg max-w-3xl mx-auto">
            Meet the visionary people and advisory bodies steering Hope Society Pakistan towards an ideal society.
          </p>
        </motion.div>
      </section>

      {/* ── CHAIRMAN SECTION ── */}
      <section id="coordinators" className="scroll-mt-24 py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-4xl font-extrabold text-blue-950 mb-4">
              Coordinators & <span className="text-yellow-500">Responsibilities</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Every coordinator in Hope Society Pakistan plays a vital role in executing our mission. Here are their defined responsibilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {coordinators.map((coord, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: (idx % 2) * 0.1 }}>
                <Card className="bg-white border-gray-200 hover:shadow-xl hover:border-yellow-400 transition-all h-full group overflow-hidden">
                  <div className="h-1 w-full bg-blue-950 group-hover:bg-yellow-400 transition-colors duration-300"></div>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-950 transition-colors">
                        {coord.icon}
                      </div>
                      <CardTitle className="text-blue-950 text-xl">{coord.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {coord.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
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
