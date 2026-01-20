import { FileText } from 'lucide-react';

type SessionStatus = 'Not Started' | 'Draft Submitted' | 'Feedback Received' | 'Feedback Complete';

interface Session {
  id: number;
  title: string;
  status: SessionStatus;
}

interface SessionCardProps {
  session: Session;
  onClick: () => void;
  onViewHistory: () => void;
}

const statusStyles: Record<SessionStatus, { bg: string; text: string; border: string }> = {
  'Not Started': {
    bg: 'bg-gray-100',
    text: 'text-gray-700',
    border: 'border-gray-200',
  },
  'Draft Submitted': {
    bg: 'bg-yellow-50',
    text: 'text-yellow-800',
    border: 'border-yellow-200',
  },
  'Feedback Received': {
    bg: 'bg-blue-50',
    text: 'text-blue-800',
    border: 'border-blue-200',
  },
  'Feedback Complete': {
    bg: 'bg-green-50',
    text: 'text-green-800',
    border: 'border-green-200',
  },
};

export function SessionCard({ session, onClick, onViewHistory }: SessionCardProps) {
  const style = statusStyles[session.status];

  return (
    <div 
      onClick={onClick}
      className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="text-gray-900">
          Session {session.id}
        </div>
        <span
          className={`text-xs px-2 py-1 rounded-full border ${style.bg} ${style.text} ${style.border} whitespace-nowrap`}
        >
          {session.status}
        </span>
      </div>
      <div className="text-sm text-gray-700">
        {session.title}
      </div>
      {session.status === 'Feedback Complete' && session.id === 1 && (
        <div className="mt-3 space-y-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewHistory();
            }}
            className="w-full text-xs text-blue-600 hover:text-blue-700 hover:underline flex items-center gap-1"
          >
            <FileText className="w-3 h-3" />
            View Activity History
          </button>
        </div>
      )}
    </div>
  );
}