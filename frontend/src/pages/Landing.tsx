import React from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronRight, Package, Truck, ShieldCheck, BarChart3, Factory, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-surface to-surface z-0" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-[100px] z-0 animate-pulse-slow" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-[100px] z-0 animate-float" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-6 uppercase tracking-wider">
                Industry 4.0 Enabled
              </span>
              <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-white leading-[1.1] mb-6">
                Source Industrial <br />
                <span className="text-primary italic">Parts at Scale.</span>
              </h1>
              <p className="text-lg text-surface-400 mb-10 max-w-lg leading-relaxed">
                The world's most advanced B2B marketplace for MRO parts. 2.4M+ SKUs, vetted suppliers, and precision logistics.
              </p>

              <div className="relative max-w-xl mb-12">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Enter part number, SKU, or category..."
                  className="w-full bg-surface-50 border-surface-200 rounded-xl pl-12 pr-32 py-4 text-white placeholder-surface-400 focus:border-primary focus:ring-1 focus:ring-primary/20"
                />
                <button className="absolute right-2 top-2 bottom-2 px-6 bg-primary text-white rounded-lg font-medium hover:bg-primary-600 transition-colors">
                  Search
                </button>
              </div>

              <div className="flex items-center gap-10">
                <div>
                  <div className="text-2xl font-bold text-white">2.4M+</div>
                  <div className="text-sm text-surface-400">Total SKUs</div>
                </div>
                <div className="w-px h-10 bg-surface-200" />
                <div>
                  <div className="text-2xl font-bold text-white">12K+</div>
                  <div className="text-sm text-surface-400">Suppliers</div>
                </div>
                <div className="w-px h-10 bg-surface-200" />
                <div>
                  <div className="text-2xl font-bold text-white">48hr</div>
                  <div className="text-sm text-surface-400">Avg Delivery</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 glass border border-surface-200 rounded-3xl p-8 overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                      <Package className="text-primary w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-white font-bold">Latest RFQ</div>
                      <div className="text-xs text-surface-400">Submitted 2m ago</div>
                    </div>
                  </div>
                  <div className="badge badge-info">Processing</div>
                </div>
                <div className="space-y-4 mb-8">
                  <div className="p-4 bg-surface-50 rounded-xl border border-surface-200">
                    <div className="text-xs text-surface-400 mb-1">Item Requested</div>
                    <div className="text-sm font-medium">SKF Explorer spherical roller bearing 22210 E</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-surface-50 rounded-xl border border-surface-200">
                      <div className="text-xs text-surface-400 mb-1">Quantity</div>
                      <div className="text-sm font-medium">50 Units</div>
                    </div>
                    <div className="p-4 bg-surface-50 rounded-xl border border-surface-200">
                      <div className="text-xs text-surface-400 mb-1">Target Price</div>
                      <div className="text-sm font-medium">$42.50/ea</div>
                    </div>
                  </div>
                </div>
                <div className="btn btn-primary w-full">View Details</div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -left-10 w-32 h-32 border-l border-t border-primary/30 rounded-tl-3xl z-0" />
              <div className="absolute -bottom-10 -right-10 w-32 h-32 border-r border-b border-primary/30 rounded-br-3xl z-0" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-surface border-y border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-white mb-4">Marketplace Capabilities</h2>
            <p className="text-surface-400 max-w-2xl mx-auto">Everything you need to manage complex industrial procurement at scale.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Search, title: 'Part Search', desc: 'Powerful search engine indexed across 2.4 million parts with deep filtering.' },
              { icon: Factory, title: 'Supplier Catalog', desc: 'Direct access to verified manufacturers and authorized distributors.' },
              { icon: ShoppingCart, title: 'Bulk Orders', desc: 'Simplified bulk ordering with volume discounts and logistics planning.' },
              { icon: ClipboardList, title: 'Precision RFQ', desc: 'Custom RFQ wizard with technical spec validation and multi-quote comparison.' },
              { icon: ShieldCheck, title: 'Compliance', desc: 'Full certification tracking (ISO, ASTM, OSHA) for all parts and suppliers.' },
              { icon: BarChart3, title: 'Analytics', desc: 'Procurement insights, price trends, and supplier performance metrics.' }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 bg-surface-50 rounded-2xl border border-surface-200 card-hover">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-display">{feature.title}</h3>
                <p className="text-sm text-surface-400 leading-relaxed mb-6">{feature.desc}</p>
                <Link to="/parts" className="text-primary text-sm font-medium inline-flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="glass border border-surface-200 rounded-[32px] p-12 text-center">
            <h2 className="text-4xl font-display font-bold text-white mb-6">Ready to streamline your procurement?</h2>
            <p className="text-surface-400 mb-10 max-w-xl mx-auto">Join 500+ industrial companies using MRODirect to source parts efficiently.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register" className="btn btn-primary px-8 py-4 text-lg">Create Buyer Account</Link>
              <Link to="/suppliers" className="btn btn-secondary px-8 py-4 text-lg">Become a Supplier</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
