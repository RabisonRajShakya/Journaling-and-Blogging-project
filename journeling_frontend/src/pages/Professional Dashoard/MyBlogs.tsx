import { useState, useEffect } from 'react';
import {
  PenTool,
  Calendar,
  Search,
  Filter,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Clock,
  TrendingUp,
  BarChart3,
  Globe,
  Lock,
  X,
} from 'lucide-react';
import ProfessionalSidebar from '../../component/Professional Dashboard/ProfessionalSidebar';
import axios from 'axios';

// ✅ Define Blog Type
interface Blog {
  _id: string;
  title: string;
  content: string;
  category: string;
  status: 'draft' | 'published';
  isPrivate: boolean;
  createdAt: string;
  views?: number;
  likes?: number;
  comments?: number;
  shares?: number;
}

interface FormData {
  title: string;
  content: string;
  category: string;
  status: 'draft' | 'published';
  isPrivate: boolean;
}

function MyBlogs(): JSX.Element {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterBy, setFilterBy] = useState<string>('all');
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editBlog, setEditBlog] = useState<Blog | null>(null);
  const [formData, setFormData] = useState<FormData>({
    title: '',
    content: '',
    category: '',
    status: 'draft',
    isPrivate: false,
  });

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async (): Promise<void> => {
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) return;
      const response = await axios.get<Blog[]>('http://localhost:3000/api/myBlog', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBlogs(response.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (): Promise<void> => {
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) return;
      if (editBlog) {
        await axios.put(`http://localhost:3000/api/myBlog/${editBlog._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post('http://localhost:3000/api/myBlog', formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      setIsModalOpen(false);
      setEditBlog(null);
      setFormData({ title: '', content: '', category: '', status: 'draft', isPrivate: false });
      fetchBlogs();
    } catch (error) {
      console.error('Error saving blog:', error);
    }
  };

  const handleDelete = async (id: string): Promise<void> => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;
    try {
      const token = localStorage.getItem('accessToken');
      await axios.delete(`http://localhost:3000/api/myBlog/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchBlogs();
    } catch (error) {
      console.error('Error deleting blog:', error);
    }
  };

  const stats = [
    { label: 'Total Blogs', value: blogs.length, icon: PenTool, color: 'purple' },
    { label: 'Published', value: blogs.filter(b => b.status === 'published').length, icon: Globe, color: 'green' },
    { label: 'Total Views', value: blogs.reduce((sum, b) => sum + (b.views || 0), 0), icon: Eye, color: 'blue' },
    {
      label: 'Engagement',
      value: blogs.reduce((sum, b) => sum + ((b.likes || 0) + (b.comments || 0) + (b.shares || 0)), 0),
      icon: TrendingUp,
      color: 'orange',
    },
  ];

  const categories = [
    { name: 'All Posts', count: blogs.length, active: true },
    ...Array.from(new Set(blogs.map(b => b.category))).map(cat => ({
      name: cat,
      count: blogs.filter(b => b.category === cat).length,
      active: false,
    })),
    { name: 'Drafts', count: blogs.filter(b => b.status === 'draft').length, active: false },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600 text-lg">Loading your blogs...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen mt-30">
      <ProfessionalSidebar />
      <div className="flex-1 bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 ">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  My Blog Posts
                </h1>
                <p className="text-gray-600">Manage and track your published content</p>
              </div>
              <button
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-bold hover:shadow-2xl transition-all duration-300 flex items-center gap-2 transform hover:-translate-y-1 hover:scale-105"
                onClick={() => setIsModalOpen(true)}
              >
                <Plus className="w-5 h-5" />
                Create New Blog
              </button>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search your blog posts..."
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:outline-none transition-all hover:border-gray-300"
                />
              </div>
              <div className="flex gap-3">
                <button className="px-5 py-3 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all flex items-center gap-2 font-semibold text-gray-700">
                  <Filter className="w-5 h-5" />
                  Filter
                </button>
                <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-5 py-2 rounded-lg font-semibold transition-all ${
                      viewMode === 'grid' ? 'bg-white text-purple-600 shadow-md' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-5 py-2 rounded-lg font-semibold transition-all ${
                      viewMode === 'list' ? 'bg-white text-purple-600 shadow-md' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    List
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats, Sidebar, Blog Grid */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`w-14 h-14 bg-${stat.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                  <stat.icon className={`w-7 h-7 text-${stat.color}-600`} />
                </div>
                <p className="text-3xl font-extrabold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {categories.map((cat, idx) => (
                <div
                  key={idx}
                  className={`px-4 py-2 rounded-lg ${
                    cat.active ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'
                  } transition cursor-pointer`}
                >
                  {cat.name} ({cat.count})
                </div>
              ))}
            </div>

            {/* Blog Grid */}
            <div
              className={`lg:col-span-3 grid gap-6 ${
                viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
              }`}
            >
              {blogs.map(blog => (
                <div
                  key={blog._id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
                >
                  <div className="bg-gradient-to-br from-indigo-50 to-pink-50 p-6 relative">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-4xl">📝</span>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                        <button
                          onClick={() => {
                            setEditBlog(blog);
                            setFormData(blog);
                            setIsModalOpen(true);
                          }}
                          className="p-2 hover:bg-white/50 rounded-lg"
                        >
                          <Edit className="w-5 h-5 text-blue-600" />
                        </button>
                        <button onClick={() => handleDelete(blog._id)} className="p-2 hover:bg-white/50 rounded-lg">
                          <Trash2 className="w-5 h-5 text-red-600" />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{blog.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">{blog.content}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-sm text-gray-500">Status: {blog.status}</span>
                      <span className="text-sm text-gray-500">{blog.isPrivate ? <Lock /> : <Globe />}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-600 hover:text-gray-900">
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold mb-4">{editBlog ? 'Edit Blog' : 'Create New Blog'}</h2>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Title"
                className="w-full border p-3 rounded-xl"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
              />
              <textarea
                placeholder="Content"
                className="w-full border p-3 rounded-xl"
                rows={4}
                value={formData.content}
                onChange={e => setFormData({ ...formData, content: e.target.value })}
              ></textarea>
              <input
                type="text"
                placeholder="Category"
                className="w-full border p-3 rounded-xl"
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
              />
              <select
                className="w-full border p-3 rounded-xl"
                value={formData.status}
                onChange={e => setFormData({ ...formData, status: e.target.value as 'draft' | 'published' })}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
              <label className="flex items-center gap-2 text-gray-700">
                <input
                  type="checkbox"
                  checked={formData.isPrivate}
                  onChange={e => setFormData({ ...formData, isPrivate: e.target.checked })}
                />
                Private
              </label>
              <button
                onClick={handleCreate}
                className="w-full mt-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-bold hover:shadow-xl transition-all"
              >
                {editBlog ? 'Update Blog' : 'Create Blog'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyBlogs;
