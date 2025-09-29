'use client'

import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import { 
  Smartphone, 
  Zap, 
  ArrowLeft, 
  Loader2, 
  CheckCircle, 
  Download,
  Code,
  Play,
  Eye,
  Palette,
  Users,
  ShoppingCart,
  MessageCircle,
  Calendar,
  Camera,
  Music,
  GamepadIcon,
  Heart,
  BookOpen,
  MapPin,
  Terminal,
  Cpu,
  Rocket
} from 'lucide-react'
import Link from 'next/link'
import AppPreview from '../../src/components/AppPreview'

interface FormData {
  prompt: string
  app_name: string
  template_id?: string
  features: string[]
}

interface Template {
  id: string
  template_id: string
  name: string
  description: string
  category: string
  features: string[]
  preview_image?: string
}

interface GeneratedApp {
  project_id: string
  app_name: string
  template_used: string
  generated_code: Record<string, string>
  ai_analysis: string
  build_status: string
  message: string
}

interface AppPreviewData {
  projectId: string
  appName: string
  templateName: string
  screens: {
    name: string
    description: string
    preview_image: string
  }[]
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

const templateIcons: Record<string, any> = {
  social_media: Users,
  ecommerce: ShoppingCart,
  productivity: Calendar,
  messaging: MessageCircle,
  photography: Camera,
  music: Music,
  gaming: GamepadIcon,
  health: Heart,
  education: BookOpen,
  travel: MapPin
}

const commonFeatures = [
  'User Authentication',
  'Push Notifications',
  'Offline Support',
  'Social Media Integration',
  'Payment Integration',
  'Camera/Photo Upload',
  'Location Services',
  'Real-time Chat',
  'Data Analytics',
  'Dark Mode',
  'Multi-language Support',
  'Cloud Sync'
]

export default function GenerateAppPage() {
  const [step, setStep] = useState(1)
  const [templates, setTemplates] = useState<Template[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [generatedApp, setGeneratedApp] = useState<GeneratedApp | null>(null)
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [previewData, setPreviewData] = useState<AppPreviewData | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>()

  const watchedPrompt = watch('prompt', '')
  const watchedAppName = watch('app_name', '')

  useEffect(() => {
    fetchTemplates()
  }, [])

  const fetchTemplates = async () => {
    try {
      const response = await axios.get('/api/templates')
      setTemplates(response.data.templates || [])
    } catch (error) {
      console.error('Error fetching templates:', error)
      toast.error('Failed to load templates')
    }
  }

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)
    try {
      const requestData = {
        prompt: data.prompt,
        app_name: data.app_name,
        template_id: selectedTemplate || undefined,
        features: selectedFeatures
      }

      const response = await axios.post('/api/generate', requestData)
      
      if (response.data.success) {
        setGeneratedApp(response.data)
        setStep(4)
        toast.success('App forged successfully!')
      } else {
        throw new Error(response.data.message || 'Failed to forge app')
      }
    } catch (error: any) {
      console.error('Error generating app:', error)
      toast.error(error.response?.data?.detail || 'Failed to forge app')
    } finally {
      setIsLoading(false)
    }
  }

  const handleBuildAPK = async () => {
    if (!generatedApp) return
    
    setIsLoading(true)
    try {
      const response = await axios.post(`/api/build/${generatedApp.project_id}`)
      
      if (response.data.success) {
        setGeneratedApp(prev => prev ? {
          ...prev,
          build_status: 'completed',
          apk_url: response.data.apk_url
        } : null)
        toast.success('APK forged successfully!')
      } else {
        throw new Error(response.data.message || 'Failed to build APK')
      }
    } catch (error: any) {
      console.error('Error building APK:', error)
      toast.error(error.response?.data?.detail || 'Failed to build APK')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownloadAPK = () => {
    if (!generatedApp?.project_id) return
    
    const downloadUrl = `/api/download/${generatedApp.project_id}/app.apk`
    window.open(downloadUrl, '_blank')
    toast.success('APK download started!')
  }

  const handleDownloadSource = () => {
    if (!generatedApp?.project_id) return
    
    const downloadUrl = `/api/download/${generatedApp.project_id}/source.zip`
    window.open(downloadUrl, '_blank')
    toast.success('Source code download started!')
  }

  const fetchPreviewData = async (projectId: string) => {
    try {
      const response = await axios.get(`/api/preview/${projectId}`)
      if (response.data.success) {
        setPreviewData(response.data.preview)
      }
    } catch (error) {
      console.error('Error fetching preview:', error)
      toast.error('Failed to load app preview')
    }
  }

  const handleShowPreview = async () => {
    if (!generatedApp?.project_id) return
    
    if (!previewData) {
      await fetchPreviewData(generatedApp.project_id)
    }
    setShowPreview(true)
  }

  const toggleFeature = (feature: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feature) 
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    )
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-white mb-2 font-mono">Describe Your App</h2>
              <p className="text-gray-400 font-mono">Tell us what type of CRUD app you want to build. Be as detailed as possible.</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-green-400 mb-2 font-mono">
                App Description *
              </label>
              <textarea
                {...register('prompt', { required: 'App description is required' })}
                className="w-full bg-black/50 border border-green-500/30 rounded-lg p-4 text-white font-mono focus:border-green-400 focus:outline-none resize-none h-32"
                placeholder="I want to build a task management CRUD app that allows users to create, read, update, and delete tasks. Users should be able to organize tasks by categories, set priorities, and track completion status. It should have a clean, modern design..."
              />
              {errors.prompt && (
                <p className="text-red-400 text-sm mt-1 font-mono">{errors.prompt.message}</p>
              )}
              <div className="text-sm text-gray-500 mt-1 font-mono">
                {watchedPrompt.length}/1000 characters
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-green-400 mb-2 font-mono">
                App Name *
              </label>
              <input
                {...register('app_name', { required: 'App name is required' })}
                className="w-full bg-black/50 border border-green-500/30 rounded-lg p-4 text-white font-mono focus:border-green-400 focus:outline-none"
                placeholder="My Awesome App"
              />
              {errors.app_name && (
                <p className="text-red-400 text-sm mt-1 font-mono">{errors.app_name.message}</p>
              )}
            </div>

            <div className="flex justify-between">
              <Link href="/" className="bg-gray-700 hover:bg-gray-600 text-white font-bold px-6 py-3 rounded font-mono transition-colors flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={!watchedPrompt.trim() || !watchedAppName.trim()}
                className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded font-mono transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Choose Template
              </button>
            </div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-white mb-2 font-mono">Choose a Template</h2>
              <p className="text-gray-400 font-mono">Select a template that best matches your app idea, or let AI choose automatically.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div 
                className={`bg-black/50 border rounded-lg p-6 cursor-pointer transition-all duration-200 hover:border-green-400/60 ${
                  selectedTemplate === '' ? 'border-green-400 bg-green-500/10' : 'border-green-500/30'
                }`}
                onClick={() => setSelectedTemplate('')}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2 font-mono">AI Auto-Select</h3>
                <p className="text-sm text-gray-400 font-mono">Let AI choose the best template based on your description</p>
              </div>
              
              {templates.map((template) => {
                const Icon = templateIcons[template.template_id] || Smartphone
                return (
                  <div
                    key={template.id}
                    className={`bg-black/50 border rounded-lg p-6 cursor-pointer transition-all duration-200 hover:border-green-400/60 ${
                      selectedTemplate === template.template_id ? 'border-green-400 bg-green-500/10' : 'border-green-500/30'
                    }`}
                    onClick={() => setSelectedTemplate(template.template_id)}
                  >
                    <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-green-400" />
                    </div>
                    <h3 className="font-semibold text-white mb-2 font-mono">{template.name}</h3>
                    <p className="text-sm text-gray-400 mb-3 font-mono">{template.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {template.features.slice(0, 3).map((feature) => (
                        <span key={feature} className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded font-mono">
                          {feature}
                        </span>
                      ))}
                      {template.features.length > 3 && (
                        <span className="text-xs text-gray-500 font-mono">+{template.features.length - 3} more</span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="bg-gray-700 hover:bg-gray-600 text-white font-bold px-6 py-3 rounded font-mono transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded font-mono transition-colors"
              >
                Add Features
              </button>
            </div>
          </motion.div>
        )

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-white mb-2 font-mono">Select Features</h2>
              <p className="text-gray-400 font-mono">Choose additional features for your app. AI will implement them automatically.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {commonFeatures.map((feature) => (
                <div
                  key={feature}
                  className={`p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedFeatures.includes(feature)
                      ? 'border-green-400 bg-green-500/10 text-green-400'
                      : 'border-green-500/30 hover:border-green-400/60 text-gray-300'
                  }`}
                  onClick={() => toggleFeature(feature)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium font-mono">{feature}</span>
                    {selectedFeatures.includes(feature) && (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-green-500/10 border border-green-400/30 rounded-lg p-4">
              <p className="text-sm text-green-400 font-mono">
                <strong>Selected:</strong> {selectedFeatures.length} features
                {selectedFeatures.length > 0 && (
                  <span className="block mt-1 text-green-300">
                    {selectedFeatures.join(', ')}
                  </span>
                )}
              </p>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="bg-gray-700 hover:bg-gray-600 text-white font-bold px-6 py-3 rounded font-mono transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded font-mono transition-colors flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Forging App...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    Forge App
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2 font-mono">App Forged Successfully!</h2>
              <p className="text-gray-400 font-mono">{generatedApp?.message}</p>
            </div>

            {generatedApp && (
              <div className="bg-black/50 border border-green-500/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4 font-mono">App Details</h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-green-400 font-mono">App Name:</span>
                    <p className="text-white font-mono">{generatedApp.app_name}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-green-400 font-mono">Template Used:</span>
                    <p className="text-white font-mono">{generatedApp.template_used}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-green-400 font-mono">Project ID:</span>
                    <p className="text-white font-mono">{generatedApp.project_id}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-green-400 font-mono">Build Status:</span>
                    <span className={`inline-block px-2 py-1 text-xs rounded-full font-mono ${
                      generatedApp.build_status === 'completed' 
                        ? 'bg-green-500/20 text-green-400'
                        : generatedApp.build_status === 'building'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {generatedApp.build_status}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* App Preview */}
            {showPreview && previewData && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6"
              >
                <AppPreview
                  projectId={previewData.projectId}
                  appName={previewData.appName}
                  templateName={previewData.templateName}
                  screens={previewData.screens}
                  features={previewData.features}
                  colorTheme={previewData.colorTheme}
                  stats={previewData.stats}
                />
              </motion.div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleShowPreview}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded font-mono transition-colors flex items-center gap-2 flex-1 justify-center"
              >
                <Eye className="h-4 w-4" />
                Preview App
              </button>
              
              <button
                onClick={handleDownloadSource}
                className="bg-gray-700 hover:bg-gray-600 text-white font-bold px-6 py-3 rounded font-mono transition-colors flex items-center gap-2 flex-1 justify-center"
              >
                <Code className="h-4 w-4" />
                Download Source Code
              </button>
              
              {generatedApp?.build_status === 'completed' ? (
                <button
                  onClick={handleDownloadAPK}
                  className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded font-mono transition-colors flex items-center gap-2 flex-1 justify-center"
                >
                  <Download className="h-4 w-4" />
                  Download APK
                </button>
              ) : (
                <button
                  onClick={handleBuildAPK}
                  disabled={isLoading}
                  className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded font-mono transition-colors flex items-center gap-2 flex-1 justify-center"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Building APK...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      Build APK
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="text-center">
              <Link href="/generate" className="bg-gray-700 hover:bg-gray-600 text-white font-bold px-6 py-3 rounded font-mono transition-colors">
                Forge Another App
              </Link>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Navigation */}
      <nav className="bg-black/90 backdrop-blur-md border-b border-green-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Terminal className="h-8 w-8 text-green-400" />
              <span className="text-xl font-bold text-green-400 font-mono">ScriptKiddos</span>
              <span className="text-xl font-bold text-white font-mono"> Appforger</span>
            </Link>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-400 font-mono">Step {step} of 4</div>
              <div className="w-32 bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleSubmit(onSubmit)}>
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </form>
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <div className="bg-gray-900 border border-green-500/30 rounded-xl p-8 max-w-md mx-4 text-center">
              <div className="flex justify-center space-x-1 mb-4">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.6s'}}></div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 font-mono">
                {step === 3 ? 'Forging Your App' : 'Building APK'}
              </h3>
              <p className="text-gray-400 font-mono text-sm">
                {step === 3 
                  ? 'Our AI is creating your mobile app. This may take a few moments...' 
                  : 'Building your APK file. This may take a few minutes...'
                }
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
