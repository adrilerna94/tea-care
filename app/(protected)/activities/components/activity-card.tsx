'use client'

type Props = {
  activity: {
    id: number
    title: string
    category: string
    imageUrl?: string
  }
}

export default function ActivityCard({ activity }: Props) {
  return (
    <div className="rounded-xl border bg-white shadow-sm overflow-hidden hover:shadow-md transition">
      <img
        src={activity.imageUrl || '/placeholder.png'}
        alt={activity.title}
        className="h-40 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-slate-900">{activity.title}</h3>

        <p className="text-sm text-slate-500 mt-1">{activity.category}</p>
      </div>
    </div>
  )
}
