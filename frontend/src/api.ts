import axios from 'axios';
import {type Dispatch} from 'react';
import type { PostListAction, PostFormAction, PostDetailAction,  } from './types';
import type { PostSummary, PostFormData, PostDetail, CommentFormData} from '../../shared/forum_types'


export async function postNewPost(formData: PostFormData, dispatch: Dispatch<PostFormAction>,
): Promise<void>  {
    dispatch( {type: "SUBMIT_POST_REQUEST", payload: formData});
    try {
        const response = await axios.post('/api/new', formData, {
            headers: {
            'Content-Type': 'application/json'
            }
        });
        console.log(response.data);
        dispatch( { type: 'SUBMIT_POST_SUCCESS', payload: response.data.data})
    } catch (error: any) {
        console.log(`API call failed`, error);
        let errorMessage = error.message; 
        let status = error.resposne.status
        dispatch( { type: 'SUBMIT_POST_FAILURE', payload: {status: status, message: errorMessage}}); 
    }
}   

export async function postComment(formData:CommentFormData, dispatch: Dispatch<PostDetailAction>,
): Promise<void>  {
    try {
        const response = await axios.post(`/api/posts/${formData.post_id}/comments`, formData, {
            headers: {
            'Content-Type': 'application/json'
            }
        });
        console.log(response.data);
        dispatch( { type: 'ADD_COMMENT_SUCCESS', payload: response.data.data})
    } catch (error: any) {
        console.log(`API call failed`, error);
        let errorMessage = error.message; 
        let status = error.resposne.status
        dispatch( { type: 'ADD_COMMENT_FAILURE', payload: {status: status, message: errorMessage}}); 
    }
}   

export async function getPostList(dispatch: Dispatch<PostListAction>): Promise<void>  {
    dispatch( {type: "GET_POSTS_REQUEST"});
    try {
        console.log("before")
        const response = await axios.get('/api/posts', {
            headers: {
            'Content-Type': 'application/json'
            }
        });
        console.log(response.data);
        dispatch( { type: 'GET_POSTS_SUCCESS', payload: response.data})
    } catch (error: any) {
        console.log(`API call failed`, error);
        let errorMessage = error.message; 
        let status = error.response.status
        dispatch( { type: 'GET_POSTS_FAILURE', payload: {status:status, message: errorMessage}}); 
    }
}   

export async function getPostDetail(postId: number, dispatch: Dispatch<PostDetailAction>): Promise<void>  {
    dispatch( {type: "GET_POST_REQUEST", payload: {post_id: postId}});
    try {
        const response = await axios.get(`/api/posts/${postId}`, {
            headers: {
            'Content-Type': 'application/json'
            }
        });
        console.log(response.data);
        dispatch( { type: 'GET_POST_SUCCESS', payload: { ...response.data}})
    } catch (error: any) {
        console.log(`API call failed`, error);
        let errorMessage = error.message; 
        let status = error.resposne.status

        dispatch( { type: 'GET_POST_FAILURE', payload: {status: status, message: errorMessage}}); 
    }
}   