import React from 'react';

const defaultActivities = [
  {
    id: 1,
    title: 'Complaint Management',
    timeAgo: '3 minutes ago',
    fiaId: '078887255',
    status: 'Resolved',
    duration: '19 days ago',
  },
  {
    id: 2,
    title: 'Complaint Tracking',
    timeAgo: '2 minutes ago',
    fiaId: '069937622',
    status: 'Pending',
    duration: '18 days ago',
  },
  {
    id: 3,
    title: 'Complaint Review',
    timeAgo: '2 minutes ago',
    fiaId: '078822738',
    status: 'In Progress',
    duration: '19 days ago',
  },
  {
    id: 4,
    title: 'Complaint Management',
    timeAgo: '1 minute ago',
    fiaId: '067372731',
    status: 'In Progress',
    duration: '18 days ago',
  },
  {
    id: 5,
    title: 'Complaint Resolution',
    timeAgo: '7 minute ago',
    fiaId: '073387823',
    status: 'Resolved',
    duration: '11 days ago',
  },
];

const statusStyles = {
  Resolved: 'bg-[#E9F9B8] text-[#4A5D14]',
  Pending: 'bg-[#FDE9C9] text-[#B87324]',
  'In Progress': 'bg-[#EBF9BD] text-[#566B16]',
};

const RecentActivityTable = ({ activities = defaultActivities }) => {
  return (
    <div className="w-full bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden">
      {/* Top Bar: Title & Submit New Complaint Button */}
      <div className="flex items-center justify-between px-6 py-5">
        <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>

        <button
          type="button"
          className="bg-[#E6FF2B] hover:bg-[#d8f21d] text-gray-900 font-medium text-sm px-5 py-2.5 rounded-xl transition-colors"
        >
          Submit New Complaint
        </button>
      </div>

      {/* Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F8F9FA] border-y border-gray-100 text-xs font-medium text-gray-500">
              <th className="py-3.5 px-6">Complaint</th>
              <th className="py-3.5 px-6">Fia ID</th>
              <th className="py-3.5 px-6">Status</th>
              <th className="py-3.5 px-6">Duration</th>
              <th className="py-3.5 px-6 text-right"></th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-sm">
            {activities.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-gray-50/70 transition-colors"
              >
                {/* Complaint Title & Subtext */}
                <td className="py-4 px-6">
                  <div className="font-medium text-gray-900">{item.title}</div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {item.timeAgo}
                  </div>
                </td>

                {/* FIA ID */}
                <td className="py-4 px-6 text-gray-700 font-normal">
                  {item.fiaId}
                </td>

                {/* Status Badge */}
                <td className="py-4 px-6">
                  <span
                    className={`inline-block px-3 py-1 rounded-md text-xs font-medium ${
                      statusStyles[item.status] || 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                {/* Duration */}
                <td className="py-4 px-6 text-gray-600">{item.duration}</td>

                {/* Row Action Dots */}
                <td className="py-4 px-6 text-right">
                  <button
                    type="button"
                    className="text-gray-800 hover:text-gray-500 font-bold tracking-widest px-2 py-1"
                    aria-label="More options"
                  >
                    •••
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentActivityTable;