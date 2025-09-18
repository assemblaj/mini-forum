import type { Post, Comment, PostSummary, PostFormData, PostDetail, CommentFormData} from '../../shared/forum_types'

export interface PostListState {
    posts: PostSummary[];
    loading: boolean; 
    error: ApiError | null
}

export type PostListAction =
    | { type: "GET_POSTS_REQUEST" } 
    | { type: "GET_POSTS_SUCCESS"; payload: PostSummary[]}
    | { type: "GET_POSTS_FAILURE"; payload: ApiError}

export interface PostFormState {
    form_data: PostFormData | null;
    created_data: Post | null; 
    loading: boolean; 
    error: ApiError | null
}

export type PostFormAction =
    | { type: "SET_FIELD"; payload: { field: 'title' | 'content' | 'username'; value: string}}
    | { type: 'SUBMIT_POST_REQUEST'; payload: PostFormData }
    | { type: 'SUBMIT_POST_SUCCESS'; payload: Post }
    | { type: 'SUBMIT_POST_FAILURE'; payload: ApiError}


export interface PostDetailState {
    post: PostDetail | null 
    loading: boolean; 
    error: ApiError | null; 
}

export type PostDetailAction =
    | { type: 'GET_POST_REQUEST'; payload: { post_id: number}}
    | { type: 'GET_POST_SUCCESS'; payload: PostDetail}
    | { type: 'GET_POST_FAILURE'; payload: ApiError}
    | { type: 'ADD_COMMENT_REQUEST'; payload:  CommentFormData }
    | { type: 'ADD_COMMENT_SUCCESS'; payload: Comment }
    | { type: 'ADD_COMMENT_FAILURE'; payload: ApiError}

export interface CommentFormState {
    form_data: CommentFormData | null; 
    created_data: Comment | null; 
    loading: boolean; 
    error: ApiError | null; 
}

interface ApiError {
    status: number, 
    message: string, 
}

export interface ErrorDetail {
    desc: string; 
    message: string; 
}