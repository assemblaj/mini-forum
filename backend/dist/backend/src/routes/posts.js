// import { Post, Comment  } from '../shared/forum_types.js';
import { Router } from 'express';
import { GetPost, GetPosts, InsertComment, InsertPost } from '../db.js';
const posts = Router();
const ROOT = '/api';
posts.post(`/new`, (req, res) => {
    const postFormDaa = req.body;
    const new_id = InsertPost(postFormDaa).new_id;
    res.json({ message: 'Data received successfully!', data: { ...postFormDaa, id: new_id } });
});
posts.post(`/posts/:id/comments`, (req, res) => {
    const comment_details = req.body;
    const commentForData = {
        author: comment_details.author,
        content: comment_details.content,
        post_id: Number(comment_details.post_id)
    };
    const result = InsertComment(commentForData);
    if (result.success !== undefined) {
        res.json({ message: 'Data received successfully!', data: result.new_comment });
    }
    else {
        res.status(404).json(result);
    }
});
posts.get(`/posts`, (req, res) => {
    const postSummaries = GetPosts();
    console.log(postSummaries);
    res.json(postSummaries);
});
posts.get(`/posts/:id`, (req, res) => {
    const post_id = Number(req.params.id);
    const result = GetPost(post_id);
    if (result.post !== undefined) {
        const postDetails = result;
        console.log(postDetails);
        res.json(postDetails);
    }
    else {
        console.log(result);
        res.status(404).json(result);
    }
});
export default posts;
