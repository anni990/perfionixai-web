'use client'

import { useEffect, useRef, useState } from 'react'
import { X, Send, Bot, User, Sparkles, Zap } from 'lucide-react'
import Image from 'next/image'

type ChatRole = 'user' | 'assistant'

interface ChatMessage {
  role: ChatRole
  content: string
}

// Helper function to get random item from array
const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

// Dynamic response variations
const GREETINGS = [
  `## Hello! 👋\n\nWelcome to Perfionix AI! I'm here to help you explore our AI solutions.\n\nWhat would you like to know about?\n• Our **Services**\n• Our **Products**\n• Our **Team**\n• **Contact** information`,
  `## Hi there! 🚀\n\nGreat to see you! I'm your Perfionix AI assistant.\n\nI can help you with:\n• **AI Services** we offer\n• **Products** like Laplasian & DocNavigator\n• **Team** information\n• **Collaboration** opportunities\n\nWhat interests you?`,
  `## Hey! ✨\n\nWelcome to Perfionix AI! How can I assist you today?\n\nFeel free to ask about:\n• Our **Services**\n• Our **Products**\n• **Contact** details\n• **Partnership** opportunities`,
  `## Greetings! 🎯\n\nI'm the Perfionix AI assistant, ready to help!\n\nYou can ask me about:\n• **AI Solutions** we provide\n• Our innovative **Products**\n• The **Team** behind Perfionix\n• How to **Connect** with us`
]

const SERVICE_RESPONSES = [
  `## Our AI Services 🛠️\n\nWe offer cutting-edge solutions:\n\n• **AI Consulting** - Strategic implementation & roadmap planning\n• **AgriTech AI** - Smart farming & crop intelligence\n• **HealthTech AI** - Healthcare automation & diagnostics\n• **Renewable Energy AI** - Intelligent energy management\n• **FoodTech AI** - Food industry optimization\n• **Banking AI** - Fraud detection & financial automation\n\nWhich service interests you most?`,
  `## Services We Offer 💡\n\nPerfionix AI specializes in:\n\n• **AI Strategy & Consulting**\n• **Machine Learning Solutions**\n• **Predictive Analytics**\n• **Natural Language Processing**\n• **Computer Vision**\n• **Custom AI Development**\n\nWant details on any specific service?`,
  `## AI Solutions for Your Business 🎯\n\nOur expertise covers:\n\n• **Enterprise AI Implementation**\n• **Data Analytics & Intelligence**\n• **Process Automation**\n• **Industry-specific AI** (Healthcare, Agriculture, Finance, Energy)\n\nVisit [Services page](/services) for complete details!\n\nAnything specific you'd like to know?`
]

const PRODUCT_RESPONSES = [
  `## Our Products 🚀\n\n**Laplasian**\nAll-in-One Productivity Intelligence with Smart Chat, DocIQ, VizIQ, and Task Management.\n\n**DocNavigator AI**\nTurn any documentation into an AI-powered knowledge base using RAG technology.\n\n**Friday AI**\nMultilingual voice assistant supporting Hindi, English & regional languages.\n\n**RenewForecast**\nAI-powered solar & wind energy forecasting system.\n\nWant to know more about any product?`,
  `## Innovative AI Products ✨\n\nWe've built:\n\n• **Laplasian** - Your productivity powerhouse with AI chat, document intelligence & data visualization\n\n• **DocNavigator AI** - RAG-based documentation crawler that makes any docs searchable\n\n• **Friday AI** - Voice assistant that speaks your language\n\n• **RenewForecast** - Predict renewable energy output with AI\n\nCheck out [Products page](/products) for demos!`,
  `## Product Suite 💎\n\n**🔹 Laplasian**\nSmart Chat + DocIQ + VizIQ + Tasks + Notes\n\n**🔹 DocNavigator AI**\nDocumentation → AI Knowledge Base\n\n**🔹 Friday AI**\nMultilingual Voice Assistant\n\n**🔹 RenewForecast**\nSolar & Wind Power Prediction\n\nInterested in trying any of these?`
]

const TEAM_RESPONSES = [
  `## Meet Our Team 👥\n\n**Shubham Rahangdale** - Founder & CEO\n_AI Systems & Product Innovation_\n\n**Nikky Bisen** - Python Developer\n_Automation & API Integration_\n\n**Aniket Kumar Mishra** - Fullstack AI Developer\n_End-to-end AI Solutions_\n\n**Malay Jain** - Innovative Researcher\n_AI Research & Experimentation_\n\n**Atul Jaitwar** - Software Engineer\n_Cloud & Performance_\n\n**Brajesh Ahirwar** - ML Engineer\n_Model Development_\n\nVisit [Team page](/team) to learn more!`,
  `## Our Leadership 🌟\n\nPerfionix AI is powered by passionate innovators:\n\n• **Shubham Rahangdale** leads as Founder & CEO\n• **Nikky Bisen** handles Python development\n• **Aniket Kumar Mishra** builds fullstack AI solutions\n• **Malay Jain** drives AI research\n• **Atul Jaitwar** ensures software quality\n• **Brajesh Ahirwar** develops ML models\n\nWant to connect with the team?`,
  `## The People Behind Perfionix 💪\n\nOur team combines expertise in:\n\n• AI & Machine Learning\n• Full-stack Development\n• Research & Innovation\n• Cloud Architecture\n\nLed by **Shubham Rahangdale** (Founder & CEO), we're committed to making AI accessible and impactful.\n\nCheck [Team page](/team) for full profiles!`
]

const CONTACT_RESPONSES = [
  `## Get in Touch 📞\n\n**Email:** connect@perfionixai.com\n**Phone:** +91 6261330148\n**Location:** Nagpur, Maharashtra, India\n\n**Social Media:**\n• [LinkedIn](https://www.linkedin.com/company/perfionix-ai-solutions)\n• [Instagram](https://www.instagram.com/perfionix_ai.io)\n• [Twitter](https://x.com/PerfionixAI)\n\nWe typically respond within 24-48 hours!`,
  `## Contact Us 📬\n\nReach out anytime:\n\n📧 **connect@perfionixai.com**\n📱 **+91 6261330148**\n📍 **Nagpur, India**\n\nOr visit our [Contact page](/contact) to send a message directly!\n\nHow can we help you today?`,
  `## Let's Connect! 🤝\n\n**Quick Contact:**\n• Email: **connect@perfionixai.com**\n• Phone: **+91 6261330148**\n\n**Follow Us:**\n• LinkedIn: @perfionix-ai-solutions\n• Instagram: @perfionix_ai.io\n\nWe'd love to hear from you!`
]

const ABOUT_RESPONSES = [
  `## About Perfionix AI 🏢\n\nWe're a cutting-edge **AI consulting company** driving digital transformation through intelligent solutions.\n\n**What We Do:**\n• Data Intelligence\n• AI Automation\n• Smart Decision Systems\n\n**Industries We Serve:**\n• Healthcare\n• Agriculture\n• Finance & Banking\n• Renewable Energy\n• Food Tech\n\nOur mission: Making AI accessible, impactful, and ethical!`,
  `## Who We Are 🌟\n\nPerfionix AI empowers businesses with next-generation AI solutions.\n\n**Our Focus:**\n• Strategic AI Implementation\n• Custom AI Development\n• Industry-specific Solutions\n\n**Our Values:**\n• Innovation\n• Ethics\n• Impact\n\nVisit [About page](/about) for our full story!`,
  `## Perfionix AI 🚀\n\nWe blend **technical excellence** with **human-centric innovation**.\n\n**Founded in:** Nagpur, India\n**Mission:** Make AI accessible & ethical for every sector\n**Expertise:** 5+ industries served\n\nWe're passionate about creating AI that delivers real value!\n\nWant to know more about our vision?`
]

const COLLABORATION_RESPONSES = [
  `## Partner With Us 🤝\n\nWe collaborate with forward-thinking organizations!\n\n**Partnership Types:**\n• AI Consulting\n• Product Development\n• Research Collaboration\n• Technology Integration\n• Investment Opportunities\n\nVisit [Collaboration page](/collaboration) to submit your proposal!\n\nOur team reviews requests within 48 hours.`,
  `## Collaboration Opportunities 🎯\n\nLet's build the future together!\n\n**We're open to:**\n• Strategic AI Partnerships\n• Joint Product Development\n• Research & Innovation Projects\n• Enterprise Integrations\n\n**Process:**\n1. Submit your idea\n2. We review within 48 hrs\n3. Schedule discovery call\n4. Start collaborating!\n\nReady to partner? Visit [Collaboration](/collaboration)`,
  `## Work With Perfionix AI 💼\n\nWe value meaningful partnerships!\n\n**Collaboration Areas:**\n• AI Solution Development\n• Data Analytics Projects\n• Research Initiatives\n• Product Co-creation\n\n**Why Partner?**\n• Dedicated solution architects\n• Custom AI roadmaps\n• NDA-ready engagements\n\nEmail us at **connect@perfionixai.com** or fill [this form](/collaboration)!`
]

const PRICING_RESPONSES = [
  `## Pricing Information 💰\n\nOur pricing is customized based on:\n• Project scope & complexity\n• Timeline requirements\n• Technology stack needed\n\n**Get a Quote:**\n• Email: connect@perfionixai.com\n• Phone: +91 6261330148\n• [Contact form](/contact)\n\nWe offer competitive rates for startups too!`,
  `## Let's Talk Pricing 📊\n\nEvery project is unique, so we provide tailored quotes.\n\n**Factors we consider:**\n• Scope of work\n• Duration\n• Resources required\n\n**Next Steps:**\n1. Share your requirements\n2. We'll analyze & propose\n3. Flexible payment options available\n\nReach out: **connect@perfionixai.com**`,
  `## Custom Quotes Available 🎯\n\nWe believe in transparent, value-based pricing.\n\n**To get started:**\n• Describe your project needs\n• We'll schedule a discovery call\n• Receive a detailed proposal\n\nContact us at **+91 6261330148** or email **connect@perfionixai.com**!`
]

const THANK_RESPONSES = [
  `## You're Welcome! 😊\n\nHappy to help! Feel free to ask more questions.\n\nYou can also:\n• Visit [Contact page](/contact)\n• Email: connect@perfionixai.com`,
  `## Glad I Could Help! 🙌\n\nAnytime! Is there anything else you'd like to know about Perfionix AI?`,
  `## My Pleasure! ✨\n\nThat's what I'm here for! Don't hesitate to ask if you have more questions.`,
  `## Happy to Assist! 🎉\n\nLet me know if you need anything else. Have a great day!`
]

const BYE_RESPONSES = [
  `## Goodbye! 👋\n\nThanks for chatting with Perfionix AI!\n\nReach us anytime:\n• **connect@perfionixai.com**\n• **+91 6261330148**\n\nHave a great day!`,
  `## See You Later! 🚀\n\nIt was great helping you! Come back anytime.\n\nStay connected:\n• LinkedIn: @perfionix-ai-solutions\n• Email: connect@perfionixai.com`,
  `## Take Care! ✨\n\nThanks for visiting! Feel free to return whenever you have questions.\n\nWishing you success! 🌟`,
  `## Bye for Now! 🙌\n\nHope I was helpful! Don't forget to check out our [Products](/products) and [Services](/services).\n\nSee you soon!`
]

const DEFAULT_RESPONSES = [
  `## How Can I Help? 🤔\n\nI can assist you with:\n\n• **Services** - Our AI solutions\n• **Products** - Laplasian, DocNavigator, Friday AI\n• **Team** - Our experts\n• **Contact** - Reach us\n• **Pricing** - Get a quote\n• **Collaboration** - Partner with us\n\nWhat would you like to explore?`,
  `## I'm Here to Help! 💡\n\nTry asking about:\n\n• "What services do you offer?"\n• "Tell me about your products"\n• "Who is on your team?"\n• "How can I contact you?"\n• "I want to collaborate"\n\nOr just type your question!`,
  `## Let Me Guide You! 🎯\n\nPopular topics:\n\n• **AI Services** - Consulting, Development\n• **Products** - Laplasian, DocNavigator\n• **Company** - About, Team, Vision\n• **Connect** - Contact, Collaboration\n\nWhat interests you?`
]

const LAPLASIAN_RESPONSES = [
  `## Laplasian 🚀\n\nYour All-in-One Productivity Intelligence Platform!\n\n**Features:**\n• **Smart Chat** - AI-powered conversations\n• **DocIQ** - Document intelligence\n• **VizIQ** - Data visualization\n• **Smart Tasks** - Task management\n• **Quick Notes** - Note-taking\n• **Reminders** - Never miss deadlines\n\nBuilt on cutting-edge LLM & RAG technology!\n\nWant to try it out?`,
  `## About Laplasian ✨\n\nLaplasian unifies everything you need for productivity:\n\n🔹 **AI Chat** - Smart conversations\n🔹 **Document Intelligence** - Understand your docs\n🔹 **Data Visualization** - Beautiful charts\n🔹 **Task Management** - Stay organized\n\nOne platform. Maximum productivity.\n\nVisit [Products page](/products) for more!`
]

const DOCNAVIGATOR_RESPONSES = [
  `## DocNavigator AI 📚\n\nTurn any documentation into an AI knowledge base!\n\n**How it works:**\n1. Point to any documentation\n2. DocNavigator crawls & indexes\n3. Ask questions naturally\n4. Get accurate answers instantly\n\n**Powered by:** RAG (Retrieval-Augmented Generation)\n\nPerfect for technical docs, wikis, and knowledge bases!`,
  `## About DocNavigator 🔍\n\nDocNavigator AI transforms documentation into smart, searchable knowledge.\n\n**Key Features:**\n• Documentation crawling\n• Intelligent indexing\n• Natural language Q&A\n• Context-aware responses\n\nStop searching. Start asking!\n\nCheck it out: [docnavigator.perfionixai.com](https://docnavigator.perfionixai.com)`
]

const FRIDAY_RESPONSES = [
  `## Friday AI 🎤\n\nYour multilingual voice assistant!\n\n**Supports:**\n• Hindi\n• English\n• Regional languages\n\n**Features:**\n• Real-time speech recognition\n• Natural voice responses\n• Context-aware conversations\n\nTry it: [voicebot.perfionixai.com](https://voicebot.perfionixai.com)`,
  `## Meet Friday! 🗣️\n\nFriday AI speaks your language - literally!\n\n**Capabilities:**\n• Multilingual support\n• Voice-to-text\n• Text-to-voice\n• Intelligent responses\n\nPerfect for voice-first interactions!`
]

const RENEWFORECAST_RESPONSES = [
  `## RenewForecast ⚡\n\nAI-powered renewable energy forecasting!\n\n**Predicts:**\n• Solar power generation\n• Wind energy output\n• Weather integration\n• Real-time analytics\n\nHelps energy companies optimize operations and planning.\n\nVisit: [renewforecast.perfionixai.com](http://renewforecast.perfionixai.com)`,
  `## About RenewForecast 🌞\n\nMaking renewable energy predictable!\n\n**Features:**\n• Solar forecasting\n• Wind prediction\n• Weather data integration\n• Dashboard analytics\n\nPowering the future of clean energy!`
]

// Dynamic response generator
const getResponse = (userInput: string): string => {
  const input = userInput.toLowerCase().trim()

  // Greetings
  if (/^(hi|hello|hey|greetings|good\s*(morning|afternoon|evening)|howdy|sup|yo)[\s!.?]*$/i.test(input) ||
      /^(hi|hello|hey)[\s,!]+/i.test(input)) {
    return getRandomItem(GREETINGS)
  }

  // Specific products
  if (/laplasian/i.test(input)) {
    return getRandomItem(LAPLASIAN_RESPONSES)
  }
  if (/docnavigator|doc\s*navigator/i.test(input)) {
    return getRandomItem(DOCNAVIGATOR_RESPONSES)
  }
  if (/friday/i.test(input)) {
    return getRandomItem(FRIDAY_RESPONSES)
  }
  if (/renewforecast|renew\s*forecast/i.test(input)) {
    return getRandomItem(RENEWFORECAST_RESPONSES)
  }

  // General products
  if (/product|what.*build|what.*offer|what.*have/i.test(input)) {
    return getRandomItem(PRODUCT_RESPONSES)
  }

  // Services
  if (/service|consulting|solution|what.*do|ai\s*service|offer|capability|expertise/i.test(input)) {
    return getRandomItem(SERVICE_RESPONSES)
  }

  // Team
  if (/team|founder|ceo|who.*behind|who.*work|leadership|member|employee|staff|people/i.test(input)) {
    return getRandomItem(TEAM_RESPONSES)
  }

  // Contact
  if (/contact|email|phone|reach|call|number|address|location|where.*located|how.*reach/i.test(input)) {
    return getRandomItem(CONTACT_RESPONSES)
  }

  // About
  if (/about|company|who.*are|tell.*about|perfionix|mission|vision|what.*is.*perfionix/i.test(input)) {
    return getRandomItem(ABOUT_RESPONSES)
  }

  // Collaboration
  if (/collaborat|partner|work.*with|join|invest|business|opportunity/i.test(input)) {
    return getRandomItem(COLLABORATION_RESPONSES)
  }

  // Pricing
  if (/price|cost|pricing|how\s*much|quote|budget|rate|fee|charge/i.test(input)) {
    return getRandomItem(PRICING_RESPONSES)
  }

  // Thank you
  if (/thank|thanks|thx|appreciate|grateful/i.test(input)) {
    return getRandomItem(THANK_RESPONSES)
  }

  // Goodbye
  if (/bye|goodbye|see\s*you|later|exit|close|quit|leave/i.test(input)) {
    return getRandomItem(BYE_RESPONSES)
  }

  // Help
  if (/help|assist|support|guide|how.*use|what.*can/i.test(input)) {
    return getRandomItem(DEFAULT_RESPONSES)
  }

  // Industries
  if (/healthcare|health|medical|hospital/i.test(input)) {
    return `## HealthTech AI 🏥\n\nWe provide AI solutions for healthcare:\n\n• **Disease Prediction** - AI-based diagnostics\n• **Medical Image Analysis** - X-ray, MRI analysis\n• **Patient Data Insights** - Predictive healthcare\n• **Hospital Automation** - Smart workflows\n\nWant to discuss a healthcare AI project?`
  }

  if (/agriculture|agri|farm|crop/i.test(input)) {
    return `## AgriTech AI 🌾\n\nSmart farming solutions:\n\n• **Crop Health Detection** - Disease identification\n• **Yield Prediction** - Harvest forecasting\n• **Soil Analysis** - Nutrient optimization\n• **Smart Irrigation** - Water management\n\nLet's revolutionize farming together!`
  }

  if (/bank|finance|fintech|financial/i.test(input)) {
    return `## Banking & FinTech AI 🏦\n\nFinancial AI solutions:\n\n• **Fraud Detection** - Real-time monitoring\n• **Risk Assessment** - Credit scoring\n• **Customer Analytics** - Behavior insights\n• **Chatbots** - Virtual banking assistants\n\nSecure, intelligent, efficient!`
  }

  if (/energy|solar|wind|renewable|power/i.test(input)) {
    return `## Renewable Energy AI ⚡\n\nSustainable energy solutions:\n\n• **Power Forecasting** - Solar & wind prediction\n• **Grid Optimization** - Smart distribution\n• **Predictive Maintenance** - Equipment health\n• **Efficiency Modeling** - Resource optimization\n\nCheck out **RenewForecast** - our energy prediction platform!`
  }

  // Positive feedback
  if (/great|awesome|amazing|excellent|good|nice|cool|wonderful|fantastic/i.test(input)) {
    return getRandomItem([
      `## Thank You! 🎉\n\nGlad you think so! Is there anything else I can help you with?`,
      `## That's Great to Hear! ✨\n\nWe strive for excellence! Any other questions?`,
      `## Awesome! 🚀\n\nYour feedback means a lot! What else would you like to know?`
    ])
  }

  // Questions about AI
  if (/what.*ai|artificial.*intelligence|machine.*learning|ml|deep.*learning/i.test(input)) {
    return `## AI at Perfionix 🤖\n\nWe specialize in:\n\n• **Machine Learning** - Predictive models\n• **Deep Learning** - Neural networks\n• **NLP** - Language understanding\n• **Computer Vision** - Image analysis\n• **Generative AI** - Content creation\n• **RAG Systems** - Knowledge retrieval\n\nWant to implement AI in your business?`
  }

  // Default
  return getRandomItem(DEFAULT_RESPONSES)
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([{
    role: 'assistant',
    content: getRandomItem([
      '## Welcome to Perfionix AI! 👋\n\nI\'m your assistant. I can help you with:\n\n• **Services** - Our AI solutions\n• **Products** - Laplasian, DocNavigator & more\n• **Team** - Meet our experts\n• **Contact** - Get in touch\n\nHow can I assist you today?',
      '## Hi there! 🚀\n\nWelcome to Perfionix AI! I\'m here to help you explore our AI solutions.\n\nAsk me about:\n• Services\n• Products\n• Team\n• Collaboration\n\nWhat would you like to know?',
      '## Hello! ✨\n\nGreat to see you! I\'m the Perfionix AI assistant.\n\nI can tell you about:\n• Our AI Services\n• Products like Laplasian\n• Our Team\n• How to Contact us\n\nFeel free to ask anything!'
    ])
  }])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const widgetRef = useRef<HTMLDivElement | null>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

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

  const toggleWidget = () => {
    setIsOpen((prev) => !prev)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: ChatMessage = { role: 'user', content: input.trim() }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Simulate dynamic typing delay (300-800ms)
    const delay = 300 + Math.random() * 500
    setTimeout(() => {
      const response = getResponse(userMessage.content)
      setMessages((prev) => [...prev, { role: 'assistant', content: response }])
      setIsLoading(false)
    }, delay)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      const form = event.currentTarget.form
      if (form) form.requestSubmit()
    }
  }

  const renderStructuredContent = (content: string) => {
    const blocks = content.split(/\n\n+/).map((block) => block.trim()).filter(Boolean)

    if (blocks.length === 0) {
      return <span>{content}</span>
    }

    return blocks.map((block, index) => {
      if (block.startsWith('## ')) {
        return (
          <h3 key={`header-${index}`} className="text-base font-bold text-white mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            {block.replace(/^##\s*/, '')}
          </h3>
        )
      }

      if (block.startsWith('### ')) {
        return (
          <h4 key={`subheader-${index}`} className="text-sm font-semibold text-gray-200 mb-1">
            {block.replace(/^###\s*/, '')}
          </h4>
        )
      }

      const lines = block.split('\n')
      const isBulletList = lines.every((line) => /^[-•●🔹🔸]\s/.test(line.trim()) || line.trim() === '')
      const isNumberedList = lines.every((line) => /^\d+\.\s/.test(line.trim()) || line.trim() === '')

      if (isBulletList) {
        return (
          <ul key={`list-${index}`} className="space-y-1.5 mb-2">
            {lines.filter(line => line.trim()).map((line, lineIndex) => (
              <li key={`list-${index}-item-${lineIndex}`} className="flex items-start gap-2 text-gray-300">
                <span className="text-purple-400 mt-1">•</span>
                <span dangerouslySetInnerHTML={{ __html: formatInlineText(line.replace(/^[-•●🔹🔸]\s*/, '')) }} />
              </li>
            ))}
          </ul>
        )
      }

      if (isNumberedList) {
        return (
          <ol key={`list-${index}`} className="space-y-1.5 mb-2">
            {lines.filter(line => line.trim()).map((line, lineIndex) => (
              <li key={`list-${index}-item-${lineIndex}`} className="flex items-start gap-2 text-gray-300">
                <span className="text-cyan-400 font-semibold min-w-[20px]">{lineIndex + 1}.</span>
                <span dangerouslySetInnerHTML={{ __html: formatInlineText(line.replace(/^\d+\.\s*/, '')) }} />
              </li>
            ))}
          </ol>
        )
      }

      return (
        <p key={`paragraph-${index}`} className="leading-relaxed text-gray-300 mb-2">
          {lines.map((line, lineIndex) => (
            <span key={`paragraph-${index}-line-${lineIndex}`}>
              <span dangerouslySetInnerHTML={{ __html: formatInlineText(line) }} />
              {lineIndex !== lines.length - 1 && <br />}
            </span>
          ))}
        </p>
      )
    })
  }

  const formatInlineText = (text: string): string => {
    return text
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-purple-400 hover:text-purple-300 underline">$1</a>')
      .replace(/_([^_]+)_/g, '<em class="text-gray-400 italic">$1</em>')
      .replace(/`([^`]+)`/g, '<code class="bg-slate-700/50 px-1.5 py-0.5 rounded text-cyan-400 text-xs">$1</code>')
  }

  if (!isOpen) {
    return (
      <button
        onClick={toggleWidget}
        className="group fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:scale-110"
        aria-label="Open Perfionix AI Assistant"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-cyan-500 to-pink-500 animate-gradient" />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-cyan-500 blur-xl opacity-60 group-hover:opacity-80 transition-opacity" />
        <div className="absolute inset-1 rounded-xl bg-[#0a0520]/40 backdrop-blur-sm" />
        <Bot className="relative w-8 h-8 text-white drop-shadow-lg" />
        <div className="absolute inset-0 rounded-2xl border-2 border-white/30 animate-ping" />
      </button>
    )
  }

  return (
    <div
      ref={widgetRef}
      className="fixed bottom-6 right-6 z-50 w-[420px] max-w-[95vw] rounded-3xl shadow-2xl overflow-hidden flex flex-col"
      style={{ maxHeight: 'calc(100vh - 100px)' }}
    >
      <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-500 via-cyan-500 to-pink-500 rounded-3xl opacity-70 blur-sm" />

      <div className="relative bg-[#0a0520] rounded-3xl overflow-hidden flex flex-col" style={{ maxHeight: 'calc(100vh - 100px)' }}>
        <div className="relative bg-gradient-to-r from-purple-600 via-cyan-500 to-pink-500 p-[1px]">
          <div className="bg-[#0a0520]/95 backdrop-blur-xl px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl opacity-50 blur-sm" />
                <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-purple-500/30">
                  <Image
                    src="/PerfioNix logo.png"
                    alt="Perfionix AI"
                    width={44}
                    height={44}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-white font-space flex items-center gap-2">
                  Perfionix AI
                  <Zap className="w-4 h-4 text-yellow-400" />
                </h3>
                <p className="text-xs text-gray-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Assistant Online
                </p>
              </div>
            </div>
            <button
              onClick={toggleWidget}
              className="w-9 h-9 bg-white/5 hover:bg-white/10 border border-purple-500/20 hover:border-purple-500/40 rounded-xl flex items-center justify-center transition-all"
              aria-label="Close assistant"
            >
              <X size={18} className="text-gray-400" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#030014] min-h-[300px] max-h-[400px]">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                  : 'bg-gradient-to-br from-cyan-500 to-purple-500'
              }`}>
                {message.role === 'user' ? (
                  <User className="w-4 h-4 text-white" />
                ) : (
                  <Bot className="w-4 h-4 text-white" />
                )}
              </div>

              <div className={`max-w-[80%] ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                <div
                  className={`inline-block rounded-2xl px-4 py-3 text-sm text-left ${
                    message.role === 'user'
                      ? 'bg-gradient-to-br from-purple-500/80 to-pink-500/80 text-white rounded-tr-sm'
                      : 'bg-[#120a30] border border-purple-500/20 text-gray-200 rounded-tl-sm'
                  }`}
                >
                  {renderStructuredContent(message.content)}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-[#120a30] border border-purple-500/20 rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                  <span className="text-xs text-gray-500">Typing...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-purple-500/20 bg-[#0a0520] p-4">
          <form onSubmit={handleSubmit}>
            <div className="relative">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                className="w-full resize-none rounded-xl bg-[#120a30] border border-purple-500/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 pl-4 pr-14 py-3.5 text-sm transition-all"
                placeholder="Ask me anything..."
                disabled={isLoading}
                style={{ minHeight: '48px', maxHeight: '120px' }}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-400 hover:to-cyan-400 transition-all"
                  title="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
          <p className="text-[10px] text-gray-600 text-center mt-2">
            Powered by Perfionix AI • Press Enter to send
          </p>
        </div>
      </div>
    </div>
  )
}

export default ChatWidget
