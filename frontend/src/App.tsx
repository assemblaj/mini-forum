import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PostList } from './components/PostList';
import { PostDetail } from './components/PostDetail';
import { PostForm } from './components/PostForm';
import  Layout  from './components/Layout';
import PageNotFound from './components/404Page';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
          <Route element={<Layout />}>
            <Route path="/" index element={<PostList/>} />
            <Route path="/post/:id" element={<PostDetail/>} />
            <Route path="/new" element={<PostForm/>} />
            <Route path="*" element={<PageNotFound/>} />
          </Route>
      </Routes>
    </>
  )
}

export default App
