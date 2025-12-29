'use client'

import { useState } from 'react'
import { MessageSquare, Send, Clock, Users, FileText, Zap } from 'lucide-react'

interface Message {
  id: string
  phone: string
  message: string
  status: 'pending' | 'sent' | 'failed'
  scheduledTime?: string
}

export default function Home() {
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [bulkPhones, setBulkPhones] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [activeTab, setActiveTab] = useState<'single' | 'bulk' | 'scheduled' | 'templates'>('single')

  const templates = [
    { name: 'Welcome', text: 'Hi! Welcome to our service. How can we help you today?' },
    { name: 'Follow-up', text: 'Just following up on our previous conversation. Let me know if you need anything!' },
    { name: 'Reminder', text: 'This is a friendly reminder about your upcoming appointment.' },
    { name: 'Thank You', text: 'Thank you for your business! We appreciate your trust in us.' },
  ]

  const handleSingleMessage = () => {
    if (!phone || !message) {
      alert('Please enter both phone number and message')
      return
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      phone,
      message,
      status: 'sent',
    }

    setMessages([newMessage, ...messages])

    // Simulate WhatsApp redirect
    const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')

    setPhone('')
    setMessage('')
  }

  const handleBulkMessage = () => {
    if (!bulkPhones || !message) {
      alert('Please enter phone numbers and message')
      return
    }

    const phoneList = bulkPhones.split('\n').filter(p => p.trim())
    const newMessages: Message[] = phoneList.map(p => ({
      id: Date.now().toString() + Math.random(),
      phone: p.trim(),
      message,
      status: 'sent' as const,
    }))

    setMessages([...newMessages, ...messages])

    // Open first WhatsApp link
    if (phoneList.length > 0) {
      const whatsappUrl = `https://wa.me/${phoneList[0].replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')
      alert(`Opening WhatsApp for ${phoneList.length} contacts. You'll need to manually open each chat.`)
    }

    setBulkPhones('')
    setMessage('')
  }

  const handleScheduledMessage = () => {
    if (!phone || !message || !scheduledTime) {
      alert('Please enter phone number, message, and scheduled time')
      return
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      phone,
      message,
      status: 'pending',
      scheduledTime,
    }

    setMessages([newMessage, ...messages])
    alert(`Message scheduled for ${new Date(scheduledTime).toLocaleString()}. Note: Actual scheduling requires backend integration.`)

    setPhone('')
    setMessage('')
    setScheduledTime('')
  }

  const useTemplate = (templateText: string) => {
    setMessage(templateText)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <MessageSquare className="w-12 h-12 text-green-600" />
            <h1 className="text-4xl font-bold text-gray-800">WhatsApp Automation</h1>
          </div>
          <p className="text-gray-600">Send messages, schedule campaigns, and automate your WhatsApp communications</p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm text-center">
            <Send className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-semibold">Single Send</h3>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-semibold">Bulk Messaging</h3>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm text-center">
            <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h3 className="font-semibold">Schedule</h3>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm text-center">
            <FileText className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <h3 className="font-semibold">Templates</h3>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Panel */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              {/* Tabs */}
              <div className="flex gap-2 mb-6 border-b">
                <button
                  onClick={() => setActiveTab('single')}
                  className={`px-4 py-2 font-semibold transition ${
                    activeTab === 'single'
                      ? 'text-green-600 border-b-2 border-green-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Single Message
                </button>
                <button
                  onClick={() => setActiveTab('bulk')}
                  className={`px-4 py-2 font-semibold transition ${
                    activeTab === 'bulk'
                      ? 'text-green-600 border-b-2 border-green-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Bulk Send
                </button>
                <button
                  onClick={() => setActiveTab('scheduled')}
                  className={`px-4 py-2 font-semibold transition ${
                    activeTab === 'scheduled'
                      ? 'text-green-600 border-b-2 border-green-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Schedule
                </button>
                <button
                  onClick={() => setActiveTab('templates')}
                  className={`px-4 py-2 font-semibold transition ${
                    activeTab === 'templates'
                      ? 'text-green-600 border-b-2 border-green-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Templates
                </button>
              </div>

              {/* Single Message Tab */}
              {activeTab === 'single' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number (with country code)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1234567890"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={6}
                      placeholder="Type your message here..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handleSingleMessage}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </div>
              )}

              {/* Bulk Send Tab */}
              {activeTab === 'bulk' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Numbers (one per line)
                    </label>
                    <textarea
                      value={bulkPhones}
                      onChange={(e) => setBulkPhones(e.target.value)}
                      rows={6}
                      placeholder="+1234567890&#10;+0987654321&#10;+1122334455"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      placeholder="Type your message here..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handleBulkMessage}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
                  >
                    <Users className="w-5 h-5" />
                    Send to Multiple Contacts
                  </button>
                </div>
              )}

              {/* Scheduled Tab */}
              {activeTab === 'scheduled' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1234567890"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Schedule Time
                    </label>
                    <input
                      type="datetime-local"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      placeholder="Type your message here..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handleScheduledMessage}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
                  >
                    <Clock className="w-5 h-5" />
                    Schedule Message
                  </button>
                  <p className="text-sm text-gray-500 text-center">
                    Note: Full scheduling requires backend integration
                  </p>
                </div>
              )}

              {/* Templates Tab */}
              {activeTab === 'templates' && (
                <div className="space-y-4">
                  <p className="text-gray-600 mb-4">Click a template to use it in your message</p>
                  {templates.map((template, idx) => (
                    <div
                      key={idx}
                      onClick={() => useTemplate(template.text)}
                      className="p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 cursor-pointer transition"
                    >
                      <h3 className="font-semibold text-gray-800 mb-1">{template.name}</h3>
                      <p className="text-gray-600 text-sm">{template.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* History Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                Message History
              </h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {messages.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-8">No messages yet</p>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className="p-3 border border-gray-200 rounded-lg text-sm"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-700">{msg.phone}</span>
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            msg.status === 'sent'
                              ? 'bg-green-100 text-green-700'
                              : msg.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {msg.status}
                        </span>
                      </div>
                      <p className="text-gray-600 text-xs mb-1 line-clamp-2">{msg.message}</p>
                      {msg.scheduledTime && (
                        <p className="text-gray-400 text-xs">
                          Scheduled: {new Date(msg.scheduledTime).toLocaleString()}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">How it works:</h3>
          <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
            <li>Single messages open WhatsApp Web directly with your message</li>
            <li>Bulk sending requires manual confirmation for each contact (WhatsApp limitation)</li>
            <li>Scheduling stores messages locally (backend integration needed for automation)</li>
            <li>Use templates to speed up your messaging workflow</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
