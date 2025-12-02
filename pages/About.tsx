import React from 'react';
import { Database, Brain } from 'lucide-react';
import { SkillCategory } from '../types';

const About: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Core Data Skills',
      icon: <Database className="text-royal-600" size={28} />,
      skills: ['PostgreSQL & MySQL', 'Python Automation', 'Advanced Excel', 'Selenium Web Scraping', 'Data Cleaning'],
    },
    {
      title: 'AI Engineering',
      icon: <Brain className="text-indigo-600" size={28} />,
      skills: ['Machine Learning Basics', 'NLP (Natural Language Processing)', 'Docker & Containerization', 'REST API Development', 'TensorFlow / PyTorch'],
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">About Me</h2>
          <p className="mt-4 text-xl text-slate-500 max-w-2xl mx-auto">
            Aspiring AI Engineer | Data Automation Specialist
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-slate-100 mb-12">
          <div className="p-8 sm:p-10 flex flex-col md:flex-row items-center gap-10">
            {/* Image Section */}
            <div className="flex-shrink-0">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full p-1 bg-gradient-to-tr from-royal-500 to-indigo-500">
                <img
                  src="/profile.jpg"
                  alt="Sk Hamim Ishthiaque Pranto"
                  className="w-full h-full rounded-full object-cover border-4 border-white shadow-inner bg-slate-100"
                  onError={(e) => {
                    // This fallback handles cases where the local file isn't found
                    e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=400&h=400&q=80";
                  }}
                />
              </div>
            </div>

            {/* Text Content */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Who I Am</h3>
              <p className="text-slate-600 leading-relaxed text-lg mb-6">
                I am a Computer Science graduate with a relentless passion for Artificial Intelligence.
                However, I understand that great AI starts with great data. That is why I have specialized
                in <strong>Data Cleaning, Automation, and SQL Pipelines</strong>.
              </p>
              <p className="text-slate-600 leading-relaxed text-lg">
                My goal is to build the reliable data infrastructures that future AI models will rely on.
                Whether it's scraping messy web data, automating boring spreadsheets, or setting up
                robust databases, I take pride in the "plumbing" of data science.
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-slate-800 mb-6 px-2">Technical Arsenal</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md border-t-4 border-royal-600 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-slate-50 rounded-full border border-slate-100">
                  {category.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-800">{category.title}</h4>
              </div>
              <ul className="space-y-3">
                {category.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center text-slate-600 bg-slate-50 px-3 py-2 rounded-lg">
                    <div className="w-2 h-2 bg-royal-500 rounded-full mr-3"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
