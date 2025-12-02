import React from 'react';
import { Mail, Linkedin, Github, Clock, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-3xl w-full">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-royal-600 px-8 py-10 text-center">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Let's Connect</h2>
            <p className="mt-3 text-royal-100 text-lg">
              Open to Data Automation and AI Operations roles.
            </p>
          </div>
          
          <div className="px-8 py-10">
            <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="font-semibold text-green-900">Ready to Join Immediately</h4>
                <p className="text-green-800 text-sm mt-1">
                  I am available for the AI Scribe Operations team and willing to work night shifts.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-2">Contact Details</h3>
                
                <a href="mailto:hamimishthiaque@gmail.com" className="flex items-center gap-4 group p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="p-3 bg-royal-100 text-royal-600 rounded-full group-hover:bg-royal-600 group-hover:text-white transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-slate-500 font-medium">Email</span>
                    <span className="block text-slate-900 font-semibold">hamimishthiaque@gmail.com</span>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/pranto-ai/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="p-3 bg-blue-100 text-blue-700 rounded-full group-hover:bg-blue-700 group-hover:text-white transition-colors">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-slate-500 font-medium">LinkedIn</span>
                    <span className="block text-slate-900 font-semibold">linkedin.com/in/pranto-ai</span>
                  </div>
                </a>

                <a href="https://github.com/Dev-Pranto/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="p-3 bg-slate-100 text-slate-800 rounded-full group-hover:bg-slate-800 group-hover:text-white transition-colors">
                    <Github size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-slate-500 font-medium">GitHub</span>
                    <span className="block text-slate-900 font-semibold">github.com/Dev-Pranto</span>
                  </div>
                </a>
              </div>

              {/* Availability Box */}
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4 text-slate-800 font-bold text-lg">
                  <Clock size={20} className="text-royal-600" />
                  <span>Current Availability</span>
                </div>
                <ul className="space-y-3">
                  <li className="flex justify-between text-sm">
                    <span className="text-slate-500">Status</span>
                    <span className="font-semibold text-green-600">Actively Applying</span>
                  </li>
                  <li className="flex justify-between text-sm">
                    <span className="text-slate-500">Timezone</span>
                    <span className="font-semibold text-slate-800">Available for US/EU Shifts</span>
                  </li>
                  <li className="flex justify-between text-sm">
                    <span className="text-slate-500">Notice Period</span>
                    <span className="font-semibold text-slate-800">Immediate</span>
                  </li>
                </ul>
                <a 
                  href="mailto:hamimishthiaque@gmail.com?subject=Inquiry from Portfolio Website"
                  className="mt-8 w-full block text-center bg-royal-600 text-white py-3 rounded-lg font-bold shadow-md hover:bg-royal-700 transition-transform active:scale-95"
                >
                  Send Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;