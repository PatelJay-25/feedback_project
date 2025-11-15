import React, { useState, useMemo } from 'react'
import { Download, Filter, Star, User, Mail, Calendar, MessageCircle } from 'lucide-react'

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch { return iso }
}

function getRatingColor(rating) {
  if (rating >= 4) return 'bg-gradient-to-r from-green-500 to-emerald-500'
  if (rating < 3) return 'bg-gradient-to-r from-red-500 to-rose-500'
  return 'bg-gradient-to-r from-yellow-500 to-amber-500'
}

export default function FeedbackTable({ feedbacks = [] }) {
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(() => {
    if (filter === 'all') return feedbacks
    if (filter === 'positive') return feedbacks.filter(f => f.rating >= 4)
    if (filter === 'negative') return feedbacks.filter(f => f.rating < 3)
    const num = parseInt(filter, 10)
    if (!isNaN(num)) return feedbacks.filter(f => f.rating === num)
    return feedbacks
  }, [feedbacks, filter])

  const exportCSV = () => {
    const rows = [['Name','Email','Rating','Message','CreatedAt']]
    filtered.forEach(f => rows.push([f.name||'', f.email||'', f.rating, `"${(f.message||'').replace(/"/g,'""')}"`, f.createdAt]))
    const csv = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'feedbacks.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 p-6 md:p-8 border-b border-slate-200">
        <h3 className="text-lg md:text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
          <MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
          All Feedbacks
        </h3>
        
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 items-stretch sm:items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3">
            <Filter className="w-4 h-4 text-slate-600" />
            <select 
              value={filter} 
              onChange={e=>setFilter(e.target.value)} 
              className="rounded-lg border-2 border-slate-200 focus:border-blue-500 focus:outline-none px-3 py-2 bg-white text-slate-900 text-sm font-medium transition-colors"
            >
              <option value="all">All Feedbacks</option>
              <option value="positive">✅ Positive (4-5)</option>
              <option value="negative">❌ Negative (&lt;3)</option>
              <option value="5">⭐ 5 Stars</option>
              <option value="4">⭐ 4 Stars</option>
              <option value="3">⭐ 3 Stars</option>
              <option value="2">⭐ 2 Stars</option>
              <option value="1">⭐ 1 Star</option>
            </select>
            <span className="text-xs md:text-sm text-slate-600 font-medium whitespace-nowrap">
              {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>

          <button 
            onClick={exportCSV} 
            className="flex items-center justify-center gap-2 px-4 py-2 md:py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 font-medium text-sm hover:shadow-lg"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export CSV</span>
            <span className="sm:hidden">Export</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-x-auto overflow-y-auto p-6 md:p-8">
        {filtered.length > 0 ? (
          <div className="space-y-3 md:space-y-4">
            {filtered.map(f => (
              <div 
                key={f._id} 
                className="bg-gradient-to-br from-white to-slate-50 rounded-lg border border-slate-200 p-4 md:p-5 hover:shadow-md transition-all duration-200 hover:border-blue-300"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h4 className="font-bold text-slate-900 text-sm md:text-base flex items-center gap-1.5">
                        <User className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        {f.name}
                      </h4>
                      <span className={`${getRatingColor(f.rating)} text-white px-2 py-0.5 rounded-full text-xs font-bold shadow-sm`}>
                        {f.rating} ⭐
                      </span>
                    </div>
                    {f.email && (
                      <p className="text-xs md:text-sm text-slate-600 flex items-center gap-1 mb-2">
                        <Mail className="w-3 h-3 flex-shrink-0" />
                        {f.email}
                      </p>
                    )}
                    <p className="text-xs md:text-sm text-slate-700 leading-relaxed break-words">{f.message}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(f.createdAt)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <MessageCircle className="w-16 h-16 text-slate-200 mb-4" />
            <p className="text-slate-500 font-medium">No feedbacks yet</p>
            <p className="text-slate-400 text-sm">Start by submitting your first feedback!</p>
          </div>
        )}
      </div>
    </div>
  )
}
