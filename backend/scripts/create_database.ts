import Database from 'better-sqlite3';

const db = new Database("./db/mini_forum.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY, 
        title TEXT NOT NULL, 
        author TEXT NOT NULL, 
        content TEXT NOT NULL, 
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS comments (
        id INTEGER PRIMARY KEY, 
        author TEXT NOT NULL, 
        content TEXT NOT NULL, 
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        post_id INTEGER REFERENCES posts(id)
    );    
`)