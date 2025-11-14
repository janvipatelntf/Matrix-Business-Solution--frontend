import React from "react";
import { Phone, Mail, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import hero from "./../assets/Group 198.png"
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
export default function AboutUs() {
  return (
    <div className="min-h-screen bg-[#DDDAD0] text-black overflow-hidden">
        <Header />
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 bg-gradient-to-br from-[#DDDAD0] via-[#7A7A73] to-[#57564F] text-white">
        <div className="absolute inset-0 bg-[url('/images/security-bg.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-10">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="flex-1 space-y-6">
            <span className="inline-flex text-black  items-center gap-2 bg-white/20 text-white px-4 py-1.5 rounded-full text-sm font-medium">
              <ShieldCheck size={16} /> Trusted Security Partner
            </span>
            <h1 className="text-4xl text-black md:text-5xl font-extrabold leading-tight">
              Safeguarding Peace of Mind with <span className="text-black">Matrix Security Solutions</span>
            </h1>
            <p className="text-lg text-black text-[#DDDAD0] max-w-2xl">
              We provide top-tier security and office automation solutions crafted for reliability, innovation, and customer satisfaction.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 text-black rounded-full bg-[#DDDAD0] text-[#57564F] font-medium flex items-center gap-2 hover:bg-white/90 transition">
                Get in Touch <ArrowRight size={18} />
              </button>
              <button className="px-6 py-3 rounded-full border border-[#DDDAD0] text-[#DDDAD0] font-medium hover:bg-white/20 transition">
                Our Solutions
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="flex-1">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-[#DDDAD0]/30">
              <img src={hero}  style={{backgroundColor:"white"}} alt="Matrix Security" className="w-full object-cover h-[400px]" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-6 py-16 text-center max-w-5xl">
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="text-3xl text-black font-bold mb-6 text-[#57564F]">
          About <span className="text-[#7A7A73] text-black">Matrix Security Solutions</span>
        </motion.h2>
        <p className="text-[#7A7A73] text-black leading-relaxed text-lg">
          Matrix Security Solutions is a team of young MBAs and Engineers with corporate experience of over a decade who understand the core needs of customers and bring perfect insights tailored to those needs. We work closely with clients to deliver the right security and office solutions backed by timely service, strong vendor partnerships, and a focus on customer experience. Our mission is to safeguard and secure peace of mind while enhancing customer satisfaction and trust.
        </p>
      </section>

      {/* Services Section */}
      <section className="bg-[#7A7A73] py-20 text-[#DDDAD0]">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl text-black font-bold text-center mb-10">What We Do</h3>
          <div className="grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "CCTV & Surveillance", desc: "High-definition cameras, intelligent analytics, remote monitoring.", icon: "🎥" },
              { title: "Access Control", desc: "Secure entry systems, biometric and card-based solutions.", icon: "🔐" },
              { title: "Fire & Safety", desc: "Detection systems, alarms and compliance support.", icon: "🔥" },
              { title: "Office Automation", desc: "Smart office solutions to improve productivity and safety.", icon: "🏢" },
              { title: "Maintenance & Support", desc: "Timely service backed by experienced engineers.", icon: "🧰" },
              { title: "Consulting & Integration", desc: "Solution design, vendor selection and project management.", icon: "🤝" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#57564F]  rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition-transform border border-[#DDDAD0]/20"
              >
                <div className="text-4xl mb-3">{s.icon}</div>
                <h4 className="font-semibold text-black text-xl mb-2 text-[#DDDAD0]">{s.title}</h4>
                <p className="text-[#DDDAD0]/80 text-black text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[#DDDAD0]">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-[#7A7A73] text-[#DDDAD0] p-8 rounded-3xl shadow-md">
            <h3 className="text-2xl text-black font-bold mb-4">Clients & Case Studies</h3>
            <p className="mb-8 text-black text-[#DDDAD0]/90">We partner with clients across industries. Our approach focuses on understanding the requirement, recommending the right products, and delivering with timely service to elevate the customer experience.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#57564F] rounded-xl p-4 border border-[#DDDAD0]/20">
                <h4 className="font-medium text-black text-[#DDDAD0]">Project: Campus Surveillance</h4>
                <p className="text-sm text-black text-[#DDDAD0]/80 mt-1">End-to-end CCTV installation for a large educational campus with analytics and centralized monitoring.</p>
              </div>
              <div className="bg-[#57564F] rounded-xl p-4 border border-[#DDDAD0]/20">
                <h4 className="font-medium text-black text-[#DDDAD0]">Project: Secure Office Rollout</h4>
                <p className="text-sm text-black text-[#DDDAD0]/80 mt-1">Access control and fire safety systems for a multi-floor corporate office.</p>
              </div>
            </div>
          </div>

          <aside className="bg-[#57564F] text-[#DDDAD0] p-8 rounded-3xl shadow-md">
            <h4 className="text-xl text-black font-semibold mb-4">Contact Us</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-[#DDDAD0]" />
                <div>
                  <div className="font-medium text-black ">Branch Office</div>
                  <p className="text-black">126 First Floor, Daulat Udyog Bhavan, Chembure - E, Mumbai - 400071, Maharashtra</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-[#DDDAD0]" />
                <div>
                  <div className="font-medium text-black ">Registered Office</div>
                  <p className="text-black">16 LIG Complex, Sch. No 54, Vijay Nagar, Indore - 452010, Madhya Pradesh</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-[#DDDAD0]" />
                <span className="text-black">+91 99209 25612 | Tel: 0731-4092005</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[#DDDAD0]" />
                <span className="text-black">info.matrixss@gmail.com</span>
              </div>
              <button className="w-full mt-4 px-4 py-3 text-black rounded-full bg-[#DDDAD0] text-[#57564F] font-medium hover:bg-[#DDDAD0]/90 transition">
                Send Inquiry
              </button>
            </div>
          </aside>
        </div>
      </section>

     <Footer />
    </div>
  );
}
