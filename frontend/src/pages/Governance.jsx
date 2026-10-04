import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle, ShieldCheck, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

const governanceDetails = {
  directors: {
    title: 'Board of Directors',
    eyebrow: 'Federal level · Leadership body',
    intro: 'The Board of Directors provides leadership and oversight for Hope Society Pakistan.',
    theme: 'bg-blue-950 text-white',
    cards: [
      { title: 'Leadership', icon: Users, text: 'Guides the Society’s direction and supports coordination across its organizational levels.' },
      { title: 'Oversight', icon: ShieldCheck, text: 'Reviews the Society’s work and supports accountable implementation of its mission.' },
    ],
  },
  alumni: {
    title: 'Alumni Forum',
    eyebrow: 'Community · Alumni network',
    intro: 'The Alumni Forum keeps Hope Society alumni connected and involved in supporting the next generation.',
    theme: 'bg-blue-950 text-white',
    cards: [
      { title: 'Stay connected', icon: Users, text: 'A place for alumni to maintain relationships with one another and the Society.' },
      { title: 'Support new members', icon: Award, text: 'Alumni can share experience, mentorship, and encouragement with current members.' },
    ],
  },  advisors: {
    title: 'Board of Advisors',
    eyebrow: 'Federal level · Consultative body',
    intro: 'The Board provides guidance and expertise in alignment with Hope Society Pakistan’s ideology and Code of Conduct.',
    theme: 'bg-blue-950 text-white',
    cards: [
      { title: 'Composition', icon: Users, text: 'The Board has 9 to 11 members: 5 permanent members and temporary members serving two-year terms. Members are recognized experts in their fields whose values are compatible with the Society’s philosophy and objectives.' },
      { title: 'Meetings', icon: Award, text: 'The Board convenes for at least three physical meetings each year.' },
      { title: 'Presidential interviews', icon: CheckCircle, text: 'The Board interviews eligible candidates for Society President and prepares a shortlist of recommended names.' },
      { title: 'Election oversight', icon: ShieldCheck, text: 'It supervises elections and forwards its shortlist to the Electoral Board for the final decision.' },
      { title: 'Policy advice', icon: CheckCircle, text: 'When required, it provides professional advice to strengthen organizational policies and programs.' },
      { title: 'Manifesto interpretation', icon: Award, text: 'The Board is consulted on constitutional matters; the Manifesto gives its decision final authority in interpretation disputes.' },
    ],
  },
  expert: {
    title: 'Expert Forum',
    eyebrow: 'Chapter level · Consultative body',
    intro: 'The Chapter Expert Forum offers guidance and expertise in line with the Society’s vision, objectives, and Code of Conduct.',
    theme: 'bg-yellow-400 text-blue-950',
    cards: [
      { title: 'Composition', icon: Users, text: 'The Forum has 13 to 15 members: 5 permanent members and temporary members serving two-year terms. Members are selected for recognized expertise and capability.' },
      { title: 'Meetings', icon: Award, text: 'The Forum convenes at least three physical meetings each year at the Chapter headquarters.' },
      { title: 'Chapter President interviews', icon: CheckCircle, text: 'The Forum interviews eligible candidates for Chapter President and prepares a shortlist of recommended names.' },
      { title: 'Election process', icon: ShieldCheck, text: 'It forwards the shortlist to the Federal Cabinet or Electoral Board for the final decision and oversees candidate eligibility at Chapter level.' },
      { title: 'Chapter guidance', icon: CheckCircle, text: 'It advises the Chapter Cabinet on organizational policies, programs, and institutional engagement.' },
      { title: 'Federal Board pathway', icon: Users, text: 'Expert Forum members may also be considered for inclusion in the Federal Board of Advisors.' },
    ],
  },
};

export const Governance = ({ type }) => {
  const details = governanceDetails[type] || governanceDetails.advisors;
  const dark = type === 'advisors';

  return (
    <main className={`min-h-[70vh] ${details.theme}`}>
      <section className="px-4 py-16 text-center md:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl">
          <p className={`mb-3 text-sm font-bold uppercase tracking-[0.2em] ${dark ? 'text-yellow-300' : 'text-blue-800'}`}>{details.eyebrow}</p>
          <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">{details.title}</h1>
          <p className={`mx-auto mt-5 max-w-2xl text-lg leading-relaxed ${dark ? 'text-blue-100' : 'text-blue-900'}`}>{details.intro}</p>
        </motion.div>
      </section>
      <section className="container mx-auto max-w-7xl px-4 pb-16 md:px-6 md:pb-20">
        {type === 'advisors' && <div className="mb-8 rounded-3xl border border-blue-800 bg-blue-900 p-6"><div className="flex flex-col items-center gap-5 sm:flex-row"><img src="/board-of-advisors/muhammad-habeel.jpeg" alt="Muhammad Habeel" className="h-40 w-40 rounded-2xl object-cover object-top"/><div><p className="text-2xl font-extrabold text-white">Muhammad Habeel</p><p className="mt-1 text-blue-200">Member of the Board of Advisors</p></div></div></div>}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {details.cards.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
                <Card className={`h-full border ${dark ? 'border-blue-800 bg-blue-900' : 'border-yellow-200 bg-white'} transition hover:-translate-y-1 hover:shadow-xl`}>
                  <CardHeader>
                    {item.image ? <img src={item.image} alt={item.name} className="mb-3 h-24 w-24 rounded-2xl object-cover object-top" /> : <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-blue-950"><Icon size={23} /></div>}
                    {item.name && <p className={`mb-2 font-bold ${dark ? 'text-yellow-300' : 'text-blue-800'}`}>{item.name}</p>}
                    <CardTitle className={dark ? 'text-white' : 'text-blue-950'}>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent><p className={`leading-relaxed ${dark ? 'text-blue-100' : 'text-gray-600'}`}>{item.text}</p></CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
