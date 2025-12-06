import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: "The Future of Generative AI in Enterprise",
    excerpt: "Explore how Large Language Models are reshaping business operations, from automated customer support to code generation.",
    date: "Oct 12, 2023",
    readTime: "5 min read",
    image: "/images/blog/ai.jpg",
    tag: "AI Innovation"
  },
  {
    id: 2,
    title: "5 Strategies for Seamless Cloud Migration",
    excerpt: "Moving to the cloud doesn't have to be chaotic. Learn our proven 5-step framework for a zero-downtime transition.",
    date: "Sep 28, 2023",
    readTime: "7 min read",
    image: "/images/blog/cloud.jpg",
    tag: "Cloud"
  },
  {
    id: 3,
    title: "Unlocking Value from Unstructured Data",
    excerpt: "80% of enterprise data is unstructured. Discover how modern BI tools can turn documents and emails into strategic assets.",
    date: "Sep 15, 2023",
    readTime: "6 min read",
    image: "/images/blog/data.jpg",
    tag: "Data Analytics"
  }
];

export const Blog = () => {
  return (
    <section id="blog" className="py-24 px-4 bg-subtle-gray">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Latest Insights</h2>
            <div className="h-1 w-20 bg-intelli-green mb-6 rounded-full" />
            <p className="text-gray-600 text-lg">
              Expert perspectives on technology trends, digital strategy, and innovation.
            </p>
          </div>
          <button className="text-intelli-blue font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Articles <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-intelli-blue uppercase tracking-wide shadow-sm">
                  {post.tag}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-intelli-blue transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-100">
                  <span className="text-intelli-blue font-semibold text-sm group-hover:underline cursor-pointer">
                    Read Article
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
