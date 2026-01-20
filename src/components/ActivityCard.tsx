type ActivityStatus = 'Not Started' | 'In Progress' | 'Completed';

interface Activity {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  status: ActivityStatus;
}

interface ActivityCardProps {
  activity: Activity;
  onOpen: () => void;
}

const statusStyles: Record<ActivityStatus, { bg: string; text: string; border: string }> = {
  'Not Started': {
    bg: 'bg-gray-100',
    text: 'text-gray-700',
    border: 'border-gray-200',
  },
  'In Progress': {
    bg: 'bg-yellow-50',
    text: 'text-yellow-800',
    border: 'border-yellow-200',
  },
  'Completed': {
    bg: 'bg-green-50',
    text: 'text-green-800',
    border: 'border-green-200',
  },
};

export function ActivityCard({ activity, onOpen }: ActivityCardProps) {
  const style = statusStyles[activity.status];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col">
      {/* Card Header */}
      <div className="mb-4">
        <h4 className="text-gray-900 mb-2">{activity.title}</h4>
        <p className="text-sm text-gray-600 mb-3">{activity.subtitle}</p>
        <span
          className={`inline-block text-xs px-3 py-1 rounded-full border ${style.bg} ${style.text} ${style.border}`}
        >
          {activity.status}
        </span>
      </div>

      {/* Card Description */}
      <div className="flex-1 mb-6">
        <p className="text-sm text-gray-700">
          {activity.description}
        </p>
      </div>

      {/* Card Action */}
      <button 
        onClick={onOpen}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
      >
        Open Activity
      </button>
    </div>
  );
}