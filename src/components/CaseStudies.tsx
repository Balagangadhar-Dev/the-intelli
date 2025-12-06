import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, ShieldCheck, Activity } from 'lucide-react';

const studies = [
  {
    id: 1,
    client: "Global Retail Chain",
    title: "Cloud Migration & Infrastructure Optimization",
    category: "Cloud Solutions",
    desc: "Migrated legacy on-premise systems to a hybrid cloud environment, resulting in a 40% reduction in operational costs and 99.99% uptime during peak seasons.",
    result: "40% Cost Reduction",
    icon: TrendingUp,
    color: "text-intelli-blue",
    bg: "bg-intelli-blue/10"
  },
  {
    id: 2,
    client: "Leading FinTech Firm",
    title: "AI-Driven Fraud Detection System",
    category: "Artificial Intelligence",
    desc: "Implemented a real-time machine learning pipeline to detect anomalous transaction patterns, preventing $10M+ in potential fraud losses annually.",
    result: "$10M+ Saved",
    icon: ShieldCheck,
    color: "text-intelli-green-dark",
    bg: "bg-intelli-green/20"
  },
  {
    id: 3,
    client: "Healthcare Provider",
    title: "Patient Care Predictive Analytics",
    category: "Data Analytics",
    desc: "Built a centralized data warehouse and BI dashboards to predict patient admission rates, optimizing staff allocation and reducing wait times by 35%.",
    result: "35% Efficiency Boost",
    icon: Activity,
    color: "text-purple-600",
    bg: "bg-purple-100"
  }
];

export const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Success Stories</h2>
          <div className="h-1 w-20 bg-intelli-blue mx-auto rounded-full mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            See how we've helped organizations across industries transform their operations and achieve measurable growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {studies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Top Category Strip */}
              <div className={`h-2 w-full ${study.color.replace('text-', 'bg-')}`} />
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${study.bg} ${study.color}`}>
                    {study.category}
                  </span>
                  <study.icon className={`w-6 h-6 ${study.color}`} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{study.title}</h3>
                <p className="text-sm text-gray-500 font-medium mb-4">{study.client}</p>
                <p className="text-gray-600 leading-relaxed mb-6 flex-1">
                  {study.desc}
                </p>

                <div className="mt-auto pt-6 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-bold">Key Result</p>
                      <p className={`text-lg font-bold ${study.color}`}>{study.result}</p>
                    </div>
                  </div>
                  
                  <button className="w-full py-3 rounded-lg border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 hover:text-intelli-blue transition-colors flex items-center justify-center gap-2 group-hover:border-intelli-blue/30">
                    View Case Study
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
