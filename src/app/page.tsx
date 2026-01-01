"use client"

import React from 'react';
import { Check, Zap, Shield, Users, BarChart, Globe, ArrowRight, Star, Menu, X } from 'lucide-react';

export default function SaaSLandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const features = [
    { icon: <Zap className="w-6 h-6" />, title: "Lightning Fast", description: "Optimized performance that keeps your team moving at full speed" },
    { icon: <Shield className="w-6 h-6" />, title: "Bank-Level Security", description: "Your data is protected with enterprise-grade encryption" },
    { icon: <Users className="w-6 h-6" />, title: "Team Collaboration", description: "Work together seamlessly with real-time updates" },
    { icon: <BarChart className="w-6 h-6" />, title: "Advanced Analytics", description: "Track performance with detailed insights and reports" },
    { icon: <Globe className="w-6 h-6" />, title: "Global Infrastructure", description: "99.9% uptime with servers across the world" },
    { icon: <Zap className="w-6 h-6" />, title: "API Access", description: "Integrate with your existing tools effortlessly" }
  ];

  const pricing = [
    {
      name: "Starter",
      price: "$29",
      description: "Perfect for small teams getting started",
      features: ["Up to 5 users", "10 GB storage", "Basic analytics", "Email support", "Mobile apps"]
    },
    {
      name: "Professional",
      price: "$79",
      description: "For growing teams that need more power",
      features: ["Up to 25 users", "100 GB storage", "Advanced analytics", "Priority support", "Custom integrations", "API access"],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations with custom needs",
      features: ["Unlimited users", "Unlimited storage", "White-label option", "Dedicated support", "Custom contracts", "SLA guarantee"]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc",
      content: "This platform transformed how our team works. We've seen a 40% increase in productivity since switching.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Product Manager, InnovateCo",
      content: "The best investment we've made this year. The analytics alone are worth the price.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Director of Operations, ScaleUp",
      content: "Incredible support team and the most intuitive interface we've ever used.",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "How quickly can I get started?",
      answer: "You can sign up and start using the platform in under 5 minutes. No credit card required for the trial."
    },
    {
      question: "Can I change plans later?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and can set up invoicing for enterprise customers."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-level encryption and are SOC 2 Type II certified. Your data is backed up daily."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"></div>
              <span className="text-xl font-bold">ProductivityPro</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="hover:text-blue-400 transition">Features</a>
              <a href="#pricing" className="hover:text-blue-400 transition">Pricing</a>
              <a href="#testimonials" className="hover:text-blue-400 transition">Testimonials</a>
              <a href="#faq" className="hover:text-blue-400 transition">FAQ</a>
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition">
                Start Free Trial
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-black border-t border-gray-800">
            <div className="px-4 py-4 space-y-4">
              <a href="#features" className="block hover:text-blue-400">Features</a>
              <a href="#pricing" className="block hover:text-blue-400">Pricing</a>
              <a href="#testimonials" className="block hover:text-blue-400">Testimonials</a>
              <a href="#faq" className="block hover:text-blue-400">FAQ</a>
              <button className="w-full px-4 py-2 bg-blue-600 rounded-lg">Start Free Trial</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-gray-800 rounded-full text-sm mb-6">
            Launch 2025
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Your SaaS Product<br />The Future of Productivity
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Fast, secure, and scalable. Built for modern teams to get more done.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition flex items-center justify-center">
              Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-gray-800 rounded-lg font-semibold hover:bg-gray-700 transition">
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-gray-400">Everything you need to supercharge your workflow</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="p-6 bg-black rounded-xl border border-gray-800 hover:border-blue-500 transition">
                <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4 text-blue-400">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-gray-400">Choose the plan that fits your team</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, idx) => (
              <div 
                key={idx} 
                className={`p-8 rounded-xl border ${plan.popular ? 'border-blue-500 bg-blue-500/10' : 'border-gray-800 bg-black'}`}
              >
                {plan.popular && (
                  <div className="text-center mb-4">
                    <span className="px-3 py-1 bg-blue-600 text-xs rounded-full">MOST POPULAR</span>
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-gray-400">/month</span>}
                </div>
                <p className="text-gray-400 mb-6">{plan.description}</p>
                <button className={`w-full py-3 rounded-lg font-semibold mb-6 ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-700'} transition`}>
                  Get Started
                </button>
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Loved by Teams Worldwide</h2>
            <p className="text-gray-400">See what our customers have to say</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="p-6 bg-black rounded-xl border border-gray-800">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400">Everything you need to know</p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6 bg-gray-900 rounded-xl border border-gray-800">
                <h3 className="text-xl font-semibold mb-2">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of teams already using ProductivityPro</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-black/20 backdrop-blur rounded-lg font-semibold hover:bg-black/30 transition">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"></div>
                <span className="text-xl font-bold">ProductivityPro</span>
              </div>
              <p className="text-gray-400 text-sm">Making teams more productive, one workflow at a time.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
                <li><a href="#" className="hover:text-white transition">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            <p>© 2025 ProductivityPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}