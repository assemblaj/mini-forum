import Database from 'better-sqlite3';
import {PostWithCommentRow, , Post, PostDetail, Comment, PostFormData, CommentFormData, } from '../../shared/forum_types.js';
const DB_DIR = process.env.DB_DR || './db/mini_forum.db';

const db = new Database(DB_DIR);
db.pragma('foreign_keys = ON');
db.pragma('journal_mod = VAL'); 

const getPostExistsPrepared = db.prepare(
`
    SELECT 1 
    FROM posts 
    WHERE id = ?
`    
);

const getPostsPrepared = db.prepare(
`
    SELECT 
        p.id, 
        p.title, 
        p.author, 
        p.created_at, 
        COUNT(c.id) AS comment_count
    FROM 
        posts as p
    LEFT JOIN
        comments as c ON p.id = c.post_id
    GROUP BY 
        p.id, p.title, p.author, p.created_at
    ORDER BY
        p.created_at DESC;
`);

const addPostPrepared = db.prepare(
`
    INSERT INTO posts (title, author, content)
    VALUES (?, ?, ?)
`    
);

const getCommentsPrepared = db.prepare(
`
    SELECT
        p.id as post_id,
        p.title as post_title, 
        p.author as post_author, 
        p.content as post_content,
        p.created_at as post_created_at,
        c.id as comment_id, 
        c.author as comment_author, 
        c.content as comment_content,
        c.created_at as comment_created_at
    FROM 
        posts as p
    LEFT JOIN
        comments as c ON p.id = c.post_id
    WHERE 
        p.id = ?    
    ORDER BY
        c.created_at ASC;

`);

const addCommentPrepared = db.prepare(
`
    INSERT INTO comments (author, content, post_id)
    VALUES (?, ?, ?)
`    
);


const getCommentPrepared = db.prepare(
  `SELECT * FROM comments WHERE id = ?`
);
export function GetPosts(): PostSummary[] {
    const result = getPostsPrepared.all() as PostSummary[];
    return result; 
}

export function GetPost(post_id:number): PostDetail | {error: string} {
    const rows = getCommentsPrepared.all(post_id) as PostWithCommentRow[];
    if (rows.length === 0 ) {
        return {error: "Post not Found"}
    }

    const post = {
        id: rows[0].post_id,
        title: rows[0].post_title,
        author: rows[0].post_author, 
        content: rows[0].post_content, 
        created_at: rows[0].post_created_at
    } as Post;

    const comments = rows
        .filter(r => r.comment_id !== null)
        .map(r => ({
            id: r.comment_id, 
            author: r.comment_author, 
            content: r.comment_content, 
            created_at: r.comment_created_at
        })) as Comment[];

    const post_details:PostDetail = {
        post: post, 
        comments: comments, 
    }

    return post_details
}

export function InsertComment(form_data:CommentFormData) {
    const rows = getPostExistsPrepared.all(form_data.post_id) 
    if (rows.length === 0 ) {
        return {error: "Post not Found"}
    }
    const result = addCommentPrepared.run(form_data.author, form_data.content, form_data.post_id)
    const comment = getCommentPrepared.all(result.lastInsertRowid) as Comment[]
    return {success: "Comment added", new_comment: comment[0]}
}

export function InsertPost(form_data:PostFormData) {
   const result =  addPostPrepared.run(form_data.title, form_data.author, form_data.content) 
   return {success: "Post added", new_id: result.lastInsertRowid}
}