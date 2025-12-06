import { motion } from 'framer-motion';
import { Target, Lightbulb, Shield, Users, Zap, Trophy } from 'lucide-react';

const values = [
  {
    title: "Integrity",
    desc: "Operating with honesty and transparency in all interactions.",
    icon: Shield,
    color: "text-intelli-blue",
    bg: "bg-intelli-blue/10"
  },
  {
    title: "Innovation",
    desc: "Embracing creativity and cutting-edge solutions to solve complex problems.",
    icon: Lightbulb,
    color: "text-intelli-green-dark",
    bg: "bg-intelli-green/20"
  },
  {
    title: "Client-Centric",
    desc: "Prioritizing clients' success, which guides every decision we make.",
    icon: Users,
    color: "text-purple-600",
    bg: "bg-purple-100"
  },
  {
    title: "Excellence",
    desc: "Committed to delivering the highest quality of service and expertise.",
    icon: Trophy,
    color: "text-orange-600",
    bg: "bg-orange-100"
  }
];

const leaders = [
  {
    name: "Andalla Talluri",
    role: "CEO & Lead Strategist",
    initials: "AT"
  },
  {
    name: "Tirupathi Mandala",
    role: "CTO & Application Architect",
    initials: "TM"
  }
];

export const About = () => {
  return (
    <section id="about" className="py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">About The Intelli</h2>
            <div className="h-1 w-20 bg-intelli-blue mb-8 rounded-full" />
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Founded in 2023 by a team of experienced IT professionals, <span className="font-semibold text-intelli-blue">The Intelli</span> was born from a shared vision: to provide businesses with transformative technology solutions that are not only innovative but also practical and results-driven.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              We identified a need for an IT consulting firm that combines deep technical expertise with a genuine commitment to understanding and solving client challenges. Our journey has been characterized by continuous learning, adaptation, and a relentless pursuit of excellence.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Abstract decorative element representing 'connection/structure' */}
            <div className="absolute inset-0 bg-gradient-to-tr from-intelli-blue/20 to-intelli-green/20 rounded-2xl transform rotate-3" />
            <div className="relative bg-white p-8 rounded-2xl border border-gray-100 shadow-xl">
               <div className="space-y-8">
                 <div className="flex items-start gap-4">
                   <div className="p-3 bg-intelli-blue/10 rounded-lg">
                     <Target className="w-8 h-8 text-intelli-blue" />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
                     <p className="text-gray-600">To empower businesses with strategic IT solutions that drive innovation, enhance efficiency, and foster sustainable growth. We strive to be a trusted advisor, delivering exceptional value and measurable results.</p>
                   </div>
                 </div>
                 
                 <div className="flex items-start gap-4">
                   <div className="p-3 bg-intelli-green/20 rounded-lg">
                     <Zap className="w-8 h-8 text-intelli-green-dark" />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h3>
                     <p className="text-gray-600">To be a leading IT consulting firm recognized for its expertise, integrity, and commitment to client success. We envision a future where technology seamlessly integrates with business strategy.</p>
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
            <p className="text-gray-500 mt-4">The principles that guide our every action</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100 text-center"
              >
                <div className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-4 ${val.bg} ${val.color}`}>
                  <val.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{val.title}</h3>
                <p className="text-gray-600 text-sm">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leadership */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Leadership Team</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            {leaders.map((leader, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-full max-w-xs bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:border-intelli-blue transition-colors group"
              >
                <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center text-2xl font-bold text-gray-400 mb-4 group-hover:bg-intelli-blue group-hover:text-white transition-colors">
                  {leader.initials}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{leader.name}</h3>
                <p className="text-intelli-blue font-medium">{leader.role}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
