'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Paperclip, 
  X, 
  User, 
  Building2, 
  Mail, 
  Phone, 
  Globe, 
  FileText, 
  Target, 
  Clock, 
  Sparkles, 
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Network,
  Zap
} from 'lucide-react'

const collaborationOptions = [
  { id: 'ai-consulting', label: 'AI Consulting' },
  { id: 'data-analytics', label: 'Data Analytics' },
  { id: 'product-development', label: 'Product Development' },
  { id: 'research-collaboration', label: 'Research' },
  { id: 'technology-integration', label: 'Tech Integration' },
  { id: 'investment-funding', label: 'Investment' },
  { id: 'other', label: 'Other' },
]

const initialState = {
  fullName: '',
  companyName: '',
  role: '',
  email: '',
  phone: '',
  website: '',
  collaborationTypes: [] as string[],
  otherCollaboration: '',
  idea: '',
  objective: '',
  timeline: '',
  attachment: null as File | null,
}

const CollaborationForm = () => {
  const [formData, setFormData] = useState(initialState)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [fileName, setFileName] = useState('')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleCheckboxChange = (optionId: string) => {
    setFormData((previous) => {
      const selected = new Set(previous.collaborationTypes)
      if (selected.has(optionId)) {
        selected.delete(optionId)
      } else {
        selected.add(optionId)
      }
      return { ...previous, collaborationTypes: Array.from(selected) }
    })
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setErrorMessage('File size must be less than 10MB')
        setStatus('error')
        return
      }
      setFormData((previous) => ({ ...previous, attachment: file }))
      setFileName(file.name)
    }
  }

  const removeFile = () => {
    setFormData((previous) => ({ ...previous, attachment: null }))
    setFileName('')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formData.fullName || !formData.email || !formData.role || !formData.companyName || !formData.phone) {
      setErrorMessage('Please complete all required fields.')
      setStatus('error')
      return
    }
    if (formData.collaborationTypes.length === 0) {
      setErrorMessage('Select at least one collaboration type.')
      setStatus('error')
      return
    }

    try {
      setStatus('loading')
      setErrorMessage('')

      const submitData = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'collaborationTypes') {
          submitData.append(key, JSON.stringify(value))
        } else if (key === 'attachment' && value) {
          submitData.append('attachment', value as File)
        } else if (value !== null) {
          submitData.append(key, value as string)
        }
      })

      const response = await fetch('/api/collaboration', {
        method: 'POST',
        body: submitData,
      })

      if (!response.ok) {
        const data = await response.json().catch(() => null)
        throw new Error(data?.error ?? 'Unable to send your request. Please try again later.')
      }

      setStatus('success')
      setFormData(initialState)
      setFileName('')
    } catch (error: any) {
      setStatus('error')
      setErrorMessage(error.message ?? 'Unexpected error occurred.')
    }
  }

  const inputClass =
    'w-full px-5 py-4 bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-0 transition-all duration-300 font-serif'
  const labelClass = 'block text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest'

  return (
    <section id="collaborate-form" className="relative py-32 bg-white overflow-hidden">
      {/* Premium Industrial Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        {/* Coordinate Markers */}
        <div className="absolute top-10 left-10 text-[10px] text-slate-300 font-mono rotate-90 origin-left tracking-widest uppercase opacity-30">
          PROJECT // COLLABORATION // INITIATION
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Panel: Strategic Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 sticky top-32"
          >
            <div className="border-l-4 border-blue-600 pl-8 mb-12">
              <h2 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6 tracking-tight leading-[1.1]">
                Let&apos;s Architect the
                <br />
                <span className="text-blue-600 italic">Future</span> Together
              </h2>
              <p className="text-xl text-slate-500 font-serif italic leading-relaxed">
                We don&apos;t just build projects; we forge strategic technological alliances that redefine industry standards.
              </p>
            </div>

            <div className="space-y-10">
              {[
                { 
                  icon: Cpu, 
                  title: 'Custom AI Architectures', 
                  desc: 'Tailored deep learning models designed for your specific enterprise constraints.' 
                },
                { 
                  icon: Network, 
                  title: 'Seamless Integration', 
                  desc: 'Professional deployment of AI solutions into your existing technical ecosystem.' 
                },
                { 
                  icon: Zap, 
                  title: 'Accelerated R&D', 
                  desc: 'Leverage our core research assets to bypass months of development time.' 
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1 font-serif uppercase tracking-tight">{item.title}</h4>
                    <p className="text-slate-500 font-serif italic text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 pt-12 border-t border-slate-100">
              <div className="flex items-center gap-4 text-slate-400 font-mono text-[10px] uppercase tracking-widest">
                <span>Direct Access // </span>
                <a href="mailto:partners@perfionix.ai" className="text-blue-600 hover:underline">partners@perfionix.ai</a>
              </div>
            </div>
          </motion.div>

          {/* Right Panel: The Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="bg-white border border-slate-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)] p-10 md:p-14 relative">
              <div className="mb-12">
                <h3 className="text-3xl font-serif text-slate-900 mb-2">Initialize Your Project</h3>
                <p className="text-slate-400 font-serif italic">Complete the technical brief below to begin our evaluation.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-10">
                {/* Section 1: Contact */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-mono text-blue-600">01</span>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-[0.2em]">Partner Intelligence</h4>
                    <div className="flex-1 h-[1px] bg-slate-100" />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className={labelClass}>Full Name</label>
                      <input name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="Full Name" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Company Entity</label>
                      <input name="companyName" value={formData.companyName} onChange={handleChange} required placeholder="Company Name" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Professional Role</label>
                      <input name="role" value={formData.role} onChange={handleChange} required placeholder="Role" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Enterprise Email</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Email" className={inputClass} />
                    </div>
                  </div>
                </div>

                {/* Section 2: Type */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-mono text-blue-600">02</span>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-[0.2em]">Strategic Focus</h4>
                    <div className="flex-1 h-[1px] bg-slate-100" />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {collaborationOptions.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleCheckboxChange(option.id)}
                        className={`px-6 py-3 border text-xs font-bold uppercase tracking-widest transition-all duration-500 ${
                          formData.collaborationTypes.includes(option.id)
                            ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20'
                            : 'bg-white border-slate-200 text-slate-400 hover:border-blue-600 hover:text-blue-600'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section 3: Project Details */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-mono text-blue-600">03</span>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-[0.2em]">Technical Brief</h4>
                    <div className="flex-1 h-[1px] bg-slate-100" />
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className={labelClass}>Describe your vision</label>
                      <textarea
                        name="idea"
                        value={formData.idea}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Define the scope and core objectives of the proposed collaboration..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className={labelClass}>Deployment Timeline</label>
                        <select
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleChange}
                          className={`${inputClass} appearance-none cursor-pointer`}
                        >
                          <option value="">Select Priority</option>
                          <option value="immediate">Immediate (1-2 weeks)</option>
                          <option value="short">Short-term (1-3 months)</option>
                          <option value="medium">Medium-term (3-6 months)</option>
                          <option value="long">Long-term (6+ months)</option>
                          <option value="flexible">Flexible</option>
                        </select>
                      </div>

                      <div>
                        <label className={labelClass}>Supporting Assets</label>
                        <input type="file" id="attachment" onChange={handleFileChange} className="hidden" />
                        {!fileName ? (
                          <label
                            htmlFor="attachment"
                            className="flex items-center justify-between w-full px-5 py-4 border border-dashed border-slate-200 text-slate-400 hover:border-blue-600 hover:text-blue-600 transition-all duration-300 cursor-pointer"
                          >
                            <span className="text-sm font-serif italic">Attach Documentation</span>
                            <Paperclip className="w-4 h-4" />
                          </label>
                        ) : (
                          <div className="flex items-center justify-between px-5 py-4 bg-slate-50 border border-slate-100">
                            <span className="text-sm font-bold text-blue-600 truncate">{fileName}</span>
                            <button type="button" onClick={removeFile} className="text-red-500 hover:text-red-600 transition">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status & Submit */}
                <div className="pt-6">
                  <AnimatePresence>
                    {status === 'error' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-600 text-sm font-serif italic">
                        {errorMessage}
                      </motion.div>
                    )}
                    {status === 'success' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-600 text-blue-600 text-sm font-serif italic">
                        Technical brief submitted. Our strategic team will respond within 48 hours.
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="group relative flex items-center justify-between w-full p-6 bg-slate-900 text-white font-serif text-lg hover:bg-blue-600 transition-all duration-500 shadow-xl"
                  >
                    <span>{status === 'loading' ? 'Processing Initiation...' : 'Initialize Strategic Partnership'}</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default CollaborationForm
