'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Paperclip, X, User, Building2, Mail, Phone, Globe, FileText, Target, Clock, Sparkles, ArrowRight } from 'lucide-react'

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
    'w-full px-4 py-3.5 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.05] transition-all duration-300'
  const inputWithIconClass = `${inputClass} pl-11`
  const labelClass = 'block text-sm font-medium text-slate-400 mb-2'

  return (
    <section id="collaborate-form" className="relative py-24 bg-[#050507] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-orange-500/[0.04] to-transparent rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-300">Get Started</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Tell Us About Your{' '}
            <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">Project</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Fill out the form below and our team will get back to you within 48 hours
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Contact Info Section */}
            <div className="rounded-[24px] bg-gradient-to-br from-slate-900/90 to-slate-800/50 border border-white/[0.06] p-6 md:p-8">
              <div className="flex items-center gap-3 mb-7">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#f9731615', border: '1px solid #f9731625' }}
                >
                  <User className="w-5 h-5 text-orange-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Contact Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <div className="relative">
                    <input name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="Your name" className={inputWithIconClass} />
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Company *</label>
                  <div className="relative">
                    <input name="companyName" value={formData.companyName} onChange={handleChange} required placeholder="Your company" className={inputWithIconClass} />
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Role *</label>
                  <input name="role" value={formData.role} onChange={handleChange} required placeholder="CEO, CTO, Product Manager..." className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Email *</label>
                  <div className="relative">
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@company.com" className={inputWithIconClass} />
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Phone *</label>
                  <div className="relative">
                    <input name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 1234567890" className={inputWithIconClass} />
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Website / LinkedIn</label>
                  <div className="relative">
                    <input name="website" value={formData.website} onChange={handleChange} placeholder="https://..." className={inputWithIconClass} />
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Collaboration Type */}
            <div className="rounded-[24px] bg-gradient-to-br from-slate-900/90 to-slate-800/50 border border-white/[0.06] p-6 md:p-8">
              <div className="flex items-center gap-3 mb-7">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#f43f5e15', border: '1px solid #f43f5e25' }}
                >
                  <Target className="w-5 h-5 text-rose-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Collaboration Type *</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {collaborationOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleCheckboxChange(option.id)}
                    className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                      formData.collaborationTypes.includes(option.id)
                        ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-500/20'
                        : 'bg-white/[0.03] text-slate-400 border border-white/[0.08] hover:border-orange-500/30 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {formData.collaborationTypes.includes('other') && (
                <div className="mt-4">
                  <input
                    name="otherCollaboration"
                    value={formData.otherCollaboration}
                    onChange={handleChange}
                    placeholder="Please specify..."
                    className={inputClass}
                  />
                </div>
              )}
            </div>

            {/* Project Details */}
            <div className="rounded-[24px] bg-gradient-to-br from-slate-900/90 to-slate-800/50 border border-white/[0.06] p-6 md:p-8">
              <div className="flex items-center gap-3 mb-7">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#a855f715', border: '1px solid #a855f725' }}
                >
                  <FileText className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Project Details</h3>
              </div>

              <div className="space-y-5">
                <div>
                  <label className={labelClass}>Describe your idea / proposal *</label>
                  <textarea
                    name="idea"
                    value={formData.idea}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell us about your vision and what you'd like to build together..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div>
                  <label className={labelClass}>Objective of collaboration *</label>
                  <textarea
                    name="objective"
                    value={formData.objective}
                    onChange={handleChange}
                    required
                    rows={3}
                    placeholder="What do you hope to achieve through this partnership?"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Timeline</label>
                    <div className="relative">
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className={`${inputWithIconClass} appearance-none cursor-pointer`}
                      >
                        <option value="" className="bg-[#0b0b10]">Select timeline</option>
                        <option value="immediate" className="bg-[#0b0b10]">Immediate (1-2 weeks)</option>
                        <option value="short" className="bg-[#0b0b10]">Short-term (1-3 months)</option>
                        <option value="medium" className="bg-[#0b0b10]">Medium-term (3-6 months)</option>
                        <option value="long" className="bg-[#0b0b10]">Long-term (6+ months)</option>
                        <option value="flexible" className="bg-[#0b0b10]">Flexible</option>
                      </select>
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Attachment (Optional)</label>
                    <input type="file" id="attachment" onChange={handleFileChange} accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg" className="hidden" />
                    {!fileName ? (
                      <label
                        htmlFor="attachment"
                        className="flex items-center justify-center gap-2 w-full px-4 py-3.5 bg-white/[0.03] border border-dashed border-white/[0.1] rounded-xl text-slate-500 hover:border-orange-500/40 hover:text-orange-400 transition-all duration-300 cursor-pointer"
                      >
                        <Paperclip className="w-4 h-4" />
                        <span className="text-sm">Attach file (Max 10MB)</span>
                      </label>
                    ) : (
                      <div className="flex items-center justify-between px-4 py-3.5 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                        <div className="flex items-center gap-2 text-orange-300 min-w-0">
                          <Paperclip className="w-4 h-4 flex-shrink-0" />
                          <span className="text-sm truncate">{fileName}</span>
                        </div>
                        <button type="button" onClick={removeFile} className="p-1 hover:bg-red-500/20 rounded-lg transition">
                          <X className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Status Messages */}
            {status === 'error' && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-300 text-sm">
                {errorMessage}
              </div>
            )}
            {status === 'success' && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-300 text-sm">
                Thank you! Your partnership request has been submitted. We&apos;ll be in touch within 48 hours.
              </div>
            )}

            {/* Submit */}
            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="group relative inline-flex items-center gap-2 px-10 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 transition-all duration-300 shadow-lg shadow-orange-500/25 hover:-translate-y-1 disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {status === 'loading' ? 'Submitting...' : 'Submit Partnership Request'}
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

export default CollaborationForm
