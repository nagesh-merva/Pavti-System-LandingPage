import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ScrollText, 
  PieChart, 
  UserCog, 
  PackageOpen, 
  Download,
  Menu,
  X,
  Mail,
  Phone,
  Users,
  Heart,
  Star,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Shield,
  Coins,
  FileText,
  Gift
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const features = [
    {
      icon: ScrollText,
      title: "Pavti Creation & Printing",
      description: "Generate beautiful donation receipts instantly with traditional temple formatting and modern convenience."
    },
    {
      icon: PieChart,
      title: "Analytics Dashboard",
      description: "Track daily totals, donor insights, and donation patterns with comprehensive reporting tools."
    },
    {
      icon: UserCog,
      title: "Role-Based Access",
      description: "Secure admin, staff, and owner permissions ensuring proper access control and accountability."
    },
    {
      icon: PackageOpen,
      title: "Multiple Donation Types",
      description: "Support for cash, gold, food offerings, supplies, and various forms of devotional contributions."
    },
    {
      icon: Download,
      title: "Excel Export",
      description: "Export comprehensive reports for accounting and temple management with one-click simplicity."
    },
    {
      icon: BarChart3,
      title: "Financial Insights",
      description: "Understand donation trends, peak times, and donor behavior to better serve your community."
    }
  ];

  const testimonials = [
    {
      name: "Pandit Ramesh Sharma",
      role: "Head Priest, Lakshmi Temple",
      content: "This system has transformed how we manage donations. The traditional look feels respectful while the technology makes everything so much easier.",
      rating: 5
    },
    {
      name: "Mrs. Kavita Patel",
      role: "Temple Treasurer",
      content: "Finally, a solution that understands our cultural needs. The receipt printing is beautiful and our accounting is now completely organized.",
      rating: 5
    },
    {
      name: "Trustee Suresh Kumar",
      role: "Temple Management Committee",
      content: "The analytics help us understand our community better. We can see donation patterns and plan temple activities more effectively.",
      rating: 5
    }
  ];

  const pricingTiers = [
    {
      name: "Temple Basic",
      price: "₹999",
      period: "/month",
      description: "Perfect for small temples and community centers",
      features: [
        "Unlimited receipts ",
        "Basic analytics dashboard",
        "staff accounts",
        "Standard receipt templates",
        "Excel export unlimited",
        "Custom branding",
        "Email support"
      ],
      popular: false
    },
    {
      name: "Temple Pro",
      price: "₹1,999",
      period: "/month",
      description: "Ideal for medium-sized temples with regular activities",
      features: [
        "Up to 2,000 receipts/month",
        "Advanced analytics & insights",
        "5 staff accounts",
        "Custom receipt templates",
        "Priority support",
        "Excel export unlimited"
      ],
      popular: true
    },
    {
      name: "Temple Premium",
      price: "₹3,999",
      period: "/month",
      description: "For large temples and temple complexes",
      features: [
        "Unlimited receipts",
        "Full analytics suite",
        "Unlimited staff accounts",
        "Custom branding",
        "24/7 phone support",
        "Advanced reporting",
        "Multi-location support"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-amber-50">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F97316' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Navigation */}
      <motion.nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrollY > 50 
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-orange-200' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <img src="/favicon.ico" className="w-full h-full" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                || श्री ||
              </span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['Features', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 hover:text-orange-600 font-medium transition-colors duration-200"
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {item}
                </motion.a>
              ))}
              <motion.a
              href="mailto:crob0008@gmail.com?subject=Request%20for%20Access%20to%20Temple%20Pavti%20System&body=Namaste,%0A%0AI would like to request access to the Temple Pavti System for our temple. Please share the onboarding steps and any required details.%0A%0AThank you.%0A%0ARegards,%0A[Your Name]" 
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-shadow duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Request Access
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div
              className="md:hidden mt-4 bg-white rounded-lg shadow-lg p-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {['Features', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block py-2 text-gray-700 hover:text-orange-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a 
                href="mailto:crob0008@gmail.com?subject=Request%20for%20Access%20to%20Temple%20Pavti%20System&body=Namaste,%0A%0AI would like to request access to the Temple Pavti System for our temple. Please share the onboarding steps and any required details.%0A%0AThank you.%0A%0ARegards,%0A[Your Name]" 
                className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-full text-center"
              >
                Request Access
              </a>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.h1
              className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-red-500 to-orange-700 bg-clip-text text-transparent leading-tight"
              variants={fadeInUp}
            >
              Digitizing Devotion:<br />Temple Pavti Made Simple
            </motion.h1>
            
            <motion.p
              className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed"
              variants={fadeInUp}
            >
              Create, print, and manage donation receipts with ease. Track cash, online, and in-kind offerings. 
              Empower your temple with modern tools rooted in tradition.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={fadeInUp}
            >
              <motion.button
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Access Now
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button
              id="demo"
                className="border-2 border-orange-500 text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-50 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Demo
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Hero Image/Mockup */}
          <motion.div
            className="mt-16 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl p-8 shadow-2xl border-2 border-orange-200">
                <img src="/pavti.png" className="w-full aspect-video rounded-xl shadow-lg" />
                {/* <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Heart className="w-6 h-6 text-orange-500" />
                      <span className="font-semibold text-gray-800">Temple Pavti Dashboard</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-orange-50 p-4 rounded-lg text-center">
                      <Coins className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-800">₹45,280</div>
                      <div className="text-sm text-gray-600">Today's Collection</div>
                    </div>
                    <div className="bg-red-50 p-4 rounded-lg text-center">
                      <Users className="w-8 h-8 text-red-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-800">127</div>
                      <div className="text-sm text-gray-600">Devotees</div>
                    </div>
                    <div className="bg-amber-50 p-4 rounded-lg text-center">
                      <FileText className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-800">89</div>
                      <div className="text-sm text-gray-600">Receipts</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Ram Kumar Sharma - Cash</span>
                      <span className="font-semibold text-green-600">₹1,100</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Sita Devi - Gold Offering</span>
                      <span className="font-semibold text-yellow-600">2.5g</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Lakshmi Temple Trust - Online</span>
                      <span className="font-semibold text-blue-600">₹5,000</span>
                    </div>
                  </div>
                </div> */}
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-orange-300 rounded-full opacity-60"></div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-red-300 rounded-full opacity-60"></div>
              <div className="absolute top-1/2 -right-8 w-6 h-6 bg-amber-300 rounded-full opacity-60"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Features Overview
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Modern technology meets traditional values. Our comprehensive platform serves temples 
              of all sizes with culturally appropriate solutions.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            variants={staggerContainer}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-orange-200"
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Visual Showcase */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Beautiful Interface
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Designed with respect for tradition and optimized for modern temple operations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl p-6 border-2 border-orange-200">
                <div className="bg-white rounded-xl p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                      <ScrollText className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">Receipt Generation</h3>
                      <p className="text-gray-600">Create beautiful pavti instantly</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Devotee Name</span>
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Donation Amount</span>
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Purpose & Blessings</span>
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-red-100 to-amber-100 rounded-2xl p-6 border-2 border-red-200">
                <div className="bg-white rounded-xl p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-amber-500 rounded-full flex items-center justify-center">
                      <PieChart className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">Analytics Dashboard</h3>
                      <p className="text-gray-600">Comprehensive insights</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">₹1.2L</div>
                      <div className="text-sm text-gray-600">This Month</div>
                    </div>
                    <div className="text-center p-3 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">340</div>
                      <div className="text-sm text-gray-600">Devotees</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 px-4 bg-gradient-to-r from-red-50 to-orange-50">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Testimonials
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by temples across India for managing devotional contributions with dignity and efficiency.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            variants={staggerContainer}
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-800">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Simple, Affordable Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              One-time purchase for complete temple donation management. No monthly fees, no hidden costs.
            </p>
          </motion.div>

          <motion.div
            className="flex justify-center"
            initial="initial"
            whileInView="animate"
            variants={staggerContainer}
            viewport={{ once: true }}
          >
            <motion.div
              className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-orange-500 max-w-lg w-full"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Complete Solution
                </span>
              </div>
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Temple Complete Software</h3>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-bold text-orange-600">5001</span>
                  <span className="text-gray-600 text-lg">Lifetime</span>
                </div>
                <p className="text-gray-600 mt-2">Perfect for small temples and community centers</p>
              </div>

              <ul className="space-y-4 mb-8">
                {[
        "Unlimited receipts ",
        "Basic analytics dashboard",
        "staff accounts",
        "Standard receipt templates",
        "Excel export unlimited",
        "Custom branding",
        "Email support"
      ].map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                className="w-full py-4 rounded-full font-semibold text-lg transition-all duration-300 bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Purchase Now - ₹5,001
              </motion.button>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                  ✨ One-time payment • No monthly fees • Lifetime access
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold">|| श्री ||</span>
              </div>
              <p className="text-gray-300 mb-4">
                Digitizing devotion with respect for tradition and modern convenience.
              </p>
              <p className="text-sm text-gray-400 italic">
                "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः"<br />
                <span className="text-xs">May all beings be happy and healthy</span>
              </p>
            </div>

            {/* Product */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#features" className="hover:text-orange-400 transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-orange-400 transition-colors">Pricing</a></li>
                <li><a href="#demo" className="hover:text-orange-400 transition-colors">Demo</a></li>
                <li>
                  <a 
                    href="mailto:crob0008@gmail.com?subject=Temple%20Pavti%20System%20Support%20Request&body=Namaste,%0A%0AI need assistance with the Temple Pavti System. Please help me with the following issue:%0A%0A[Describe your issue here]%0A%0AThank you.%0A%0ARegards,%0A[Your Name]" 
                    className="hover:text-orange-400 transition-colors"
                  >
                    Support
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="https://www.crobtechlabs.in/about" className="hover:text-orange-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a></li>
                <li><a href="https://www.crobtechlabs.in/blogs" className="hover:text-orange-400 transition-colors">Blog</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-orange-400" />
                  <span>crob0008@gamil.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-orange-400" />
                  <span>+91 72648 33272</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 crobtechlabs.in. Made with devotion for temples across India.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;