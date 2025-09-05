import { useState } from "react"

import Message from "./Message"
import blogService from '../services/blogs'
import { useMessageDispatch } from "./MessageContext"
import { useMutation, useQueryClient } from "@tanstack/react-query"

const BlogForm = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const queryClient = useQueryClient()

  const createBlogMutuation = useMutation({
    mutationFn: blogService.createBlog,
    onSuccess: (blog) => {
      queryClient.invalidateQueries({
        queryKey: ['blogs']
      })

      const successMessage = `a new blog ${blog.title} by ${blog.author} added`
      messageDispatch({type: 'SUCCESS', payload: {msg: successMessage}})
      setTimeout(() => {
        messageDispatch({type: 'CLEAR'})
      }, 5000)
    },
    onError: (error) => {
      console.log(error);
      messageDispatch({type: 'ERROR', payload: {msg: error.response.data.message}})
      setTimeout(() => {
        messageDispatch({type: 'CLEAR'})
      }, 5000)
    }
  })

  const messageDispatch = useMessageDispatch()

  const handleBlogCreation = async (e) => {
    e.preventDefault();

    console.log(title, author, url);
    createBlogMutuation.mutate({ title, author, url });
    setAuthor('')
    setTitle('')
    setUrl('')

  }

  return (
    <div>
      <h2>create new blogs</h2>
      <form onSubmit={handleBlogCreation}>
        <div>
          <label id='title'>Title:</label>
          <input type="text" id='title' data-testid="title" name='title' value={title} onChange={(e) => setTitle(e.target.value)} placeholder="title"/>
        </div>
        <div>
          <label id='author'>Author:</label>
          <input type="text" id='author' name='author' data-testid="author" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="author"/>
        </div>
        <div>
          <label id='url'>URL:</label>
          <input type="text" id='url' name='url' data-testid="url"  value={url} onChange={(e) => setUrl(e.target.value)} placeholder="url"/>
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default BlogForm