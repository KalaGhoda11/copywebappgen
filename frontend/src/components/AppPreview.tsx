'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Smartphone, Monitor, Tablet } from 'lucide-react'

interface PreviewScreen {
  name: string
  description: string
  preview_image: string
}

interface AppPreviewProps {
  projectId: string
  appName: string
  templateName: string
  screens: PreviewScreen[]
  features: string[]
  colorTheme: {
    primary: string
    secondary: string
    accent: string
  }
  stats: {
    screens: number
    components: number
    lines_of_code: number
  }
}

export default function AppPreview({
  projectId,
  appName,
  templateName,
  screens,
  features,
  colorTheme,
  stats
}: AppPreviewProps) {
  const [selectedDevice, setSelectedDevice] = React.useState<'mobile' | 'tablet'>('mobile')
  const [selectedScreen, setSelectedScreen] = React.useState(0)

  return (
    <div className="bg-black/50 border border-green-500/30 rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white font-mono">App Preview</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedDevice('mobile')}
            className={`p-2 rounded font-mono transition-colors ${
              selectedDevice === 'mobile'
                ? 'bg-green-500 text-black'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
          >
            <Smartphone className="h-4 w-4" />
          </button>
          <button
            onClick={() => setSelectedDevice('tablet')}
            className={`p-2 rounded font-mono transition-colors ${
              selectedDevice === 'tablet'
                ? 'bg-green-500 text-black'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
          >
            <Tablet className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device Mockup */}
        <div className="flex justify-center">
          <div
            className={`relative bg-gray-900 rounded-[2rem] p-4 ${
              selectedDevice === 'mobile'
                ? 'w-64 h-[32rem]'
                : 'w-80 h-96'
            }`}
          >
            {/* Device Frame */}
            <div className="w-full h-full bg-white rounded-[1.5rem] overflow-hidden relative">
              {/* Status Bar */}
              <div className="bg-gray-900 h-6 flex items-center justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-2 bg-white rounded-sm opacity-80"></div>
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                  <div className="w-4 h-2 bg-white rounded-sm opacity-60"></div>
                </div>
              </div>
              
              {/* Screen Content */}
              <div className="h-full relative">
                <img
                  src={screens[selectedScreen]?.preview_image}
                  alt={screens[selectedScreen]?.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Bottom Tab Bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-gray-800 h-16 flex items-center justify-center">
                  <div className="flex gap-4">
                    <div className="w-6 h-6 bg-blue-400 rounded opacity-80"></div>
                    <div className="w-6 h-6 bg-gray-400 rounded opacity-50"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* App Details */}
        <div className="space-y-4">
          <div>
            <h4 className="text-lg font-semibold text-white mb-2 font-mono">{appName}</h4>
            <p className="text-green-400 text-sm font-mono">{templateName} Template</p>
          </div>

          {/* Screen Navigation */}
          <div>
            <h5 className="text-sm font-medium text-green-400 mb-2 font-mono">Screens</h5>
            <div className="flex flex-wrap gap-2">
              {screens.map((screen, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedScreen(index)}
                  className={`px-3 py-1 text-xs rounded font-mono transition-colors ${
                    selectedScreen === index
                      ? 'bg-green-500 text-black'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {screen.name}
                </button>
              ))}
            </div>
            <p className="text-gray-400 text-xs mt-2 font-mono">
              {screens[selectedScreen]?.description}
            </p>
          </div>

          {/* Features */}
          <div>
            <h5 className="text-sm font-medium text-green-400 mb-2 font-mono">Features</h5>
            <div className="flex flex-wrap gap-1">
              {features.slice(0, 6).map((feature, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs bg-green-500/20 text-green-400 rounded font-mono"
                >
                  {feature}
                </span>
              ))}
              {features.length > 6 && (
                <span className="px-2 py-1 text-xs bg-gray-700 text-gray-400 rounded font-mono">
                  +{features.length - 6} more
                </span>
              )}
            </div>
          </div>

          {/* Color Theme */}
          <div>
            <h5 className="text-sm font-medium text-green-400 mb-2 font-mono">Color Theme</h5>
            <div className="flex gap-2">
              <div
                className="w-6 h-6 rounded border border-gray-600"
                style={{ backgroundColor: colorTheme.primary }}
                title="Primary"
              ></div>
              <div
                className="w-6 h-6 rounded border border-gray-600"
                style={{ backgroundColor: colorTheme.secondary }}
                title="Secondary"
              ></div>
              <div
                className="w-6 h-6 rounded border border-gray-600"
                style={{ backgroundColor: colorTheme.accent }}
                title="Accent"
              ></div>
            </div>
          </div>

          {/* Stats */}
          <div>
            <h5 className="text-sm font-medium text-green-400 mb-2 font-mono">Code Stats</h5>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-white font-bold font-mono">{stats.screens}</div>
                <div className="text-xs text-gray-400 font-mono">Screens</div>
              </div>
              <div className="text-center">
                <div className="text-white font-bold font-mono">{stats.components}</div>
                <div className="text-xs text-gray-400 font-mono">Components</div>
              </div>
              <div className="text-center">
                <div className="text-white font-bold font-mono">{stats.lines_of_code}</div>
                <div className="text-xs text-gray-400 font-mono">Lines</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-700">
            <p className="text-xs text-gray-500 font-mono">
              Project ID: {projectId}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
