import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, Save, Image as ImageIcon, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Post {
  id?: string;
  title: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  tags?: string[];
  content?: string;
}

interface DashboardAdminProps {
  posts: Post[];
  onUpdatePosts: (posts: Post[]) => void;
  onExit: () => void;
}

export default function DashboardAdmin({ posts, onUpdatePosts, onExit }: DashboardAdminProps) {
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  const handleSave = (post: Post) => {
    let updatedPosts;
    if (isCreating) {
      updatedPosts = [{ ...post, id: Date.now().toString() }, ...posts];
    } else {
      updatedPosts = posts.map(p => (p.id === post.id ? post : p));
    }
    onUpdatePosts(updatedPosts);
    setIsCreating(false);
    setEditingPost(null);
  };

  const handleDelete = (id: string | undefined) => {
    if (!id) return;
    if (window.confirm('Are you sure you want to delete this post?')) {
      const updatedPosts = posts.filter(p => p.id !== id);
      onUpdatePosts(updatedPosts);
    }
  };

  const filteredPosts = posts.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));

  const escapeXML = (str: string) => {
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&apos;');
  };

  const handleExportXML = () => {
    const xml = `<?xml version='1.0' encoding='UTF-8'?>
<feed xmlns='http://www.w3.org/2005/Atom' xmlns:openSearch='http://a9.com/-/spec/opensearchrss/1.0/' xmlns:gd='http://schemas.google.com/g/2005' xmlns:georss='http://www.georss.org/georss' xmlns:thr='http://purl.org/syndication/thread/1.0'>
  <id>tag:blogger.com,1999:blog-123456789.archive</id>
  <updated>${new Date().toISOString()}</updated>
  <title type='text'>Exported Posts</title>
${posts.map(post => `  <entry>
    <category scheme='http://schemas.google.com/g/2005#kind' term='http://schemas.google.com/blogger/2008/kind#post'/>
    ${post.category ? `<category scheme='http://www.blogger.com/atom/ns#' term='${escapeXML(post.category)}'/>` : ''}
    ${post.tags ? post.tags.map(tag => `<category scheme='http://www.blogger.com/atom/ns#' term='${escapeXML(tag)}'/>`).join('') : ''}
    <title type='text'>${escapeXML(post.title)}</title>
    <content type='html'>${escapeXML(`<div><img src="${post.image}" alt="${post.title}"/>\n${post.content || ''}\n<p>Date: ${post.date}</p><p>Read time: ${post.readTime}</p></div>`)}</content>
    <published>${new Date().toISOString()}</published>
    <updated>${new Date().toISOString()}</updated>
    <author>
      <name>${escapeXML(post.author || 'Author')}</name>
    </author>
  </entry>`).join('\n')}
</feed>`;

    const blob = new Blob([xml], { type: 'text/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'blogger-posts-export.xml';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pt-32 pb-32 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Admin Dashboard</h1>
          <p className="text-slate-500 font-medium">Manage your educational content and publications.</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search posts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 md:w-64 px-4 py-2 border border-slate-200 rounded-xl focus:border-cyan-600 outline-none text-sm"
          />
          <button
            onClick={handleExportXML}
            className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <Download size={16} /> Export XML
          </button>
          <button
            onClick={() => { setIsCreating(true); setEditingPost({ title: '', category: '', date: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }), author: 'Catur Pamungkas', readTime: '5 Min Read', image: '', content: '' }); }}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <Plus size={16} /> New Post
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-500 font-black uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((post) => (
                <tr key={post.id || post.title} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900 line-clamp-1">{post.title}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-cyan-50 text-cyan-700 rounded-lg text-xs font-bold">{post.category}</span>
                  </td>
                  <td className="px-6 py-4">{post.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => { setEditingPost(post); setIsCreating(false); }} className="p-2 text-slate-400 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(post.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredPosts.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-400 font-medium">No posts found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {(editingPost || isCreating) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between z-10">
                <h3 className="text-lg font-black text-slate-900">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
                <button
                  onClick={() => { setEditingPost(null); setIsCreating(false); }}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500">Post Title</label>
                  </div>
                  <input
                    type="text"
                    value={editingPost?.title || ''}
                    onChange={(e) => setEditingPost(prev => prev ? { ...prev, title: e.target.value } : null)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-cyan-600 outline-none font-bold text-slate-900"
                    placeholder="Enter engaging title..."
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500">Body Content</label>
                    <button
                      type="button"
                      disabled={isGeneratingAI || !editingPost?.title}
                      onClick={async () => {
                        if (!editingPost?.title) return;
                        setIsGeneratingAI(true);
                        try {
                          const res = await fetch('/api/generate-post', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ title: editingPost.title })
                          });
                          if (!res.ok) throw new Error('API error');
                          const data = await res.json();
                          setEditingPost(prev => prev ? { ...prev, content: data.content } : null);
                        } catch (error) {
                          console.error(error);
                          alert('Failed to generate content with AI. Ensure your API key is configured correctly.');
                        } finally {
                          setIsGeneratingAI(false);
                        }
                      }}
                      className="px-3 py-1.5 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {isGeneratingAI ? (
                        <span className="animate-pulse">Generating...</span>
                      ) : (
                        <>✨ AI Draft</>
                      )}
                    </button>
                  </div>
                  <textarea
                    value={editingPost?.content || ''}
                    onChange={(e) => setEditingPost(prev => prev ? { ...prev, content: e.target.value } : null)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-cyan-600 outline-none text-slate-900 font-mono text-xs min-h-[160px] resize-y"
                    placeholder="<p>Write your HTML content here or use AI Draft...</p>"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500">Category</label>
                    <input
                      type="text"
                      value={editingPost?.category || ''}
                      onChange={(e) => setEditingPost(prev => prev ? { ...prev, category: e.target.value } : null)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-cyan-600 outline-none text-slate-900"
                      placeholder="e.g. IPS SMP"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500">Read Time</label>
                    <input
                      type="text"
                      value={editingPost?.readTime || ''}
                      onChange={(e) => setEditingPost(prev => prev ? { ...prev, readTime: e.target.value } : null)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-cyan-600 outline-none text-slate-900"
                      placeholder="e.g. 5 Min Read"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">Cover Image URL</label>
                  <div className="flex gap-4">
                    <input
                      type="text"
                      value={editingPost?.image || ''}
                      onChange={(e) => setEditingPost(prev => prev ? { ...prev, image: e.target.value } : null)}
                      className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-cyan-600 outline-none text-slate-900"
                      placeholder="https://..."
                    />
                  </div>
                  {editingPost?.image && (
                    <div className="mt-4 aspect-video rounded-xl overflow-hidden border border-slate-200">
                      <img src={editingPost.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={editingPost?.tags?.join(', ') || ''}
                    onChange={(e) => {
                      const tags = e.target.value.split(',').map(t => t.trim()).filter(Boolean);
                      setEditingPost(prev => prev ? { ...prev, tags } : null);
                    }}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-cyan-600 outline-none text-slate-900"
                    placeholder="Edukasi, Teknologi, IPS"
                  />
                </div>
              </div>

              <div className="sticky bottom-0 bg-white border-t border-slate-100 px-6 py-4 flex items-center justify-end gap-4 z-10 rounded-b-3xl">
                <button
                  onClick={() => { setEditingPost(null); setIsCreating(false); }}
                  className="px-6 py-2.5 font-bold text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => editingPost && handleSave(editingPost)}
                  disabled={!editingPost?.title || !editingPost?.image}
                  className="px-6 py-2.5 bg-cyan-600 text-white font-bold rounded-xl shadow-lg shadow-cyan-600/20 hover:bg-cyan-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  <Save size={18} /> Save Post
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
