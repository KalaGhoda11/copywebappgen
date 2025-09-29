'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Smartphone, 
  Zap, 
  Download, 
  Code, 
  Palette, 
  Globe,
  ArrowRight,
  Play,
  Star,
  Users,
  CheckCircle,
  Terminal,
  Cpu,
  Rocket
} from 'lucide-react'
import Link from 'next/link'

const features = [
  {
    icon: Zap,
    title: 'AI-Powered Generation',
    description: 'Describe your app idea and watch AI transform it into a fully functional mobile application for script kiddos.'
  },
  {
    icon: Terminal,
    title: 'Code Template Library',
    description: 'Choose from professionally crafted templates designed by developers, for developers.'
  },
  {
    icon: Code,
    title: 'Clean React Native Output',
    description: 'Generated apps use modern React Native and Expo with clean, hackable code structure.'
  },
  {
    icon: Download,
    title: 'Instant APK Build',
    description: 'Download your app as an APK file ready for installation and testing on Android devices.'
  },
  {
    icon: Cpu,
    title: 'Local Storage System',
    description: 'No external databases - everything runs on local JSON storage for maximum control and privacy.'
  },
  {
    icon: Rocket,
    title: 'Script Kiddo Friendly',
    description: 'Create professional mobile apps without advanced coding skills - perfect for learning and experimenting.'
  }
]

const stats = [
  { label: 'Apps Forged', value: '1,337+' },
  { label: 'Script Kiddos', value: '420+' },
  { label: 'Code Templates', value: '69+' },
  { label: 'Success Rate', value: '100%' }
]

const testimonials = [
  {
    name: 'Alex Chen',
    role: 'Hackathon Participant',
    content: 'Appforger helped me create CRUD apps for my hackathon in minutes! Perfect for rapid development.',
    rating: 5
  },
  {
    name: 'Jordan Smith',
    role: 'Full-Stack Developer',
    content: 'Amazing tool for building all types of CRUD applications. Generated clean, production-ready code.',
    rating: 5
  },
  {
    name: 'Sam Wilson',
    role: 'Mobile Developer',
    content: 'Built multiple CRUD apps with different templates. Great for understanding app architecture patterns.',
    rating: 5
  }
]

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-black/90 backdrop-blur-md border-b border-green-500/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Terminal className="h-8 w-8 text-green-400" />
              <span className="text-xl font-bold text-green-400 font-mono">ScriptKiddos</span>
              <span className="text-xl font-bold text-white font-mono"> Appforger</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-green-400 transition-colors font-mono">Features</a>
              <a href="#templates" className="text-gray-300 hover:text-green-400 transition-colors font-mono">Templates</a>
              <a href="#forge" className="text-gray-300 hover:text-green-400 transition-colors font-mono">Forge</a>
              <Link href="/generate" className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-2 rounded font-mono transition-colors">
                Start Forging
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 font-mono">
              <span className="text-green-400">&gt;</span> Forge Mobile Apps with
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400"> AI Magic</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed font-mono">
              Transform your CRUD app ideas into reality in minutes. ScriptKiddos Appforger generates all types of professional Android CRUD applications from simple descriptions, complete with clean source code and APK files.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/generate" className="bg-green-500 hover:bg-green-400 text-black font-bold text-lg px-8 py-4 rounded flex items-center gap-2 font-mono transition-colors">
                <Terminal className="h-5 w-5" />
                Start Forging
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="#demo" className="border border-green-400 text-green-400 hover:bg-green-400 hover:text-black font-bold text-lg px-8 py-4 rounded font-mono transition-colors">
                Watch Demo
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 40 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2 font-mono">{stat.value}</div>
                <div className="text-gray-400 font-mono">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 font-mono">
              <span className="text-green-400">&gt;</span> Everything You Need to Forge Apps
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-mono">
              Our platform combines AI power with developer-friendly templates to create all types of CRUD Android applications for hackathons and beyond.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-black/50 border border-green-500/20 rounded-lg p-6 hover:border-green-400/40 transition-colors duration-300"
                >
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2 font-mono">{feature.title}</h3>
                  <p className="text-gray-400 font-mono text-sm">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 font-mono">
              <span className="text-green-400">&gt;</span> How Appforger Works
            </h2>
            <p className="text-xl text-gray-400 font-mono">
              From CRUD idea to APK in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Describe Your App',
                description: 'Tell us what you want to build. Be as detailed as you like - our AI understands natural language and developer terminology.',
                icon: Terminal
              },
              {
                step: '02',
                title: 'AI Forges Code',
                description: 'Our AI analyzes your prompt and creates a complete React Native app with all the features you requested and clean code structure.',
                icon: Cpu
              },
              {
                step: '03',
                title: 'Download & Deploy',
                description: 'Get your source code and APK file instantly. Deploy to app stores or share with users right away. Perfect for learning!',
                icon: Rocket
              }
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-green-500 text-black rounded-lg flex items-center justify-center text-xl font-bold mx-auto mb-6 font-mono">
                    {item.step}
                  </div>
                  <div className="mb-4">
                    <Icon className="h-8 w-8 text-green-400 mx-auto" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4 font-mono">{item.title}</h3>
                  <p className="text-gray-400 font-mono text-sm">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 font-mono">
              <span className="text-green-400">&gt;</span> What Developers Say
            </h2>
            <p className="text-xl text-gray-400 font-mono">
              Join the community of hackathon builders and developers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-black/50 border border-green-500/20 rounded-lg p-6"
              >
                <div className="flex items-center mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-green-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic font-mono text-sm">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-white font-mono">{testimonial.name}</p>
                  <p className="text-sm text-gray-400 font-mono">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-blue-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6 font-mono">
              Ready to Forge Your First App?
            </h2>
            <p className="text-xl text-black/80 mb-8 font-mono">
              Join the developer community and start building amazing CRUD apps with AI for your hackathons
            </p>
            <Link href="/generate" className="inline-flex items-center gap-2 bg-black text-green-400 font-bold px-8 py-4 rounded-lg hover:bg-gray-900 transition-colors duration-200 font-mono">
              <Terminal className="h-5 w-5" />
              Start Forging Now
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 border-t border-green-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Terminal className="h-8 w-8 text-green-400" />
                <span className="text-xl font-bold font-mono text-green-400">ScriptKiddos</span>
                <span className="text-xl font-bold font-mono"> Appforger</span>
              </div>
              <p className="text-gray-400 font-mono text-sm">
                The fastest way to build all types of CRUD Android apps with AI. Perfect for hackathons and rapid development.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 font-mono text-green-400">Product</h4>
              <ul className="space-y-2 text-gray-400 font-mono text-sm">
                <li><Link href="/generate" className="hover:text-green-400 transition-colors">App Forger</Link></li>
                <li><Link href="/templates" className="hover:text-green-400 transition-colors">Templates</Link></li>
                <li><Link href="/docs" className="hover:text-green-400 transition-colors">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 font-mono text-green-400">Community</h4>
              <ul className="space-y-2 text-gray-400 font-mono text-sm">
                <li><a href="#" className="hover:text-green-400 transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Reddit</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 font-mono text-green-400">Legal</h4>
              <ul className="space-y-2 text-gray-400 font-mono text-sm">
                <li><a href="#" className="hover:text-green-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">MIT License</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-green-500/20 mt-8 pt-8 text-center text-gray-400 font-mono text-sm">
            <p>&copy; 2024 ScriptKiddos Appforger. Made with ♥ for hackathon builders and developers.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
