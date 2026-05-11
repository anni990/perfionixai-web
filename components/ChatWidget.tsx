
'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { X, Send, Bot, User, Sparkles, RotateCcw, Trash2 } from 'lucide-react'
import Image from 'next/image'

type ChatRole = 'user' | 'assistant'

interface ChatMessage {
  role: ChatRole
  content: string
}

const WELCOME_MESSAGE = '## Hey there! 👋\n\nI\'m **Nix**, your AI assistant at Perfionix AI.\n\nI can help you explore our AI products, services, and more. What brings you here today?\n\n• **Products** - Click4AI, DocNavigator & more\n• **Services** - Our AI solutions\n• **Contact** - Get in touch'

const QUICK_REPLIES = [
  { label: 'Our Products', message: 'What products does Perfionix AI offer?' },
  { label: 'Services', message: 'Tell me about your AI services' },
  { label: 'Industries', message: 'Which industries do you serve?' },
  { label: 'Contact', message: 'How can I contact Perfionix AI?' },
]

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: WELCOME_MESSAGE }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [streamingContent, setStreamingContent] = useState('')
  const [hasError, setHasError] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const widgetRef = useRef<HTMLDivElement | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  // Show suggestions only when there's just the welcome message
  const showSuggestions = messages.length === 1 && !isLoading

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamingContent])

  // Click outside to close
  useEffect(() => {
    if (!isOpen) return

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('touchstart', handleOutsideClick)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('touchstart', handleOutsideClick)
    }
  }, [isOpen])

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => textareaRef.current?.focus(), 100)
    }
  }, [isOpen])

  // Cleanup abort controller on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort()
    }
  }, [])

  const sendMessage = useCallback(async (messageText: string) => {
    if (!messageText.trim() || isLoading) return

    // Abort any previous request
    abortRef.current?.abort()

    const userMessage: ChatMessage = { role: 'user', content: messageText.trim() }
    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setInput('')
    setIsLoading(true)
    setStreamingContent('')
    setHasError(false)

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
          stream: true,
        }),
        signal: controller.signal,
      })

      if (!response.ok) throw new Error('API error')

      const contentType = response.headers.get('content-type') || ''

      // Handle streaming SSE response
      if (contentType.includes('text/event-stream')) {
        const reader = response.body?.getReader()
        if (!reader) throw new Error('No reader')

        const decoder = new TextDecoder()
        let accumulated = ''
        let buffer = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() || ''

          for (const line of lines) {
            const trimmed = line.trim()
            if (!trimmed || !trimmed.startsWith('data: ')) continue
            const data = trimmed.slice(6)
            if (data === '[DONE]') continue

            try {
              const parsed = JSON.parse(data)
              if (parsed.content) {
                accumulated += parsed.content
                setStreamingContent(accumulated)
              }
            } catch {
              // skip
            }
          }
        }

        // Finalize: move streamed content to messages
        if (accumulated) {
          setMessages(prev => [...prev, { role: 'assistant', content: accumulated }])
        }
        setStreamingContent('')
      } else {
        // Non-streaming fallback
        const data = await response.json()
        if (data.content) {
          setMessages(prev => [...prev, { role: 'assistant', content: data.content }])
        } else {
          throw new Error('Empty response')
        }
      }
    } catch (err: any) {
      if (err.name === 'AbortError') return
      setHasError(true)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '## Connection Issue 😅\n\nI couldn\'t connect right now. Please try again.\n\nOr reach us directly:\n• **Email:** connect@perfionixai.com\n• **Phone:** +91 6261330148'
      }])
    } finally {
      setStreamingContent('')
      setIsLoading(false)
      abortRef.current = null
    }
  }, [messages, isLoading])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendMessage(input)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage(input)
    }
  }

  const handleRetry = () => {
    // Find the last user message and retry
    const lastUserMsg = [...messages].reverse().find(m => m.role === 'user')
    if (lastUserMsg) {
      // Remove the error message
      setMessages(prev => prev.slice(0, -1))
      setHasError(false)
      // Re-send after state update
      setTimeout(() => {
        sendMessage(lastUserMsg.content)
      }, 100)
    }
  }

  const handleClearChat = () => {
    abortRef.current?.abort()
    setMessages([{ role: 'assistant', content: WELCOME_MESSAGE }])
    setStreamingContent('')
    setIsLoading(false)
    setHasError(false)
  }

  const renderStructuredContent = (content: string, role: ChatRole) => {
    const blocks = content.split(/\n\n+/).map((block) => block.trim()).filter(Boolean)

    if (blocks.length === 0) {
      return <span>{content}</span>
    }

    return blocks.map((block, index) => {
      // Main headings
      if (block.startsWith('## ')) {
        return (
          <h3 key={`h-${index}`} className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-500 flex-shrink-0" />
            <span dangerouslySetInnerHTML={{ __html: formatInlineText(block.replace(/^##\s*/, '')) }} />
          </h3>
        )
      }

      // Sub headings
      if (block.startsWith('### ')) {
        return (
          <h4 key={`sh-${index}`} className="text-sm font-semibold text-slate-700 mb-1">
            <span dangerouslySetInnerHTML={{ __html: formatInlineText(block.replace(/^###\s*/, '')) }} />
          </h4>
        )
      }

      const lines = block.split('\n')
      const isBulletList = lines.every((line) => /^[-•●🔹🔸*]\s/.test(line.trim()) || line.trim() === '')
      const isNumberedList = lines.every((line) => /^\d+\.\s/.test(line.trim()) || line.trim() === '')

      if (isBulletList) {
        return (
          <ul key={`ul-${index}`} className="space-y-1.5 mb-2">
            {lines.filter(line => line.trim()).map((line, li) => (
              <li key={`ul-${index}-${li}`} className={`flex items-start gap-2 ${role === 'user' ? 'text-white' : 'text-slate-600'}`}>
                <span className="text-blue-500 mt-0.5 flex-shrink-0">•</span>
                <span dangerouslySetInnerHTML={{ __html: formatInlineText(line.replace(/^[-•●🔹🔸*]\s*/, '')) }} />
              </li>
            ))}
          </ul>
        )
      }

      if (isNumberedList) {
        return (
          <ol key={`ol-${index}`} className="space-y-1.5 mb-2">
            {lines.filter(line => line.trim()).map((line, li) => (
              <li key={`ol-${index}-${li}`} className={`flex items-start gap-2 ${role === 'user' ? 'text-white' : 'text-slate-600'}`}>
                <span className="text-blue-600 font-semibold min-w-[20px] flex-shrink-0">{li + 1}.</span>
                <span dangerouslySetInnerHTML={{ __html: formatInlineText(line.replace(/^\d+\.\s*/, '')) }} />
              </li>
            ))}
          </ol>
        )
      }

      // Horizontal rule
      if (/^---+$/.test(block.trim())) {
        return <hr key={`hr-${index}`} className="border-slate-700 my-2" />
      }

      return (
        <p key={`p-${index}`} className={`leading-relaxed mb-2 ${role === 'user' ? 'text-white' : 'text-slate-600'}`}>
          {lines.map((line, li) => (
            <span key={`p-${index}-${li}`}>
              <span dangerouslySetInnerHTML={{ __html: formatInlineText(line) }} />
              {li !== lines.length - 1 && <br />}
            </span>
          ))}
        </p>
      )
    })
  }

  const formatInlineText = (text: string): string => {
    return text
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-slate-900 font-semibold">$1</strong>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:text-blue-700 underline transition-colors" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/(?<!\*)\*(?!\*)([^*]+)\*(?!\*)/g, '<em class="text-slate-500 italic">$1</em>')
      .replace(/(?<!_)_([^_]+)_(?!_)/g, '<em class="text-slate-500 italic">$1</em>')
      .replace(/`([^`]+)`/g, '<code class="bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 text-xs">$1</code>')
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="group fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-xl overflow-hidden shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 hover:shadow-xl bg-blue-600 hover:bg-blue-500"
        aria-label="Open Perfionix AI Assistant"
      >
        <Bot className="w-7 h-7 text-white" />
      </button>
    )
  }

  return (
    <div
      ref={widgetRef}
      className="fixed bottom-6 right-6 z-50 w-[420px] max-w-[95vw] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col border border-slate-200/60 bg-white backdrop-blur-xl"
      style={{ maxHeight: 'calc(100vh - 120px)' }}
    >
      <div className="relative bg-white rounded-none overflow-hidden flex flex-col" style={{ maxHeight: 'calc(100vh - 100px)' }}>
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 bg-white">
              <Image
                src="/PerfioNix logo.png"
                alt="Perfionix AI"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm tracking-tight">
                Nix Assistant
              </h3>
              <p className="text-[10px] uppercase tracking-[0.2em] text-blue-600 font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse" />
                {isLoading ? 'Processing' : 'Active'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={handleClearChat}
              className="w-8 h-8 hover:bg-slate-200 rounded-lg flex items-center justify-center transition-all"
              aria-label="Clear chat"
              title="Clear chat"
            >
              <Trash2 size={14} className="text-slate-400 hover:text-slate-600" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 hover:bg-slate-200 rounded-lg flex items-center justify-center transition-all"
              aria-label="Close assistant"
            >
              <X size={18} className="text-slate-400 hover:text-slate-600" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white min-h-[300px] max-h-[400px]">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`flex items-start gap-2.5 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center ${message.role === 'user'
                  ? 'bg-blue-600'
                  : 'bg-slate-100'
                }`}>
                {message.role === 'user' ? (
                  <User className="w-3.5 h-3.5 text-white" />
                ) : (
                  <Bot className="w-3.5 h-3.5 text-blue-600" />
                )}
              </div>

              <div className={`max-w-[85%] ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                <div
                  className={`inline-block rounded-2xl px-5 py-3 text-[13px] text-left leading-relaxed shadow-sm ${message.role === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none shadow-blue-500/10'
                      : 'bg-slate-100 border border-slate-200 text-slate-800 rounded-tl-none'
                    }`}
                >
                  {renderStructuredContent(message.content, message.role)}
                </div>
              </div>
            </div>
          ))}

          {/* Streaming message */}
          {streamingContent && (
            <div className="flex gap-2.5">
              <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center">
                <Bot className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <div className="max-w-[82%] text-left">
                <div className="inline-block rounded-xl rounded-tl-sm px-3.5 py-2.5 text-[13px] text-left leading-relaxed bg-slate-50 border border-slate-100 text-slate-700">
                  {renderStructuredContent(streamingContent, 'assistant')}
                  <span className="inline-block w-1.5 h-4 bg-blue-400 rounded-sm animate-pulse ml-0.5 align-middle" />
                </div>
              </div>
            </div>
          )}

          {/* Loading indicator (before streaming starts) */}
          {isLoading && !streamingContent && (
            <div className="flex gap-2.5">
              <div className="flex-shrink-0 w-7 h-7 rounded-none bg-slate-100 flex items-center justify-center">
                <Bot className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-none px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-none animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-none animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-none animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                  <span className="text-[11px] text-slate-500">Nix is thinking...</span>
                </div>
              </div>
            </div>
          )}

          {/* Retry button */}
          {hasError && !isLoading && (
            <div className="flex justify-center">
              <button
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-blue-600 hover:text-blue-700 border border-blue-500/30 hover:border-blue-500/50 rounded-lg transition-all hover:bg-blue-50"
              >
                <RotateCcw className="w-3 h-3" />
                Retry
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Reply Suggestions */}
        {showSuggestions && (
          <div className="px-4 pb-2 flex flex-wrap gap-1.5 bg-white">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr.label}
                onClick={() => sendMessage(qr.message)}
                className="px-3 py-1.5 text-[11px] font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:border-blue-500/40 hover:text-blue-600 hover:bg-blue-50 transition-all"
              >
                {qr.label}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="border-t border-slate-200 bg-slate-50 p-3">
          <form onSubmit={handleSubmit}>
            <div className="relative">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                className="w-full resize-none rounded-lg bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 pl-3.5 pr-12 py-2.5 text-sm transition-all shadow-sm"
                placeholder="Ask Nix anything..."
                disabled={isLoading}
                style={{ minHeight: '42px', maxHeight: '100px' }}
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="p-2 rounded-lg bg-blue-600 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-700 transition-all shadow-md shadow-blue-600/20"
                  title="Send message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </form>
          <p className="text-[10px] text-slate-400 text-center mt-1.5">
            Powered by Perfionix AI
          </p>
        </div>
      </div>
    </div>
  )
}

export default ChatWidget
