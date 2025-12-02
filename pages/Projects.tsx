import React, { useState } from 'react';
import { Project } from '../types';
import { ExternalLink, Github, BarChart2, BookOpen } from 'lucide-react';

const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Automation & Data' | 'AI Research'>('All');

  const projects: Project[] = [
    {
      id: 1,
      title: 'Social Media Scraper',
      category: 'Automation & Data',
      description: 'An automated bot built with Selenium and Python to scrape user engagement metrics from multiple social platforms. It cleans the data and exports it directly to PostgreSQL.',
      metric: 'Reduced manual data entry time by 90%',
      techStack: ['Python', 'Selenium', 'PostgreSQL', 'Pandas'],
      githubUrl: 'https://github.com/Dev-Pranto/Deep-FB-Scraper'
    },
    {
      id: 2,
      title: 'Crypto-Sentry Pipeline',
      category: 'AI Engineering',
      description: 'Real-time data ingestion pipeline for cryptocurrency markets. It monitors price fluctuations and triggers alerts based on predefined volatility thresholds using SQL triggers.',
      metric: 'Processed 500+ events per second with <100ms latency',
      techStack: ['Python', 'SQL', 'Docker', 'FastAPI'],
      githubUrl: 'https://github.com/Dev-Pranto/Crypto-Sentry-AI'
    },
    {
      id: 3,
      title: 'QuantumQA Dataset',
      category: 'AI Research',
      description: 'Curated a high-quality QA dataset for training NLP models in the medical domain. Focused on removing bias and ensuring strict data validation protocols.',
      metric: '99.8% Data Quality Score achieved during audit',
      techStack: ['Python', 'NLP', 'Data Cleaning', 'RegEx'],
      githubUrl: 'https://www.kaggle.com/code/hamimishthiaque/1-pre-evaluation',
      demoUrl: 'https://www.kaggle.com/code/hamimishthiaque/1-pre-evaluation'
    },
    {
      id: 4,
      title: 'Medical AI Agent',
      category: 'AI Engineering',
      description: 'A multi-agent system built with LangChain and Google Gemini that autonomously routes user queries between patient SQL databases and medical web search. Includes a Streamlit interface for real-time analysis.',
      metric: 'Enabled Natural Language Text-to-SQL Querying',
      techStack: ['LangChain', 'Gemini API', 'Streamlit', 'SQL', 'Python'],
      githubUrl: 'https://github.com/Dev-Pranto/medical-ai-agent'
    },
    {
      id: 5,
      title: 'Automated Article Analysis Gateway',
      category: 'Automation & Data',
      description: 'An asynchronous API service built with FastAPI that serves as the entry point for an automated article analysis pipeline. It validates user requests, manages session states, and securely orchestrates data flow to n8n webhooks for downstream AI processing.',
      metric: 'High-performance bridge connecting frontend to n8n AI workflows',
      techStack: ['FastAPI', 'n8n', 'Python', 'AsyncIO'],
      githubUrl: 'https://github.com/Dev-Pranto/1st_n8n_backend'
    },
    {
      id: 6,
      title: 'WhatsApp Order Automation & ETL',
      category: 'Automation & Data',
      description: 'A Python-based automation tool designed for e-commerce businesses. It parses raw WhatsApp export logs, sanitizes unstructured text, and extracts customer details (Name, Address, Phone, Amount) into formatted Excel reports, featuring support for Bengali language processing.',
      metric: 'Regex-powered pipeline converting unstructured chat logs into structured datasets',
      techStack: ['Python', 'RegEx', 'Pandas', 'Excel Automation'],
      githubUrl: 'https://github.com/Dev-Pranto/data_extract'
    },
    {
      id: 7,
      title: 'Multi-Lingual LinkedIn Content AI',
      category: 'AI Engineering',
      description: 'An AI-powered content generator built with Streamlit and Azure AI Inference. It leverages the Grok-3 LLM to produce high-quality, engaging LinkedIn posts in multiple languages, tailored for professional branding.',
      metric: 'Automated content creation using Enterprise AI models',
      techStack: ['Python', 'Streamlit', 'Azure AI', 'Grok-3'],
      githubUrl: 'https://github.com/Dev-Pranto/-LinkedIn-Posts-Generator-/tree/main'
    },
  ];

  const publications = [
    {
      title: "Explainable Deep Learning for Bone Marrow Cell Classification Using EfficientNet-B0 and Grad-CAM",
      authors: (
        <>
          <span className="font-bold text-slate-800">SK Hamim Ishthiaque Pranto</span>, Md. Azim Uddin Nahid, et al.
        </>
      ),
      venue: "Accepted at 28th ICCIT 2025 (IEEE Sponsored)"
    },
    {
      title: "Sentiment-Guided Market Forecasting Using Next-Generation LLMs",
      authors: (
        <>
          Md. Azim Uddin Nahid, Adiba Karin Cornea, Md. Kamrul Hasan, <span className="font-bold text-slate-800">SK H. I. Pranto</span>
        </>
      ),
      venue: "Accepted at 16th ICCCNT 2025"
    },
    {
      title: "Customized DenseNetX-SG for Sericulture: Transparent Disease Detection Using XAI",
      authors: (
        <>
          Md. Kamrul Hasan, Md. Azim Uddin Nahid, Fahad Hasan Shabit, <span className="font-bold text-slate-800">SK H. I. Pranto</span>
        </>
      ),
      venue: "Accepted at 16th ICCCNT 2025"
    }
  ];

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => {
        if (activeTab === 'AI Research' && (p.category === 'AI Engineering' || p.category === 'AI Research')) return true;
        return p.category === activeTab;
    });

  return (
    <div className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900">Featured Projects</h2>
          <p className="mt-4 text-slate-500">
            A selection of my work in Automation, Data Engineering, and AI.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-100 p-1 rounded-lg inline-flex">
            {(['All', 'Automation & Data', 'AI Research'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-white text-royal-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="flex flex-col bg-white rounded-xl shadow-md border border-slate-100 hover:shadow-xl transition-shadow duration-300">
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-royal-50 text-royal-700">
                    {project.category}
                  </span>
                </div>
                
                <div className="flex items-start gap-2 mb-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <BarChart2 size={18} className="text-royal-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm font-semibold text-royal-800">{project.metric}</span>
                </div>

                <p className="text-slate-600 text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium border border-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.githubUrl ? (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                      >
                        <Github size={16} />
                        Code
                      </a>
                    ) : (
                      <button disabled className="flex-1 flex items-center justify-center gap-2 bg-slate-200 text-slate-400 py-2 rounded-lg text-sm font-medium cursor-not-allowed">
                        <Github size={16} />
                        Code
                      </button>
                    )}
                    
                    {project.demoUrl ? (
                      <a 
                        href={project.demoUrl}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 border border-slate-300 text-slate-700 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
                      >
                         <ExternalLink size={16} />
                         Demo
                      </a>
                    ) : (
                      <button disabled className="flex-1 flex items-center justify-center gap-2 border border-slate-200 text-slate-300 py-2 rounded-lg text-sm font-medium cursor-not-allowed">
                        <ExternalLink size={16} />
                        Demo
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Publications Section */}
        <div className="mt-24 border-t border-slate-200 pt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900">Publications</h2>
            <p className="mt-4 text-slate-500">
              Selected research papers and conference proceedings.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {publications.map((pub, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <div className="hidden sm:flex flex-shrink-0 items-start pt-1">
                    <div className="p-2 bg-royal-50 rounded-lg text-royal-600">
                      <BookOpen size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {pub.title}
                    </h3>
                    <p className="mt-2 text-slate-600 text-sm">
                      {pub.authors}
                    </p>
                    <div className="mt-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-800 border border-indigo-100">
                      {pub.venue}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Projects;