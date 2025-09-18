export interface Post {
    id: number; 
    title: string; 
    author: string; 
    content: string; 
    created_at: string; 
};

export interface PostSummary {
  id: number;
  title: string;
  author: string;
  created_at: string;
  comment_count: number;
}

export interface PostFormData {
  title: string;
  author: string; 
  content: string; 
}

export interface CommentFormData {
  author: string;
  content: string;
  post_id: number; 
}
export interface PostDetail {
  post: Post; 
  comments: Comment[]; 
}

export interface PostWithCommentRow {
  post_id: number;
  post_title: string;
  post_author: string;
  post_content: string;
  post_created_at: string;
  comment_id: number | null;
  comment_author: string | null;
  comment_content: string | null;
  comment_created_at: string | null;
}

export interface Comment {
    id: number; 
    author: string; 
    content: string; 
    created_at: string; 
    post_id: number; 
}