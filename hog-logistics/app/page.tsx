"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Ship, Plane, Truck, Bike, Package, Warehouse, 
  MapPin, Mail, Clock, Phone, Globe, ShieldCheck, 
  ArrowRight, ChevronRight
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* 1. NAVBAR (Sticky & Clean) */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          
          {/* LOGO ADDED HERE */}
          <div className="flex items-center gap-3">
            <img 
              src="/hog-logo.png" 
              alt="HOG Cargo & Logistics Logo" 
              className="h-16 w-auto object-contain" 
            />
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-700">
            <a href="#services" className="hover:text-[#004d00] transition">Services</a>
            <a href="#about" className="hover:text-[#004d00] transition">About</a>
            <a href="#network" className="hover:text-[#004d00] transition">Partners</a>
            <a href="#contact" className="hover:text-[#004d00] transition">Contact</a>
            <a href="#tracking" className="flex items-center gap-2 hover:text-[#004d00] transition">
              <Package className="w-4 h-4" /> Track Shipment
            </a>
            <button className="bg-[#ccff00] text-[#004d00] px-6 py-2.5 rounded-md font-bold hover:bg-yellow-300 transition-all duration-300 shadow-md">
              Get a Quote
            </button>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative h-[85vh] flex items-center justify-center pt-20">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-[#001a00]/80 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white mt-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-[#ccff00]"></div>
            <span className="text-gray-200">FREIGHT FORWARDER & RESIDENTIAL DELIVERY</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight"
          >
            Delivering the best <br/>
            <span className="text-[#ccff00]">one-stop</span> logistics service
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto font-light"
          >
            Custom clearance, trucking, air freight, sea freight, relocation, warehousing, and <strong className="text-white font-semibold">door-to-door residential delivery</strong>. Connecting your world with reliable, competitive logistics solutions.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          >
            <button className="bg-[#ccff00] text-[#004d00] px-8 py-4 rounded-md font-bold text-lg hover:bg-yellow-300 transition-all shadow-lg flex items-center justify-center gap-2">
              Explore Services <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-transparent border-2 border-white/50 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-white hover:text-[#004d00] transition-all">
              Contact Us
            </button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8 text-sm text-gray-300"
          >
            <div className="flex items-center gap-2"><Globe className="w-5 h-5 text-[#ccff00]"/> Global Network</div>
            <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-[#ccff00]"/> Trusted Partner</div>
            <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-[#ccff00]"/> Fast Clearance</div>
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-[#004d00] font-bold tracking-widest uppercase text-sm mb-2">What We Do</h3>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Comprehensive Logistics Solutions</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">From local trucking to international freight and residential delivery, we cover every step of the supply chain.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Ship, title: "Sea Freight", desc: "Global sea freight services connected through major ports, with competitive rates from leading shipping lines." },
              { icon: Plane, title: "Air Freight", desc: "Strong airline partnerships for fast, reliable air import and export solutions to destinations worldwide." },
              { icon: Bike, title: "Residential Delivery", desc: "Swift last-mile dispatch riders ensuring packages and goods reach individual homes safely and on time." },
              { icon: Warehouse, title: "Warehousing", desc: "Covered storage and warehousing services for cartons, pallets, vehicles, and containers." },
              { icon: Truck, title: "Trucking & Haulage", desc: "FTL, LTL, and consolidated trucking services across cities and regions with our own fleet." },
              { icon: Package, title: "Project Cargo", desc: "Specialized handling of heavy equipment, generators, machinery, and large-scale industrial operations." },
              { icon: MapPin, title: "Relocation", desc: "Full-service relocation from city to city or internationally. Tailor-made crating for personal belongings." },
              { icon: ShieldCheck, title: "Custom Brokerage", desc: "Fast custom clearance with record timing. We manage in-transit clearance for cargo across borders." },
            ].map((service, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <div className="w-14 h-14 bg-[#004d00] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#ccff00] transition-colors">
                  <service.icon className="w-7 h-7 text-[#ccff00] group-hover:text-[#004d00] transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section id="about" className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-[#004d00] font-bold tracking-widest uppercase text-sm mb-2">About Us</h3>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              Your Trusted Freight Forwarder <br/>
              <span className="text-[#004d00]">and Delivery Partner</span>
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                HOG Cargo & Logistics Ltd. is a leading freight forwarding company. We specialize in providing comprehensive logistics solutions that connect your business to global markets through trusted partnerships and proven expertise.
              </p>
              <p>
                With our own fleet of trucks and dispatch riders, and strong relationships with major shipping lines, airlines, and customs authorities, we deliver efficient, cost-effective logistics solutions for businesses of all sizes.
              </p>
              <p className="font-semibold text-gray-900">
                Whether you are shipping large-scale industrial project cargo or need a single package delivered to a residential address, we have the network and expertise to get it there.
              </p>
            </div>
            <button className="mt-8 bg-[#004d00] text-white px-8 py-3 rounded-md font-bold hover:bg-green-900 transition flex items-center gap-2">
              Learn More About Us <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          {/* Image with decorative background */}
          <div className="relative">
            <div className="absolute -top-6 -right-6 w-full h-full bg-[#ccff00]/20 rounded-2xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Trucks on the road" 
              className="relative z-10 rounded-2xl shadow-2xl object-cover h-[500px] w-full"
            />
          </div>
        </div>
      </section>

      {/* 5. STATS SECTION */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "10+", label: "Years of Experience" },
            { value: "500+", label: "Clients Served" },
            { value: "50+", label: "Destinations Covered" },
            { value: "100%", label: "Safe Delivery Rate" },
          ].map((stat, i) => (
            <div key={i} className="p-6">
              <h3 className="text-4xl md:text-5xl font-extrabold text-[#004d00] mb-2">{stat.value}</h3>
              <p className="text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-[#004d00] font-bold tracking-widest uppercase text-sm mb-2">Get In Touch</h3>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Request a Quote</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Tell us about your logistics needs and our team will get back to you with a competitive quote within 24 hours.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                  <input type="text" placeholder="Your full name" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:outline-none focus:border-[#004d00] focus:ring-1 focus:ring-[#004d00] transition" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                  <input type="email" placeholder="you@company.com" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:outline-none focus:border-[#004d00] focus:ring-1 focus:ring-[#004d00] transition" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input type="tel" placeholder="+234 xxx xxx xxxx" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:outline-none focus:border-[#004d00] focus:ring-1 focus:ring-[#004d00] transition" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Company Name</label>
                  <input type="text" placeholder="Your company" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:outline-none focus:border-[#004d00] focus:ring-1 focus:ring-[#004d00] transition" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Service Interested In</label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:outline-none focus:border-[#004d00] focus:ring-1 focus:ring-[#004d00] transition text-gray-700">
                    <option>Select a service</option>
                    <option>Air Freight</option>
                    <option>Sea Freight</option>
                    <option>Road Transport / Trucking</option>
                    <option>Residential Last-Mile Delivery</option>
                    <option>Warehousing</option>
                    <option>Custom Brokerage</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message *</label>
                  <textarea rows={4} placeholder="Describe your logistics needs, cargo details, origin/destination..." className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:outline-none focus:border-[#004d00] focus:ring-1 focus:ring-[#004d00] transition"></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="bg-[#ccff00] text-[#004d00] font-bold py-4 px-8 rounded-lg hover:bg-yellow-300 transition shadow-md flex items-center justify-center gap-2 w-full md:w-auto">
                    <Mail className="w-5 h-5" /> Send Message
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 bg-[#ccff00]/20 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-[#004d00]" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Office Location</h4>
                  <p className="text-sm text-gray-600">123 Logistics Way, Industrial Area<br/>Lagos, Nigeria</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 bg-[#ccff00]/20 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-[#004d00]" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email Us</h4>
                  <p className="text-sm text-gray-600">info@hogcargologistics.com</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 bg-[#ccff00]/20 rounded-lg flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-[#004d00]" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Business Hours</h4>
                  <p className="text-sm text-gray-600">Mon - Fri: 8:00 AM - 5:00 PM<br/>Sat: 8:00 AM - 12:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="bg-[#001a00] text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center md:text-left grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
             {/* LOGO ADDED HERE FOR FOOTER */}
             <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
                <img 
                  src="/hog-logo.png" 
                  alt="HOG Cargo & Logistics Logo" 
                  className="h-20 w-auto bg-white rounded-full p-1" 
                />
             </div>
             <p className="text-gray-400 text-sm">Moving Your Cargo, Connecting Your World. Fast • Safe • Reliable.</p>
          </div>
          <div className="flex flex-col items-center md:items-start gap-2 text-sm text-gray-400">
            <h4 className="text-white font-bold mb-2">Quick Links</h4>
            <a href="#services" className="hover:text-[#ccff00]">Our Services</a>
            <a href="#about" className="hover:text-[#ccff00]">About Us</a>
            <a href="#contact" className="hover:text-[#ccff00]">Get a Quote</a>
          </div>
          <div className="flex flex-col items-center md:items-start gap-2 text-sm text-gray-400">
            <h4 className="text-white font-bold mb-2">Contact</h4>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4"/> +234 000 000 0000</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4"/> info@hogcargologistics.com</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} HOG Cargo & Logistics Ltd. All rights reserved.
        </div>
      </footer>
    </main>
  );
}