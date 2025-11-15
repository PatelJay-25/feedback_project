import React from 'react'
import { MessageCircle, Star, ThumbsUp, ThumbsDown } from 'lucide-react'

export default function StatsCards({ stats = {} }) {
  const { total = 0, avgRating = 0, positives = 0, negatives = 0 } = stats
  
  const cards = [
    {
      title: 'Total Feedbacks',
      value: total,
      icon: MessageCircle,
      color: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-600'
    },
    {
      title: 'Average Rating',
      value: avgRating.toFixed(1),
      icon: Star,
      color: 'from-yellow-500 to-yellow-600',
      textColor: 'text-yellow-600'
    },
    {
      title: 'Positive',
      value: positives,
      icon: ThumbsUp,
      color: 'from-green-500 to-green-600',
      textColor: 'text-green-600'
    },
    {
      title: 'Negative',
      value: negatives,
      icon: ThumbsDown,
      color: 'from-red-500 to-red-600',
      textColor: 'text-red-600'
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {cards.map((card, idx) => {
        const Icon = card.icon
        return (
          <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-slate-100 overflow-hidden group">
            <div className={`bg-gradient-to-br ${card.color} p-4 md:p-6 text-white`}>
              <Icon className="w-6 h-6 md:w-8 md:h-8 mb-2 opacity-90" />
              <p className="text-xs md:text-sm opacity-90 font-medium">{card.title}</p>
            </div>
            <div className="p-4 md:p-6">
              <div className={`text-3xl md:text-4xl font-bold ${card.textColor}`}>{card.value}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
