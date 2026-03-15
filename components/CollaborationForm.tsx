'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Paperclip, X, User, Building2, Mail, Phone, Globe, FileText, Target, Clock } from 'lucide-react'

const collaborationOptions = [
  { id: 'ai-consulting', label: 'AI Consulting', color: 'purple' },
  { id: 'data-analytics', label: 'Data Analytics', color: 'blue' },
  { id: 'product-development', label: 'Product Development', color: 'pink' },
  { id: 'research-collaboration', label: 'Research', color: 'cyan' },
  { id: 'technology-integration', label: 'Tech Integration', color: 'orange' },
  { id: 'investment-funding', label: 'Investment', color: 'green' },
  { id: 'other', label: 'Other', color: 'slate' }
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
  attachment: null as File | null
}

const CollaborationForm = () => {
  const [formData, setFormData] = useState(initialState)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [fileName, setFileName] = useState<string>('')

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
        body: submitData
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

  return (
    <section className="relative py-20 bg-[#0a0a0f]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Form Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Partnership Application
            </h2>
            <p className="text-slate-400">
              Tell us about your project and how we can collaborate
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact Information */}
            <div className="bg-[#111118] rounded-2xl border border-white/5 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Contact Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Full Name *</label>
                  <div className="relative">
                    <input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Your name !"
                      className="w-full px-4 py-3 pl-11 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">Company *</label>
                  <div className="relative">
                    <input
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      required
                      placeholder="Your Company"
                      className="w-full px-4 py-3 pl-11 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">Role *</label>
                  <input
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    placeholder="CEO, CTO, Product Manager..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">Email *</label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 pl-11 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">Phone *</label>
                  <div className="relative">
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 1234567890"
                      className="w-full px-4 py-3 pl-11 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">Website / LinkedIn</label>
                  <div className="relative">
                    <input
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://..."
                      className="w-full px-4 py-3 pl-11 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Collaboration Type */}
            <div className="bg-[#111118] rounded-2xl border border-white/5 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-pink-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Collaboration Type *</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {collaborationOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleCheckboxChange(option.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      formData.collaborationTypes.includes(option.id)
                        ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                        : 'bg-white/5 text-slate-400 border border-white/10 hover:border-purple-500/50 hover:text-white'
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
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              )}
            </div>

            {/* Project Details */}
            <div className="bg-[#111118] rounded-2xl border border-white/5 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-orange-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Project Details</h3>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Describe your idea / proposal *</label>
                  <textarea
                    name="idea"
                    value={formData.idea}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell us about your vision and what you'd like to build together..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">Objective of collaboration *</label>
                  <textarea
                    name="objective"
                    value={formData.objective}
                    onChange={handleChange}
                    required
                    rows={3}
                    placeholder="What do you hope to achieve through this partnership?"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Timeline</label>
                    <div className="relative">
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full px-4 py-3 pl-11 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-[#111118]">Select timeline</option>
                        <option value="immediate" className="bg-[#111118]">Immediate (1-2 weeks)</option>
                        <option value="short" className="bg-[#111118]">Short-term (1-3 months)</option>
                        <option value="medium" className="bg-[#111118]">Medium-term (3-6 months)</option>
                        <option value="long" className="bg-[#111118]">Long-term (6+ months)</option>
                        <option value="flexible" className="bg-[#111118]">Flexible</option>
                      </select>
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Attachment (Optional)</label>
                    <input
                      type="file"
                      id="attachment"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                      className="hidden"
                    />
                    {!fileName ? (
                      <label
                        htmlFor="attachment"
                        className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white/5 border border-white/10 border-dashed rounded-xl text-slate-400 hover:border-purple-500 hover:text-purple-400 transition-colors cursor-pointer"
                      >
                        <Paperclip className="w-4 h-4" />
                        <span className="text-sm">Attach file (Max 10MB)</span>
                      </label>
                    ) : (
                      <div className="flex items-center justify-between px-4 py-3 bg-purple-500/10 border border-purple-500/30 rounded-xl">
                        <div className="flex items-center gap-2 text-purple-300 min-w-0">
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
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300 text-sm">
                {errorMessage}
              </div>
            )}
            {status === 'success' && (
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-300 text-sm">
                Thank you! Your partnership request has been submitted. We&apos;ll be in touch within 48 hours.
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="group relative px-10 py-4 bg-gradient-to-r from-orange-500 to-rose-500 rounded-xl font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:-translate-y-1 disabled:opacity-60"
              >
                <span className="relative flex items-center justify-center gap-2">
                  {status === 'loading' ? 'Submitting...' : 'Submit Partnership Request'}
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

export default CollaborationForm
