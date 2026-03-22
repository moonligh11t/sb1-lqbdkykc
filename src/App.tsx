import Navigation from './components/Navigation';
import Hero from './components/Hero';
import PostList from './components/PostList';
import PhotoGallery from './components/PhotoGallery';
import VideoList from './components/VideoList';
import DailyUpdates from './components/DailyUpdates';
import Categories from './components/Categories';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <PostList />
      <PhotoGallery />
      <VideoList />
      <DailyUpdates />
      <Categories />
      <Footer />
    </div>
  );
}

export default App;
