import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { 
  ArrowRight, Scale, Lightbulb, Users, BookOpen, Palette, ShieldCheck, Megaphone, Sparkles, Newspaper, Building2, Landmark
} from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export const Home = () => {
  const location = useLocation();
  const [openWing, setOpenWing] = React.useState(null);
  const [openClub, setOpenClub] = React.useState(null);

  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [location.hash]);

  return (
    <div className="flex flex-col min-h-screen font-sans">

      {/* 1. Reconstruction of Pakistan */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-28 text-white md:py-40">
        <div className="absolute inset-0 opacity-10" aria-hidden="true"><div className="absolute -left-20 top-10 h-72 w-72 rounded-full border-[24px] border-yellow-300"/><div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full border-[32px] border-blue-300"/></div>
        <div className="container relative z-10 mx-auto px-4 text-center md:px-6"><motion.div initial="hidden" animate="visible" variants={staggerContainer} className="mx-auto max-w-5xl">
          <motion.p variants={fadeIn} className="mb-5 flex items-center justify-center gap-3 text-lg font-extrabold uppercase tracking-[0.25em] text-yellow-300 md:text-2xl"><Sparkles className="h-6 w-6"/>Hope Society Pakistan<Sparkles className="h-6 w-6"/></motion.p>
          <motion.h1 variants={fadeIn} className="mb-7 text-5xl font-black uppercase leading-tight tracking-tight text-white md:text-7xl lg:text-8xl">Reconstruction<br/><span className="text-yellow-300">of Pakistan</span></motion.h1>
          <motion.p variants={fadeIn} className="mx-auto mb-10 max-w-3xl text-xl leading-relaxed text-blue-100 md:text-2xl">Rebuilding society through awareness, character, justice, and empowered youth.</motion.p>
          <motion.div variants={fadeIn}><Button size="lg" onClick={() => document.getElementById('join-us')?.scrollIntoView({ behavior: 'smooth' })} className="bg-yellow-400 text-blue-950 hover:bg-yellow-300 text-lg font-bold">Join the Movement <ArrowRight className="ml-2 h-5 w-5"/></Button></motion.div>
        </motion.div></div>
      </section>

      {/* 2. Pillars of Hope */}
      <section className="py-20 bg-yellow-400 text-blue-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12"><h2 className="text-4xl font-extrabold tracking-tight mb-4">The Pillars of Hope</h2><p className="text-blue-900 text-lg font-medium">The values that guide our work toward an ideal society.</p></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { icon: <Lightbulb className="h-8 w-8 text-yellow-700"/>, title: 'Awareness', text: 'Turn knowledge into practice and encourage intellectual freedom and critical thinking.' },
              { icon: <Star className="h-8 w-8 text-blue-700"/>, title: 'Character', text: 'Build integrity, responsibility, and compassion through everyday action.' },
              { icon: <Scale className="h-8 w-8 text-blue-700"/>, title: 'Justice', text: 'Uphold every person�s rights with fairness, dignity, and without discrimination.' }
            ].map((pillar) => <Card key={pillar.title} className="bg-white border-transparent h-full hover:shadow-2xl transition-all"><CardHeader><div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">{pillar.icon}</div><CardTitle className="text-2xl text-blue-950">{pillar.title}</CardTitle></CardHeader><CardContent><p className="text-gray-600 leading-relaxed font-medium">{pillar.text}</p></CardContent></Card>)}
          </div>
        </div>
      </section>

      {/* Chairman message and manifesto preamble */}
            <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-14 md:py-20 text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" aria-hidden="true" />
        <div className="container relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="mx-auto w-full max-w-sm">
            <div className="rounded-[2rem] bg-gradient-to-br from-yellow-300 to-yellow-600 p-1 shadow-2xl shadow-black/30">
              <img src="/chairman.jpg" alt="Husayn Paras Naqvi, Chairman of Hope Society Pakistan" className="aspect-[4/5] w-full rounded-[1.8rem] object-cover object-top" />
            </div>
            <div className="mt-5 text-center">
              <p className="text-2xl font-extrabold">Husayn Paras Naqvi</p>
              <p className="mt-1 font-semibold tracking-wide text-yellow-300">Chairman, Hope Society Pakistan</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-yellow-300">A message from our Chairman</p>
            <div className="space-y-4 border-l-2 border-yellow-400/70 pl-5 text-base leading-7 text-blue-100 md:text-lg md:leading-8">
              <p>Hope Society Pakistan is actively engaged in the reconstruction and empowerment of the youth, shaping a realm where young minds are nurtured irrespective of distinctions in nationality or religion. It serves as a constructive platform, harmonizing organization and thought, embodying a seamless fusion of movement and intellectual depth.</p>
              <p>The intricate connection between organizational structure and ideological framework is akin to the relationship between the body and soul. The body, in motion, is subservient to the spirit, and the dwelling place of the soul is the body. In this context, we can examine the interplay between organizational structure and ideological framework. The organizational structure accommodates those embracing inclusivity, while the ideological framework serves as a means of intellectual nourishment for integrated individuals.</p>
              <p>This manifesto serves as a concise and comprehensive guide, encapsulating guiding principles for every member affiliated with Hope Society Pakistan. It empowers individuals to understand and fulfill their responsibilities with excellence at every step. Hope Society Pakistan stands as a socio-cultural platform, providing valuable insights into its affairs and responsibilities. The manifesto will prove to be beneficial for you in comprehending the intricacies of its mission and responsibilities InshAllah.</p>
            </div>
            <p className="mt-6 text-lg font-bold text-yellow-300">Husayn Paras Naqvi</p>
          </motion.div>
        </div>
      </section>

      {/* 2. H.O.P.E objectives */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12"><h2 className="text-4xl font-bold tracking-tight mb-4">Our Objectives (H.O.P.E)</h2><p className="text-blue-200 text-lg">Four goals that guide every action of Hope Society Pakistan.</p></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { letter: 'H', title: 'Harmony', desc: 'Promote peace, unity, and social cohesion among individuals and communities.' },
              { letter: 'O', title: 'Opportunity', desc: 'Create opportunities for education, skill development, and socio-economic growth.' },
              { letter: 'P', title: 'Patriotism', desc: 'Strengthen love for Pakistan by reviving cultural heritage and national identity.' },
              { letter: 'E', title: 'Empowerment', desc: 'Empower youth, students, and women to become impactful contributors to society.' }
            ].map((item) => <Card key={item.letter} className="bg-blue-950 border-blue-800 h-full"><CardHeader><div className="flex items-center gap-4"><div className="h-12 w-12 rounded-full bg-yellow-400 text-blue-950 flex items-center justify-center font-bold text-2xl">{item.letter}</div><CardTitle className="text-xl text-white">{item.title}</CardTitle></div></CardHeader><CardContent><p className="text-blue-100">{item.desc}</p></CardContent></Card>)}
          </div>
        </div>
      </section>

      {/* Organizational Structure */}
      <section className="relative overflow-hidden bg-slate-50 py-20 text-blue-950 md:py-28">
        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-blue-950 via-yellow-400 to-blue-950" aria-hidden="true" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center"><p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-blue-700">How we are organized</p><h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Organizational Structure</h2><p className="mt-4 text-lg leading-relaxed text-gray-600">Three connected levels carry Hope Society’s work from national coordination to educational institutions.</p></div>
          <div className="relative mx-auto max-w-5xl"><div className="absolute bottom-10 left-8 top-10 hidden w-px bg-gradient-to-b from-blue-300 via-yellow-400 to-blue-300 md:block" aria-hidden="true"/><div className="space-y-5">
            {[
              { number: '01', title: 'Federal Level', subtitle: 'Federal Cabinet', icon: <Star className="h-6 w-6"/>, text: 'The Society’s central authority, headquartered in Islamabad, guides national work and oversees chapters and embassies. The cabinet consists of 10 members serving one-year terms.', tag: 'National coordination' },
              { number: '02', title: 'Chapter Level', subtitle: 'Chapter Cabinets', icon: <Building2 className="h-6 w-6"/>, text: 'Chapters serve major cities or regions, coordinate local programs, and supervise embassies in their area. Each cabinet consists of nine members serving one-year terms.', tag: 'City & regional work' },
              { number: '03', title: 'Embassy Level', subtitle: 'Institution Embassies', icon: <Landmark className="h-6 w-6"/>, text: 'Embassies carry out Society programs at educational institutions under their Chapter Cabinet. An embassy may be established where at least 10 active members are present; its cabinet consists of 10 members.', tag: 'Institutional programs' }
            ].map((level) => <article key={level.number} className="group relative grid gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-xl md:grid-cols-[4rem_4rem_1fr] md:items-center md:gap-6 md:p-8"><div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-950 text-lg font-black text-yellow-300 shadow-lg shadow-blue-950/20">{level.number}</div><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-blue-800">{level.icon}</div><div><div className="flex flex-wrap items-center gap-x-3 gap-y-2"><h3 className="text-2xl font-extrabold text-blue-950">{level.title}</h3><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-700">{level.tag}</span></div><p className="mt-1 font-semibold text-blue-700">{level.subtitle}</p><p className="mt-3 max-w-3xl leading-relaxed text-gray-600">{level.text}</p></div></article>)}
          </div></div>
        </div>
      </section>      <section className="bg-blue-950 py-20 text-white md:py-24"><div className="container mx-auto px-4 text-center md:px-6"><p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">Our vision</p><h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">Building an <span className="text-yellow-300">Ideal Society</span></h2></div></section>
      {/* 3. Wings */}
      <section className="py-24 bg-gray-50 text-blue-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center"><h2 className="text-4xl font-bold tracking-tight mb-4">Wings</h2><p className="text-gray-600 text-lg font-medium">Select a wing to see its clubs and activities.</p></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Art and Literature Wing', icon: <Palette className="h-7 w-7"/>, info: 'Creative and literary clubs that build artistic expression and cultural knowledge.', clubs: [
                { name: 'Art Club', details: 'Encourages painting, sketching, calligraphy, and visual arts. Organizes exhibitions, competitions, and awareness campaigns, promotes Pakistan’s cultural identity, and supports posters and publications.' },
                { name: 'Poster Club', details: 'Supports awareness campaigns and Society activities through creative poster design.' },
                { name: 'Music Club', details: 'Promotes cultural and musical activities through evenings, competitions, and workshops. Gives members space to showcase talent and uses music to spread optimism and peace.' },
                { name: 'Poetry Club', details: 'Encourages poetry writing and organizes mushairas, revival days, and competitions. Promotes cultural heritage and connections with poets and literary forums.' },
                { name: 'Writing & Reading Club', details: 'Encourages creative and critical writing, organizes competitions, book reviews, and literary days, contributes content to publications, and compiles the yearly newsletter.' }
              ] },
              { title: 'Administrative Wing', icon: <ShieldCheck className="h-7 w-7"/>, info: 'Administrative clubs support transparent operations, information sharing, publications, and community outreach.', clubs: [
                { name: 'Information Club', details: 'Maintains member and affiliate records, shares event updates, prepares official reports, and supports membership drives.' },
                { name: 'Publication Club', details: 'Publishes the annual Society newsletter and coordinates written material for Society publications.' },
                { name: 'Outreach Club', details: 'Connects with members and communities, shares Society initiatives, and supports membership drives.' },
                { name: 'Finance Club', details: 'Collects contributions and donations, organizes fundraising, maintains transparent financial records, prepares budgets, and works to secure event and monthly donors.' }
              ] },
              { title: 'Peace League', icon: <Users className="h-7 w-7"/>, info: 'Volunteer-led programs that promote peace, inclusion, and service.', clubs: [
                { name: 'Cultural Campaigns', details: 'Promotes peace, inclusivity, and interfaith harmony through campaigns and community activities.' },
                { name: 'Plantations', details: 'Community volunteering activity supporting environmental responsibility and care.' },
                { name: 'Orphanage Visits', details: 'Community service visits that encourage compassion and volunteer participation.' },
                { name: 'Volunteer Drive', details: 'Plans volunteer activities and supports volunteers’ progression from Change Maker to Peace Maker to Shaheen.' }
              ] },
              { title: 'Media Cell', icon: <Megaphone className="h-7 w-7"/>, info: 'Media work shares Society initiatives and protects its public image.', clubs: [
                { name: 'Graphic Design', details: 'Designs posters and promotional content for Society campaigns and events.' },
                { name: 'Video Editing', details: 'Produces and edits video content for campaigns and events.' },
                { name: 'Photography & Event Coverage', details: 'Covers Society events through photography, videography, and official updates.' }
              ] }
            ].map((wing) => <Card key={wing.title} className="h-full border-gray-200 shadow-sm transition-all hover:border-yellow-400 hover:shadow-lg">
              <button type="button" aria-expanded={openWing === wing.title} onClick={() => setOpenWing(openWing === wing.title ? null : wing.title)} className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-800"><CardHeader><div className="flex items-center gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">{wing.icon}</div><CardTitle className="flex-1 text-xl text-blue-950">{wing.title}</CardTitle><ChevronDown className={`transition-transform ${openWing === wing.title ? 'rotate-180' : ''}`}/></div></CardHeader></button>
              {openWing === wing.title && <CardContent><p className="mb-4 text-sm leading-relaxed text-gray-600">{wing.info}</p><div className="space-y-2">{wing.clubs.map((club) => <div key={club.name} className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50"><button type="button" aria-expanded={openClub === club.name} onClick={() => setOpenClub(openClub === club.name ? null : club.name)} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-bold text-blue-950 hover:bg-yellow-50"><span>{club.name}</span><ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${openClub === club.name ? 'rotate-180' : ''}`}/></button>{openClub === club.name && <p className="border-t border-gray-200 px-4 py-3 text-sm leading-relaxed text-gray-600">{club.details}</p>}</div>)}</div></CardContent>}
            </Card>)}
          </div>        </div>
      </section>

      <section className="bg-blue-950 py-20 text-white md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center"><p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">Guidance & governance</p><h2 className="text-4xl font-extrabold">Advisory Bodies</h2><p className="mt-4 text-lg text-blue-200">Meet the boards and forums guiding Hope Society Pakistan.</p></div>
          <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Link to="/board-of-advisors" className="group rounded-3xl border border-blue-800 bg-blue-900 p-6 transition hover:-translate-y-1 hover:border-yellow-400 hover:shadow-xl"><span className="text-xs font-bold uppercase tracking-widest text-yellow-300">Federal level</span><h3 className="mt-3 text-xl font-extrabold text-white">Board of Advisors</h3><p className="mt-3 text-sm leading-relaxed text-blue-100">Consultative guidance, professional advice, and election oversight.</p><span className="mt-6 inline-flex font-bold text-yellow-300">View details <ArrowRight size={18} className="ml-2"/></span></Link>
            <Link to="/board-of-directors" className="group rounded-3xl border border-blue-800 bg-blue-900 p-6 transition hover:-translate-y-1 hover:border-yellow-400 hover:shadow-xl"><span className="text-xs font-bold uppercase tracking-widest text-yellow-300">Federal level</span><h3 className="mt-3 text-xl font-extrabold text-white">Board of Directors</h3><p className="mt-3 text-sm leading-relaxed text-blue-100">Leadership, direction, and oversight for the Society.</p><span className="mt-6 inline-flex font-bold text-yellow-300">View details <ArrowRight size={18} className="ml-2"/></span></Link>
            <Link to="/expert-forum" className="group rounded-3xl border border-blue-800 bg-blue-900 p-6 transition hover:-translate-y-1 hover:border-yellow-400 hover:shadow-xl"><span className="text-xs font-bold uppercase tracking-widest text-yellow-300">Chapter level</span><h3 className="mt-3 text-xl font-extrabold text-white">Expert Forum</h3><p className="mt-3 text-sm leading-relaxed text-blue-100">Chapter-level expertise and guidance for local programs and leadership.</p><span className="mt-6 inline-flex font-bold text-yellow-300">View details <ArrowRight size={18} className="ml-2"/></span></Link>
            <Link to="/alumni-forum" className="group rounded-3xl border border-blue-800 bg-blue-900 p-6 transition hover:-translate-y-1 hover:border-yellow-400 hover:shadow-xl"><span className="text-xs font-bold uppercase tracking-widest text-yellow-300">Community</span><h3 className="mt-3 text-xl font-extrabold text-white">Alumni Forum</h3><p className="mt-3 text-sm leading-relaxed text-blue-100">A place for alumni to stay connected and support the next generation.</p><span className="mt-6 inline-flex font-bold text-yellow-300">View details <ArrowRight size={18} className="ml-2"/></span></Link>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-20 text-white md:py-28">
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border-[28px] border-yellow-300/10" aria-hidden="true"/><div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full border-[30px] border-blue-300/10" aria-hidden="true"/>
        <div className="container relative z-10 mx-auto px-4 md:px-6"><div className="mx-auto mb-12 max-w-3xl text-center"><p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">Read & discover</p><h2 className="text-4xl font-extrabold md:text-5xl">Our Publications</h2><p className="mt-4 text-lg text-blue-100">Stories, updates, and creative work from Hope Society Pakistan.</p></div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <Link to="/e-newsletters" className="group rounded-3xl border border-blue-700 bg-blue-900/70 p-8 shadow-xl backdrop-blur transition hover:-translate-y-1 hover:border-yellow-300 hover:bg-blue-900"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-300 text-blue-950"><Newspaper className="h-7 w-7"/></span><p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-yellow-300">Regular updates</p><h3 className="mt-2 text-3xl font-extrabold">E-Newsletters</h3><p className="mt-3 leading-relaxed text-blue-100">News, initiatives, and highlights from our chapters and community.</p><span className="mt-7 inline-flex items-center font-bold text-yellow-300">Read newsletters <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"/></span></Link>
            <Link to="/e-magazine" className="group rounded-3xl border border-blue-700 bg-blue-900/70 p-8 shadow-xl backdrop-blur transition hover:-translate-y-1 hover:border-yellow-300 hover:bg-blue-900"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-300 text-blue-950"><BookOpen className="h-7 w-7"/></span><p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-yellow-300">Ideas & creativity</p><h3 className="mt-2 text-3xl font-extrabold">E-Magazine</h3><p className="mt-3 leading-relaxed text-blue-100">Writing, art, and perspectives from the Hope Society community.</p><span className="mt-7 inline-flex items-center font-bold text-yellow-300">Explore the magazine <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"/></span></Link>
          </div>
        </div>
      </section>
      <section id="events" className="scroll-mt-24 bg-white py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">From the Hope Society Manifesto</p>
            <h2 className="text-4xl font-extrabold tracking-tight text-blue-950">Our Main Events</h2>
            <p className="mt-4 text-lg text-gray-600">Regular gatherings bring members together to plan, review progress, elect leaders, and serve their communities.</p>
          </div>
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { cadence: 'Every year · 9 November', title: 'Iqbal Festival', detail: 'A literary celebration of Allama Iqbal’s life and work, with poetry recitations, talks, and activities that bring his ideas to young readers.' },
              { cadence: 'Every year · 20 Safar', title: 'Hussain The Global Hope', detail: 'A remembrance and learning programme reflecting on Imam Hussain’s legacy of courage, justice, dignity, and service to humanity.' },
              { cadence: 'Three times a year', title: 'Executive Assembly Summits', detail: 'Physical summits held every four months for future planning, program review, and approval of the Federal Cabinet’s quarterly plan. They bring leadership together to assess progress and coordinate the Society’s work.' },
              { cadence: 'Once a year', title: 'Federal Symposium', detail: 'A national gathering organized by the Federal Cabinet to review the Society’s direction, share work from across its chapters, and elect the Federal President under Board of Directors supervision.' },
              { cadence: 'Once a year', title: 'Chapter Symposiums', detail: 'Each Chapter holds an annual gathering to review local work, plan upcoming activities, and elect its Chapter President, with Federal representatives participating.' },
              { cadence: 'At least quarterly', title: 'Cabinet Meetings', detail: 'Chief Coordinators hold monthly virtual conferences and organize physical cabinet meetings at least once every quarter to review responsibilities, share updates, and keep programs on track.' },
            ].map((event, index) => (
              <motion.article key={event.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: index * 0.08 }} className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm transition hover:border-yellow-400 hover:shadow-lg">
                <span className="inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-900">{event.cadence}</span>
                <h3 className="mt-5 text-xl font-extrabold text-blue-950">{event.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{event.detail}</p>
              </motion.article>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-4xl text-center text-sm text-gray-500">Other manifesto-led activities include volunteer drives, peace-building workshops, literary events, mushairas, competitions, and awareness campaigns.</p>
        </div>
      </section>

      <section className="bg-yellow-400 py-20 text-blue-950 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-800">Across Pakistan</p>
            <h2 className="text-4xl font-extrabold">Our Chapters</h2>
            <p className="mt-4 text-lg text-blue-900">Connect with Hope Society chapters and local youth initiatives.</p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
            {['Islamabad', 'Lahore', 'Quetta', 'Jhang', 'Attock', 'Skardu', 'Gilgit'].map((chapter) => (
              <div key={chapter} className="rounded-2xl border border-blue-950/10 bg-white px-4 py-5 text-center text-lg font-extrabold shadow-sm sm:text-xl">{chapter} Chapter</div>
            ))}
          </div>
        </div>
      </section>

      <section id="join-us" className="scroll-mt-24 py-24 bg-blue-950 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Become a Hopian</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-12 leading-relaxed">
            Progress through our volunteer stages and become a change agent in your institution.
          </p>

          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 mb-12">
            {[
              { n: '1', label: 'Change Maker', desc: 'Entry-level volunteer. Assist in events, drives and learn leadership.', drive: 'Drive: February', filled: false },
              { n: '2', label: 'Peace Maker',  desc: 'Lead peace-building & harmony initiatives. Organize workshops & campaigns.', drive: 'Drive: July', filled: false },
              { n: '3', label: 'Shaheen',      desc: 'Highest stage. Role model of courage, resilience & leadership for Pakistan.', drive: 'Drive: October', filled: true }
            ].map((stage, i) => (
              <React.Fragment key={i}>
                <div className="flex flex-col items-center">
                  <div className={`h-16 w-16 rounded-full flex items-center justify-center text-xl font-bold mb-3 ${stage.filled ? 'bg-yellow-400 text-blue-950 shadow-lg shadow-yellow-400/30' : 'border-2 border-yellow-400 text-yellow-400'}`}>
                    {stage.n}
                  </div>
                  <h4 className={`text-lg font-semibold ${stage.filled ? 'text-yellow-400' : ''}`}>{stage.label}</h4>
                  <p className="text-sm text-blue-300 mt-1 max-w-[200px]">{stage.desc}</p>
                  <span className="mt-2 text-xs bg-blue-800 text-yellow-300 px-3 py-1 rounded-full">{stage.drive}</span>
                </div>
                {i < 2 && <div className="hidden md:block w-16 h-px bg-yellow-400/40"></div>}
              </React.Fragment>
            ))}
          </div>

          <Button size="lg" className="bg-yellow-400 text-blue-950 hover:bg-yellow-300 text-lg px-8 font-bold">
           <a href="https://docs.google.com/forms/d/e/1FAIpQLSdWHjsfngS57LgM74BVtANUVmjBQT8xoMKeqSzB5NY7c68rBg/viewform?usp=header">Register as a Volunteer</a> 
          </Button>
        </div>
      </section>
    </div>
  );
};
