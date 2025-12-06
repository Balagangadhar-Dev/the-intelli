import { motion } from 'framer-motion';
import { Cloud, Brain, Database, CheckCircle2, Compass } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Cloud Solutions & Strategy',
    icon: Cloud,
    description: 'Harness the power of the cloud with our expert guidance. We help you develop and implement robust cloud strategies that align with your business goals, offering services from cloud migration and management to optimizing cloud infrastructure.',
    color: 'text-intelli-blue',
    border: 'hover:border-intelli-blue',
    bg: 'hover:bg-intelli-blue/5',
    iconBg: 'bg-intelli-blue/10'
  },
  {
    id: 2,
    title: 'Artificial Intelligence',
    icon: Brain,
    description: 'Unlock the transformative potential of AI. We offer comprehensive services driving innovation, efficiency, and growth through generative models, ethical considerations, and industry-specific AI implementation.',
    color: 'text-intelli-green-dark',
    border: 'hover:border-intelli-green-dark',
    bg: 'hover:bg-intelli-green/10',
    iconBg: 'bg-intelli-green/20'
  },
  {
    id: 3,
    title: 'Data Analytics & BI',
    icon: Database,
    description: 'Transform raw data into actionable intelligence. We help you implement robust data analytics and BI solutions to gain valuable insights, improve decision-making, and identify new growth opportunities.',
    color: 'text-purple-600',
    border: 'hover:border-purple-600',
    bg: 'hover:bg-purple-50',
    iconBg: 'bg-purple-100'
  },
  {
    id: 4,
    title: 'IT Strategy & Planning',
    icon: Compass,
    description: 'Align your technology initiatives with your overarching business objectives. We provide expert IT strategy consulting, including digital transformation roadmaps, IT governance frameworks, and technology assessments.',
    color: 'text-orange-600',
    border: 'hover:border-orange-600',
    bg: 'hover:bg-orange-50',
    iconBg: 'bg-orange-100'
  }
];

const reasons = [
  { title: "Expert Guidance", desc: "Leverage our deep industry knowledge and technical expertise to navigate complex challenges." },
  { title: "Tailored Solutions", desc: "We develop customized strategies and solutions that align perfectly with your unique business needs." },
  { title: "Measurable Results", desc: "Our focus is on delivering tangible outcomes that improve efficiency, reduce costs, and drive innovation." }
];

export const Services = () => {
  return (
    <section id="services" className="py-24 px-4 relative z-10 bg-subtle-gray">
      <div className="max-w-7xl mx-auto">
        
        {/* Introduction / Why Us */}
        <div className="mb-24">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-16"
           >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Why Partner with The Intelli?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We are more than just consultants; we are your trusted technology partners dedicated to your success with our intelligence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reasons.map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white p-8 rounded-xl border-l-4 border-intelli-blue shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="text-intelli-green-dark w-6 h-6" />
                  <h3 className="text-xl font-bold text-gray-900">{reason.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Services */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Our Core Services</h2>
          <div className="h-1 w-20 bg-intelli-green mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`group relative p-8 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-500 ${service.border} ${service.bg}`}
            >
              <div className={`mb-6 p-4 rounded-xl w-fit ${service.iconBg} ${service.color}`}>
                <service.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:translate-x-2 transition-transform">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
