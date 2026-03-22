import { BookOpen, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold">My Blog</span>
          </div>

          <p className="text-gray-400 text-center max-w-md">
            Sharing stories, photos, videos, and daily moments from my journey
          </p>

          <div className="flex items-center gap-1 text-sm text-gray-400">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>in {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
