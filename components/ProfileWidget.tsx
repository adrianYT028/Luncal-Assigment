'use client'

import { useState } from 'react'
import { HelpCircle } from 'lucide-react'

type TabType = 'about' | 'experiences' | 'recommended'

interface TabContent {
  about: string
  experiences: string
  recommended: string
}

const tabData: TabContent = {
  about: "Full-Stack Developer with hands-on experience building MERN applications, Node.js/Express backends, and React-based UIs. Improved reporting speed by 35% and reduced API latency by 40% in production deployments. Skilled in cloud and serverless architectures, with a focus on clean code and collaborative agile development. Passionate about creating efficient, scalable solutions that solve real-world problems.",
  experiences: "Full-Stack Developer with hands-on experience building MERN applications, Node.js/Express backends, and React-based UIs. Improved reporting speed by 35% and reduced API latency by 40% in production deployments. Skilled in cloud and serverless architectures, with a focus on clean code and collaborative agile development. Passionate about creating efficient, scalable solutions that solve real-world problems.",
  recommended: "Full-Stack Developer with hands-on experience building MERN applications, Node.js/Express backends, and React-based UIs. Improved reporting speed by 35% and reduced API latency by 40% in production deployments. Skilled in cloud and serverless architectures, with a focus on clean code and collaborative agile development. Passionate about creating efficient, scalable solutions that solve real-world problems."
}

export default function ProfileWidget() {
  const [activeTab, setActiveTab] = useState<TabType>('about')

  const getIndicatorPosition = () => {
    switch (activeTab) {
      case 'about':
        return 'left-1.5'
      case 'experiences':
        return 'left-[calc(33.333%+0.25rem)]'
      case 'recommended':
        return 'left-[calc(66.666%+0.5rem)]'
    }
  }

  return (
    <div className="bg-dark-bg rounded-[18px] shadow-widget p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <HelpCircle className="w-6 h-6 text-gray-400 flex-shrink-0 -ml-1" />
        
        <div className="flex bg-darker-bg rounded-[20px] p-1.5 gap-1.5 flex-1 relative">
          <div 
            className={`absolute top-1.5 bottom-1.5 w-[calc(33.333%-0.5rem)] bg-tab-active rounded-[15px] shadow-[0_15px_35px_rgba(0,0,0,0.8),0_10px_20px_rgba(0,0,0,0.6),0_5px_10px_rgba(0,0,0,0.5),0_2px_4px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.15)] transition-all duration-500 ease-in-out ${getIndicatorPosition()}`}
          />
          
          <button
            onClick={() => setActiveTab('about')}
            className={`flex-1 py-2.5 rounded-[15px] text-base font-medium transition-all duration-200 relative z-10 overflow-hidden group ${
              activeTab === 'about' ? 'text-white' : 'text-gray-400'
            }`}
          >
            {activeTab !== 'about' && (
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/3 to-white/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            )}
            <span className="relative">About Me</span>
          </button>
          <button
            onClick={() => setActiveTab('experiences')}
            className={`flex-1 py-2.5 rounded-[15px] text-base font-medium transition-all duration-200 relative z-10 overflow-hidden group ${
              activeTab === 'experiences' ? 'text-white' : 'text-gray-400'
            }`}
          >
            {activeTab !== 'experiences' && (
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/3 to-white/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            )}
            <span className="relative">Experiences</span>
          </button>
          <button
            onClick={() => setActiveTab('recommended')}
            className={`flex-1 py-2.5 rounded-[15px] text-base font-medium transition-all duration-200 relative z-10 overflow-hidden group ${
              activeTab === 'recommended' ? 'text-white' : 'text-gray-400'
            }`}
          >
            {activeTab !== 'recommended' && (
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/3 to-white/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            )}
            <span className="relative">Recommended</span>
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden ml-9">
        <div className="max-h-[240px] overflow-y-auto pr-2">
          <p className="text-gray-400 leading-relaxed text-base whitespace-pre-line">
            {tabData[activeTab]}
          </p>
        </div>
      </div>
    </div>
  )
}
