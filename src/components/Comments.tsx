import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface Comment {
  id: number;
  name: string;
  message: string;
  created_at: string;
}

interface Props {
  slug: string;
}

function timeAgo(dateStr: string): string {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function Comments({ slug }: Props) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    supabase
      .from('comments')
      .select('*')
      .eq('slug', slug)
      .order('created_at', { ascending: false })
      .then(({ data }) => { if (data) setComments(data); });

    const channel = supabase
      .channel(`comments:${slug}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'comments', filter: `slug=eq.${slug}` },
        (payload) => setComments((prev) => [payload.new as Comment, ...prev])
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const trimName = name.trim();
    const trimMsg = message.trim();

    if (!trimName || trimMsg.length < 3) {
      setError('Please enter your name and a message (min 3 characters).');
      return;
    }
    if (trimMsg.length > 1000) {
      setError('Message is too long (max 1000 characters).');
      return;
    }

    setStatus('submitting');
    const { error: err } = await supabase
      .from('comments')
      .insert({ slug, name: trimName, message: trimMsg });

    if (err) {
      setStatus('error');
      setError('Failed to post comment. Please try again.');
    } else {
      setName('');
      setMessage('');
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
        Comments{comments.length > 0 ? ` (${comments.length})` : ''}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-10 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50"
      >
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4 uppercase tracking-wide">
          Leave a comment
        </h3>
        <div className="grid gap-4">
          <div>
            <label htmlFor="comment-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="comment-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              maxLength={60}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
          <div>
            <label htmlFor="comment-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="comment-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your thoughts…"
              rows={4}
              maxLength={1000}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
            />
            <p className="text-xs text-slate-400 mt-1 text-right">{message.length}/1000</p>
          </div>
        </div>

        {error && <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}
        {status === 'success' && <p role="status" className="mt-3 text-sm text-green-600 dark:text-green-400">✓ Comment posted!</p>}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="mt-4 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {status === 'submitting' ? 'Posting…' : 'Post Comment'}
        </button>
      </form>

      {comments.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400 text-sm">No comments yet. Be the first!</p>
      ) : (
        <ul className="space-y-6">
          {comments.map((c) => (
            <li key={c.id} className="flex gap-4">
              <div
                className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-semibold text-sm select-none"
                aria-hidden="true"
              >
                {c.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-semibold text-slate-900 dark:text-white text-sm">{c.name}</span>
                  <span className="text-xs text-slate-400">{timeAgo(c.created_at)}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-sm whitespace-pre-wrap break-words">{c.message}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
