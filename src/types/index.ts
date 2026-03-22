export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  created_at: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  cover_image_url: string | null;
  category_id: string | null;
  published: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
  category?: Category;
  tags?: Tag[];
}

export interface Photo {
  id: string;
  title: string;
  description: string;
  image_url: string;
  thumbnail_url: string | null;
  post_id: string | null;
  created_at: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string | null;
  duration: number;
  post_id: string | null;
  created_at: string;
}

export interface DailyUpdate {
  id: string;
  content: string;
  media_url: string | null;
  media_type: 'image' | 'video' | 'none';
  created_at: string;
}
