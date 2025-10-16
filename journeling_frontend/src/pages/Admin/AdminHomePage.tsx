import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  BookOpen, 
  MessageSquare, 
  Flag, 
  Settings,
  Menu,
  X,
  Eye,
  AlertTriangle,
  type LucideIcon
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import { NavLink } from 'react-router-dom';

// Type Definitions
interface UserGrowthData { month: string; users: number; }
interface PostTrendsData { day: string; posts: number; }
interface MenuItem { id: string; icon: LucideIcon; label: string; }
interface Stat { label: string; value: string; icon: LucideIcon; change?: string; color?: string; }
interface RecentActivity { type: string; user: string; action: string; time: string; icon: LucideIcon; }
interface RecentPost { title: string; author: string; status: 'Published' | 'Draft' | 'Pending Review'; views: number; }
interface FlaggedContent { type: string; title: string; reporter: string; date: string; }
interface AdminHomePageProps {
  userGrowthData?: UserGrowthData[];
  postTrendsData?: PostTrendsData[];
  menuItems?: MenuItem[];
  stats?: Stat[];
  recentActivities?: RecentActivity[];
  recentPosts?: RecentPost[];
  flaggedContent?: FlaggedContent[];
}

// Axios API call
const fetchDashboardData = async () => {
  const response = await axios.get('http://localhost:3000/api/dashboard');
  return response.data;
};

// Default menu items
const defaultMenuItems: MenuItem[] = [
  // { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: '/users', icon: Users, label: 'User Management' },
  { id: '/blogmanagement', icon: FileText, label: 'Blog Management' },
  { id: '/journals', icon: BookOpen, label: 'Journal Management' },
  { id: '/comments', icon: MessageSquare, label: 'Comments & Feedback' },
  { id: '/reports', icon: Flag, label: 'Reports' },
  { id: '/sitesettings', icon: Settings, label: 'Site Settings' }
];

export default function AdminHomePage({
  userGrowthData = [],
  postTrendsData = [],
  menuItems = defaultMenuItems,
  stats = [],
  recentActivities = [],
  recentPosts = [],
  flaggedContent = []
}: AdminHomePageProps) {
  
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchDashboardData()
      .then(data => { setDashboardData(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  const statsData = dashboardData?.stats ? [
    { label: 'Total Users', value: String(dashboardData.stats.totalUsers), icon: Users, change: dashboardData.stats.usersChange || '', color: dashboardData.stats.usersColor || 'bg-blue-500' },
    { label: 'Total Posts', value: String(dashboardData.stats.totalPosts), icon: FileText, change: dashboardData.stats.postsChange || '', color: dashboardData.stats.postsColor || 'bg-green-500' },
    { label: 'Total Comments', value: String(dashboardData.stats.totalComments), icon: MessageSquare, change: dashboardData.stats.commentsChange || '', color: dashboardData.stats.commentsColor || 'bg-yellow-500' }
  ] : stats;

  const userGrowth = dashboardData?.userGrowth ?? userGrowthData;
  const postTrends = dashboardData?.postTrends ?? postTrendsData;
  const recentActs = dashboardData?.recentActivities ?? recentActivities;
  const recentPostsData = dashboardData?.recentPosts ?? recentPosts;
  const flagged = dashboardData?.flaggedContent ?? flaggedContent;
  const userInitials = dashboardData?.userInitials || '';

  return (
    <div className="flex min-h-screen bg-gray-100 pt-29">
      <aside className={`fixed top-20 bottom-0 left-0 z-40 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static`}>
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <NavLink to="/" onClick={() => setSidebarOpen(false)} className="text-xl font-bold hover:text-gray-300">Admin Panel</NavLink>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white hover:text-gray-300">
            <X size={24} />
          </button>
        </div>
        <nav className="p-4 overflow-y-auto h-full">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={`${item.id}`}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) => `flex items-center w-full p-3 rounded-lg transition-colors ${isActive ? 'bg-blue-600' : 'hover:bg-gray-800'}`}
                >
                  {item.icon && <item.icon size={20} className="mr-3" />}
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
        <header className="bg-white shadow-sm relative z-50">
          <div className="flex items-center justify-between p-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600 hover:text-gray-900">
              <Menu size={24} />
            </button>
            <h2 className="text-2xl font-semibold text-gray-800">Dashboard Overview</h2>
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-gray-900">
                <AlertTriangle size={20} />
                {dashboardData?.notifications > 0 && <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>}
              </button>
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                {userInitials}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex items-center justify-center h-full text-gray-500">Loading dashboard...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                {statsData.map((stat, index) => (
                  <div key={index} className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`${stat.color} p-3 rounded-lg`}>{stat.icon && <stat.icon size={24} className="text-white" />}</div>
                      {stat.change && <span className="text-green-500 text-sm font-semibold">{stat.change}</span>}
                    </div>
                    <h3 className="text-gray-600 text-sm mb-1">{stat.label}</h3>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">User Growth</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={userGrowth}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Post Trends (Last 7 Days)</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={postTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="posts" fill="#10B981" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
                  <div className="space-y-4">
                    {recentActs.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3 pb-4 border-b border-gray-200 last:border-0">
                        <div className="p-2 bg-gray-100 rounded-lg">{activity.icon && <activity.icon size={18} className="text-gray-600" />}</div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                          <p className="text-sm text-gray-600">{activity.action}</p>
                          <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Posts</h3>
                  <div className="space-y-4">
                    {recentPostsData.map((post, index) => (
                      <div key={index} className="pb-4 border-b border-gray-200 last:border-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-900 mb-1">{post.title}</h4>
                            <p className="text-xs text-gray-600">by {post.author}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full ${dashboardData?.postStatusColors?.[post.status] || 'bg-gray-100 text-gray-800'}`}>
                            {post.status}
                          </span>
                        </div>
                        <div className="flex items-center mt-2 text-xs text-gray-500">
                          <Eye size={14} className="mr-1" />
                          <span>{post.views} views</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Flagged Content</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Type</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Title</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Reported By</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {flagged.map((item, index) => (
                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm text-gray-900">{item.type}</td>
                          <td className="py-3 px-4 text-sm text-gray-900">{item.title}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{item.reporter}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{item.date}</td>
                          <td className="py-3 px-4">
                            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">{dashboardData?.reviewButtonLabel || 'Review'}</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
