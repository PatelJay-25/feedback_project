import React, { useEffect, useState } from 'react'
import { Activity, TrendingUp } from 'lucide-react'
import FeedbackForm from './components/FeedbackForm'
import FeedbackTable from './components/FeedbackTable'
import StatsCards from './components/StatsCards'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function App() {
  const [feedbacks, setFeedbacks] = useState([])
  const [stats, setStats] = useState({ total: 0, avgRating: 0, positives: 0, negatives: 0 })

  const fetchAll = async () => {
    try {
      const res = await fetch(`${API}/feedback`)
      const data = await res.json()
      setFeedbacks(data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchStats = async () => {
    try {
      const res = await fetch(`${API}/feedback/stats`)
      const data = await res.json()
      setStats(data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchAll();
    fetchStats();
  }, [])

  const onNew = () => {
    fetchAll();
    fetchStats();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Header */}
        <header className="mb-8 md:mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
              <Activity className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Feedback Dashboard
            </h1>
          </div>
          <p className="text-slate-600 text-sm md:text-base ml-11">Collect, analyze & manage customer feedback seamlessly</p>
        </header>

        {/* Stats Section */}
        <div className="mb-8 md:mb-12">
          <StatsCards stats={stats} />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-blue-100">
              <FeedbackForm onSuccess={onNew} apiBase={API} />
            </div>
          </div>

          {/* Table Section */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-blue-100">
              <FeedbackTable feedbacks={feedbacks} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
