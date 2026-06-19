import React from 'react'

export default function TrainerCard({ name = 'Trainer', role = 'Instructor' }) {
  return (
    <div className="flex items-center space-x-4 p-4 border rounded">
      <div className="w-12 h-12 bg-gray-200 rounded-full" />
      <div>
        <div className="font-semibold">{name}</div>
        <div className="text-sm text-gray-500">{role}</div>
      </div>
    </div>
  )
}
