import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { DailyUpdate } from '../types';
import { Calendar, Image, Video } from 'lucide-react';

export default function DailyUpdates() {
  const [updates, setUpdates] = useState<DailyUpdate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUpdates();
  }, []);

  const fetchUpdates = async () => {
    try {
      const { data, error } = await supabase
        .from('daily_updates')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      setUpdates(data || []);
    } catch (error) {
      console.error('Error fetching updates:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <section id="updates" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Daily Updates</h2>
          <p className="text-lg text-gray-600">Quick moments from my day</p>
        </div>

        <div className="space-y-6">
          {updates.map((update) => (
            <div
              key={update.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-500">
                      {formatDate(update.created_at)}
                    </span>
                    {update.media_type !== 'none' && (
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        {update.media_type === 'image' && <Image className="w-3 h-3" />}
                        {update.media_type === 'video' && <Video className="w-3 h-3" />}
                      </span>
                    )}
                  </div>

                  <p className="text-gray-800 mb-3 leading-relaxed whitespace-pre-wrap">
                    {update.content}
                  </p>

                  {update.media_url && update.media_type === 'image' && (
                    <div className="rounded-lg overflow-hidden mt-4">
                      <img
                        src={update.media_url}
                        alt="Update media"
                        className="w-full h-auto max-h-96 object-cover"
                      />
                    </div>
                  )}

                  {update.media_url && update.media_type === 'video' && (
                    <div className="rounded-lg overflow-hidden mt-4">
                      <video
                        src={update.media_url}
                        controls
                        className="w-full h-auto max-h-96"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {updates.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No updates yet. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  );
}
