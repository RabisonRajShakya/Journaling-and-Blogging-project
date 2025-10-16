import { useState } from 'react';
import axios from 'axios';
import {
  Save,
  Eye,
  Send,
  Image,
  Smile,
  Calendar,
  Tag,
  Lock,
  Globe,
  Bold,
  Italic,
  List,
  Link,
  AlignLeft,
  Type,
  Sparkles,
  BookOpen,
  PenTool,
  Clock,
  CheckCircle,
} from 'lucide-react';
import ProfessionalSidebar from '../../component/Professional Dashboard/ProfessionalSidebar';

interface JournalOrBlog {
  title: string;
  content: string;
  mood?: string;
  privacy: 'private' | 'public';
  tags?: string;
  schedule?: string;
  type: 'journal' | 'blog';
}

function WritePage() {
  const [contentType, setContentType] = useState<'journal' | 'blog'>('journal');
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [mood, setMood] = useState<string>('');
  const [privacy, setPrivacy] = useState<'private' | 'public'>('private');
  const [tags, setTags] = useState<string>('');
  const [schedule, setSchedule] = useState<string>('');
  const [wordCount, setWordCount] = useState<number>(0);
  const [autoSaved, setAutoSaved] = useState<boolean>(false);

  const moods = ['😊','😢','😡','😌','🤔','😴','🎉','💪','❤️','🌟','✨','🔥'];

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setContent(text);
    setWordCount(text.trim().split(/\s+/).filter(w => w.length > 0).length);
  };

  const accessToken = localStorage.getItem('accessToken');
  const url = window.location.href;

  const handleAutoSave = async () => {
    setAutoSaved(true);
    try {
      await axios.post(
        'http://localhost:3000/api/userwrite/journal/create',
        {
          title,
          content,
          mood,
          privacy,
          tags,
          schedule,
          type: contentType
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            url: url
          }
        }
      );
    } catch (error) {
      console.error(error);
    }
    setTimeout(() => setAutoSaved(false), 2000);
  };

  const handlePublish = async () => {
    try {
      await axios.post(
        'http://localhost:3000/api/userwrite/journal/create',
        {
          title,
          content,
          mood,
          privacy,
          tags,
          schedule,
          type: contentType
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            url: url
          }
        }
      );
      alert('Published successfully!');
    } catch (error) {
      console.error(error);
      alert('Failed to publish');
    }
  };

  const formatOptions = [
    { icon: Bold, label: 'Bold' },
    { icon: Italic, label: 'Italic' },
    { icon: List, label: 'List' },
    { icon: Link, label: 'Link' },
    { icon: AlignLeft, label: 'Quote' },
    { icon: Type, label: 'Heading' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 mt-30">
      <ProfessionalSidebar />

      <div className="flex-1">
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
          {/* Header */}
          <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
                  <button
                    onClick={() => setContentType('journal')}
                    className={`px-5 py-2 rounded-lg font-semibold flex items-center gap-2 ${
                      contentType === 'journal' ? 'bg-white text-indigo-600 shadow-md' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" /> Journal
                  </button>
                  <button
                    onClick={() => setContentType('blog')}
                    className={`px-5 py-2 rounded-lg font-semibold flex items-center gap-2 ${
                      contentType === 'blog' ? 'bg-white text-purple-600 shadow-md' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <PenTool className="w-4 h-4" /> Blog Post
                  </button>
                </div>
                <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{wordCount} words</span>
                  <span className="text-gray-300">•</span>
                  <span>{Math.ceil(wordCount / 200)} min read</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg flex items-center gap-2">
                  <Eye className="w-4 h-4" /> Preview
                </button>
                <button onClick={handleAutoSave} className="px-4 py-2 bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-lg flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Draft
                </button>
                <button onClick={handlePublish} className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-bold flex items-center gap-2">
                  <Send className="w-4 h-4" /> Publish
                </button>
              </div>
            </div>
          </header>

          {/* Main Body */}
          <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Editor */}
            <div className="lg:col-span-3 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="p-8 border-b border-gray-100">
                <input
                  type="text"
                  placeholder={contentType === 'journal' ? "What's on your mind today?" : 'Enter your blog title...'}
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full text-4xl font-bold text-gray-900 placeholder-gray-300 focus:outline-none"
                />
              </div>

              {/* Formatting Toolbar */}
              <div className="px-8 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2 flex-wrap">
                {formatOptions.map((option, idx) => (
                  <button key={idx} className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-gray-600 hover:text-indigo-600">
                    <option.icon className="w-5 h-5" />
                  </button>
                ))}
                <div className="h-6 w-px bg-gray-300 mx-2"></div>
                <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-gray-600 hover:text-indigo-600 flex items-center gap-2">
                  <Image className="w-5 h-5" /> Add Image
                </button>
                <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-gray-600 hover:text-indigo-600">
                  <Sparkles className="w-5 h-5" />
                </button>
              </div>

              {/* Content Editor */}
              <div className="p-8">
                <textarea
                  placeholder={contentType === 'journal' ? 'Start writing your thoughts...' : 'Share your story...'}
                  value={content}
                  onChange={handleContentChange}
                  className="w-full min-h-[500px] text-lg text-gray-800 placeholder-gray-400 focus:outline-none leading-relaxed resize-none"
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Mood Selector */}
              <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Smile className="w-5 h-5 text-indigo-500" /> Mood
                </h3>
                <div className="flex flex-wrap gap-2">
                  {moods.map((m, i) => (
                    <button key={i} onClick={() => setMood(m)} className={`text-2xl transition transform hover:scale-110 ${m === mood ? 'ring-2 ring-indigo-500 rounded-lg' : ''}`}>{m}</button>
                  ))}
                </div>
              </div>

              {/* Privacy */}
              <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-indigo-500" /> Privacy
                </h3>
                <div className="flex flex-col gap-2">
                  <button onClick={() => setPrivacy('private')} className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${privacy === 'private' ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-gray-50 text-gray-700'}`}><Lock className="w-4 h-4" /> Private</button>
                  <button onClick={() => setPrivacy('public')} className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${privacy === 'public' ? 'bg-purple-50 text-purple-700' : 'hover:bg-gray-50 text-gray-700'}`}><Globe className="w-4 h-4" /> Public</button>
                </div>
              </div>

              {/* Tags */}
              <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Tag className="w-5 h-5 text-indigo-500" /> Tags
                </h3>
                <input type="text" placeholder="e.g. productivity, wellness" value={tags} onChange={e => setTags(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"/>
              </div>

              {/* Schedule */}
              <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-500" /> Schedule Post
                </h3>
                <input type="datetime-local" value={schedule} onChange={e => setSchedule(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"/>
              </div>

              {/* Writing Stats */}
              <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-indigo-500" /> Writing Stats
                </h3>
                <p className="text-sm text-gray-700">
                  <strong>{wordCount}</strong> words<br/>
                  <strong>{Math.ceil(wordCount / 200)}</strong> min read
                </p>
              </div>

              {/* Auto-Save */}
              {autoSaved && (
                <div className="bg-green-50 text-green-700 rounded-xl p-3 flex items-center gap-2 border border-green-100">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Draft auto-saved</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WritePage;
