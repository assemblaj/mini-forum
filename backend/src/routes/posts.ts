// import { Post, Comment  } from '../shared/forum_types.js';
import { Router, Request, Response } from 'express';
import {CommentFormData, PostDetail, PostFormData, PostSummary, Post } from '../../../shared/forum_types.js';
import { GetPost, GetPosts, InsertComment, InsertPost } from '../db.js';

const posts = Router(); 

const ROOT = '/api'

posts.post(`/new`, (req: Request, res: Response) => {
    const postFormDaa = req.body as PostFormData; 
    const new_id = InsertPost(postFormDaa).new_id
    res.json({ message: 'Data received successfully!', data: {...postFormDaa, id: new_id} });
}); 

posts.post(`/posts/:id/comments`, (req: Request, res: Response) => {
    const comment_details = req.body; 
    const commentForData:CommentFormData = {
        author: comment_details.author, 
        content: comment_details.content, 
        post_id: Number(comment_details.post_id)
    }
    const result = InsertComment(commentForData)
    if (result.success !== undefined) {
        res.json({ message: 'Data received successfully!', data: result.new_comment });
    } else {
        res.status(404).json(result) 
    }
}); 

posts.get(`/posts`, (req: Request, res: Response) => {
    const postSummaries: PostSummary[] = GetPosts(); 
    console.log(postSummaries);
    res.json(postSummaries);
}); 

posts.get( `/posts/:id`, (req: Request, res: Response) => {
    const post_id = Number(req.params.id); 
    const result = GetPost(post_id)
    if ((result as PostDetail).post !== undefined) {
        const postDetails:PostDetail = result as PostDetail
        console.log(postDetails);
        res.json(postDetails)
    } else {
        console.log(result)
        res.status(404).json(result) 
    }
}); 

export default posts; 