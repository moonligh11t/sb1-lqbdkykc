import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Category, Tag } from '../types';
import { FolderOpen, Tag as TagIcon } from 'lucide-react';

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [categoriesResult, tagsResult] = await Promise.all([
        supabase
          .from('categories')
          .select('*')
          .order('name'),
        supabase
          .from('tags')
          .select('*')
          .order('name')
          .limit(20)
      ]);

      if (categoriesResult.error) throw categoriesResult.error;
      if (tagsResult.error) throw tagsResult.error;

      setCategories(categoriesResult.data || []);
      setTags(tagsResult.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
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
    <section id="categories" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Categories & Tags</h2>
          <p className="text-lg text-gray-600">Explore content by topic</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <FolderOpen className="w-6 h-6 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">Categories</h3>
            </div>

            <div className="space-y-3">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="bg-gray-50 hover:bg-blue-50 rounded-lg p-4 transition-colors cursor-pointer border border-gray-200 hover:border-blue-300"
                >
                  <h4 className="font-semibold text-gray-900 mb-1">{category.name}</h4>
                  {category.description && (
                    <p className="text-sm text-gray-600">{category.description}</p>
                  )}
                </div>
              ))}
            </div>

            {categories.length === 0 && (
              <p className="text-gray-500 text-center py-8">No categories yet</p>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2 mb-6">
              <TagIcon className="w-6 h-6 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">Popular Tags</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag.id}
                  className="inline-block px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-full text-sm font-medium cursor-pointer transition-colors"
                >
                  #{tag.name}
                </span>
              ))}
            </div>

            {tags.length === 0 && (
              <p className="text-gray-500 text-center py-8">No tags yet</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
