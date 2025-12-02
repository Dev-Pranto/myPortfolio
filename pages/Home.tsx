import React from 'react';
import { ArrowRight, Moon, Database, Terminal, Brain } from 'lucide-react';
import { Page } from '../types';

interface HomeProps {
  setActivePage: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ setActivePage }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-4xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28 text-center">
              <div className="text-center">
                {/* Badge */}
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-medium mb-6 animate-fade-in-up">
                  <Moon size={14} className="mr-2" />
                  Available for Night Shift Roles
                </div>

                <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
                  <span className="block">Hi, I am</span>{' '}
                  <span className="block text-royal-600 mt-1">Sk Hamim Ishthiaque Pranto</span>
                </h1>
                
                <p className="mt-6 text-base text-slate-500 sm:text-lg md:text-xl max-w-2xl mx-auto">
                  CSE Graduate specializing in Python Automation, SQL Pipelines, and Machine Learning. 
                  I bridge the gap between raw data and intelligent systems.
                </p>

                <div className="mt-8 flex justify-center gap-4">
                  <div className="rounded-md shadow">
                    <button
                      onClick={() => setActivePage('projects')}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-royal-600 hover:bg-royal-700 md:py-4 md:text-lg transition-all"
                    >
                      View Projects
                      <ArrowRight size={20} className="ml-2" />
                    </button>
                  </div>
                  <div className="">
                    <button
                      onClick={() => setActivePage('contact')}
                      className="w-full flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-md text-royal-700 bg-white hover:bg-slate-50 md:py-4 md:text-lg transition-all"
                    >
                      Contact Me
                    </button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Value Proposition Strip */}
      <div className="bg-slate-50 border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="p-3 bg-royal-100 text-royal-600 rounded-full mb-4">
                <Database size={24} />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Data Automation Specialist</h3>
              <p className="mt-2 text-slate-500 text-sm">
                Streamlining workflows and reducing manual entry with Python & SQL.
              </p>
            </div>
             <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-full mb-4">
                 <Terminal size={24} />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Backend Engineering</h3>
              <p className="mt-2 text-slate-500 text-sm">
                 Building robust APIs and data pipelines that power modern applications.
              </p>
            </div>
             <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="p-3 bg-teal-100 text-teal-600 rounded-full mb-4">
                 <Brain size={24} />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">AI Engineering</h3>
              <p className="mt-2 text-slate-500 text-sm">
                 Building next-gen applications with LLMs, RAG pipelines, and Generative AI.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;