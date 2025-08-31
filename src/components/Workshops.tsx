import React from 'react';
import { Clock, Award, Video, FileText, CheckCircle, BookOpen, Shield, Network, Users, Zap } from 'lucide-react';

const Workshops: React.FC = () => {
  const modules = [
    {
      number: 1,
      title: "Foundations of Bitcoin & Decentralized Currency",
      topics: [
        "Introduction to Bitcoin and its significance",
        "Understanding the structure of Bitcoin",
        "The evolution of digital currencies"
      ],
      icon: BookOpen
    },
    {
      number: 2,
      title: "Cryptographic Principles in Bitcoin",
      topics: [
        "Fundamentals of cryptographic hashing",
        "The role of Merkle Trees in Bitcoin security",
        "Digital signatures and authentication mechanisms"
      ],
      icon: Shield
    },
    {
      number: 3,
      title: "Public Key Infrastructure (PKI) & Security in Bitcoin",
      topics: [
        "The implementation of Public Key Infrastructure (PKI)",
        "How public and private keys work in Bitcoin",
        "Understanding Bitcoin's security model"
      ],
      icon: Shield
    },
    {
      number: 4,
      title: "Bitcoin Transactions & Addressing System",
      topics: [
        "The lifecycle of a Bitcoin transaction",
        "How Bitcoin addresses work",
        "The economics of Bitcoin pricing"
      ],
      icon: Network
    },
    {
      number: 5,
      title: "Bitcoin Mining & Proof-of-Work Consensus",
      topics: [
        "Introduction to Bitcoin mining and its purpose",
        "The Target, Nonce, and Proof-of-Work mechanism",
        "Block creation and validation in the Bitcoin network"
      ],
      icon: Zap
    },
    {
      number: 6,
      title: "Blockchain Architecture & Implementation",
      topics: [
        "Understanding blockchain technology and its purpose",
        "How blocks are structured and linked",
        "The role of decentralization in blockchain security"
      ],
      icon: Network
    },
    {
      number: 7,
      title: "Challenges & Limitations of Bitcoin & Blockchain",
      topics: [
        "The deflationary model of Bitcoin",
        "Technical and economic challenges in Bitcoin adoption",
        "The limitations and risks associated with blockchain technology"
      ],
      icon: Shield
    },
    {
      number: 8,
      title: "The Exit of Satoshi Nakamoto & Bitcoin's Future",
      topics: [
        "The mysterious exit of Satoshi Nakamoto",
        "Governance and future direction of Bitcoin",
        "The evolution of decentralized finance (DeFi)"
      ],
      icon: Users
    },
    {
      number: 9,
      title: "Critical Questions & Bitcoin's Real-World Impact",
      topics: [
        "Bitcoin as a software implementation",
        "Handling security risks: Internet disconnection, SHA-256 vulnerabilities",
        "The role of governments and regulations in Bitcoin's adoption",
        "Addressing disputes and network attacks"
      ],
      icon: Shield
    },
    {
      number: 10,
      title: "The Rise of Altcoins & Beyond Bitcoin",
      topics: [
        "Introduction to alternative cryptocurrencies (Altcoins)",
        "Key differences between Bitcoin and Altcoins",
        "The future of blockchain beyond Bitcoin"
      ],
      icon: Zap
    }
  ];

  return (
    <section id="workshops" className="py-20 bg-navy-900">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4 animate-fade-in">
            Mastering Bitcoin & Blockchain
          </h2>
          <p className="text-xl text-gray-300/90 text-center mb-16 max-w-3xl mx-auto animate-slide-up">
            A Deep Dive into Cryptography, Transactions, and Security
          </p>

          {/* Featured Workshop */}
          <div className="bg-gradient-to-br from-navy-700/60 to-navy-800/60 backdrop-blur-sm rounded-3xl p-10 md:p-16 border border-navy-600/50 shadow-2xl mb-16 animate-slide-up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block bg-blue-primary/20 text-blue-primary px-6 py-3 rounded-full text-sm font-bold mb-6 border border-blue-primary/30">
                  Featured Workshop
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                  Mastering Bitcoin & Blockchain
                </h3>
                <p className="text-xl text-blue-secondary font-semibold mb-8">
                  Comprehensive 10-Module Course
                </p>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10">
                  <div className="flex items-center space-x-3 text-blue-secondary bg-blue-secondary/10 px-4 py-2 rounded-xl">
                    <Clock className="w-5 h-5" />
                    <span className="font-medium">4.5 hours Live Online</span>
                  </div>
                  <div className="text-3xl font-bold text-blue-primary bg-blue-primary/10 px-6 py-2 rounded-xl border border-blue-primary/30">Only ₹299</div>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="flex items-start space-x-4 text-gray-300/90">
                    <CheckCircle className="w-5 h-5 text-blue-primary flex-shrink-0" />
                    <span className="text-lg">10 comprehensive modules covering all aspects</span>
                  </div>
                  <div className="flex items-start space-x-4 text-gray-300/90">
                    <CheckCircle className="w-5 h-5 text-blue-primary flex-shrink-0" />
                    <span className="text-lg">From cryptography to real-world applications</span>
                  </div>
                  <div className="flex items-start space-x-4 text-gray-300/90">
                    <CheckCircle className="w-5 h-5 text-blue-primary flex-shrink-0" />
                    <span className="text-lg">Practical insights and hands-on understanding</span>
                  </div>
                  <div className="flex items-start space-x-4 text-gray-300/90">
                    <CheckCircle className="w-5 h-5 text-blue-primary flex-shrink-0" />
                    <span className="text-lg">Future trends and DeFi evolution</span>
                  </div>
                </div>

                <button className="group bg-blue-primary hover:bg-blue-secondary text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-primary/30 w-full sm:w-auto">
                  <span>Register for ₹299</span>
                </button>
              </div>

              <div className="space-y-6">
                <div className="bg-navy-600/40 rounded-2xl p-8 border border-navy-500/50 hover:border-blue-primary/30 transition-all duration-300">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-primary/20 rounded-xl flex items-center justify-center">
                      <Award className="w-6 h-6 text-blue-primary" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Certificate Included</h4>
                  </div>
                  <p className="text-gray-300/90 leading-relaxed">Get a completion certificate to showcase your skills</p>
                </div>

                <div className="bg-navy-600/40 rounded-2xl p-8 border border-navy-500/50 hover:border-blue-secondary/30 transition-all duration-300">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-secondary/20 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-blue-secondary" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Complete Materials</h4>
                  </div>
                  <p className="text-gray-300/90 leading-relaxed">Access to slides, resources, and reference materials</p>
                </div>

                <div className="bg-navy-600/40 rounded-2xl p-8 border border-navy-500/50 hover:border-blue-primary/30 transition-all duration-300">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-primary/20 rounded-xl flex items-center justify-center">
                      <Video className="w-6 h-6 text-blue-primary" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Recording Access</h4>
                  </div>
                  <p className="text-gray-300/90 leading-relaxed">Lifetime access to workshop recording for review</p>
                </div>
              </div>
            </div>
          </div>

          {/* Course Modules */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-white text-center mb-12 animate-slide-up">Course Curriculum</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {modules.map((module, index) => {
                const IconComponent = module.icon;
                return (
                  <div 
                    key={module.number}
                    className="bg-navy-700/40 backdrop-blur-sm rounded-2xl p-8 border border-navy-600/50 hover:border-blue-primary/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-16 h-16 bg-blue-primary/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-8 h-8 text-blue-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="inline-block bg-blue-secondary/20 text-blue-secondary px-3 py-1 rounded-full text-sm font-bold mb-2">
                          Module {module.number}
                        </div>
                        <h4 className="text-xl font-bold text-white mb-4 leading-tight">
                          {module.title}
                        </h4>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {module.topics.map((topic, topicIndex) => (
                        <div key={topicIndex} className="flex items-start space-x-3 text-gray-300/90">
                          <div className="w-2 h-2 bg-blue-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm leading-relaxed">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Courses */}
          <div className="text-center animate-slide-up" style={{ animationDelay: '0.8s' }}>
            <h3 className="text-3xl font-bold text-white mb-12">Coming Soon</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-navy-700/30 rounded-2xl p-8 border-2 border-navy-600/50 border-dashed hover:border-blue-primary/50 transition-all duration-300 group">
                <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-primary transition-colors duration-300">DevOps Mastery</h4>
                <p className="text-gray-400/90 text-lg">Complete DevOps pipeline training</p>
              </div>
              <div className="bg-navy-700/30 rounded-2xl p-8 border-2 border-navy-600/50 border-dashed hover:border-blue-secondary/50 transition-all duration-300 group">
                <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-secondary transition-colors duration-300">Cloud Computing</h4>
                <p className="text-gray-400/90 text-lg">AWS, Azure, and GCP fundamentals</p>
              </div>
              <div className="bg-navy-700/30 rounded-2xl p-8 border-2 border-navy-600/50 border-dashed hover:border-blue-primary/50 transition-all duration-300 group">
                <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-primary transition-colors duration-300">AI/ML Bootcamp</h4>
                <p className="text-gray-400/90 text-lg">Machine Learning for beginners</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workshops;