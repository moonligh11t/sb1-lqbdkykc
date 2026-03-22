import { Home, Image, Video, Calendar, BookOpen, Tag } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">My Blog</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
              <Home className="w-5 h-5" />
              <span>Home</span>
            </a>
            <a href="#posts" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
              <BookOpen className="w-5 h-5" />
              <span>Articles</span>
            </a>
            <a href="#photos" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
              <Image className="w-5 h-5" />
              <span>Photos</span>
            </a>
            <a href="#videos" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
              <Video className="w-5 h-5" />
              <span>Videos</span>
            </a>
            <a href="#updates" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
              <Calendar className="w-5 h-5" />
              <span>Updates</span>
            </a>
            <a href="#categories" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
              <Tag className="w-5 h-5" />
              <span>Categories</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
