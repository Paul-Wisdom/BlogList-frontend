import { useState } from "react"
import PropTypes from "prop-types";
import blogService from '../services/blogs'
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Form, Link, useNavigate } from "react-router-dom";
import { useUser } from "./UserContext";
import { useMessageDispatch } from './MessageContext'

const CommentForm = ({blog}) => {

  const queryClient = useQueryClient()
  const messageDispatch = useMessageDispatch()

  const addCommentMutuation = useMutation({
    mutationFn: blogService.createComment,
    onSuccess: (comment) => {
      queryClient.invalidateQueries({
        queryKey: ['blogs']
      })
    }
  })

  const handleClick = (e) => {
    e.preventDefault()
    const comment = e.target.comment.value
    console.log(comment)
    addCommentMutuation.mutate({blogId: blog.id, comment: comment})
    e.target.comment.value = ''


  }
  return (
    <form onSubmit={handleClick}>
      <input type="text" name="comment" />
      <button type="submit">add comment</button>
    </form>
  )
}

const Blog = ({ blog }) => {
  const [detailsVisible, setDetailsVisble] = useState(false);
  const [buttonLabel, setButtonLabel] = useState('view');
  const visibleStyle = { display: detailsVisible ? '' : 'none' }

  const user = useUser()

  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const deleteBlogMutuation = useMutation({
    mutationFn: blogService.deleteBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['blogs']
      })
    }
  })

  const likeBlogMutuation = useMutation({
    mutationFn: blogService.likeBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['blogs']
      })
    }
  })

  // const handleClick = () => {
  //   if (detailsVisible === true) {
  //     setDetailsVisble(false)
  //     setButtonLabel('view')
  //   }
  //   else {
  //     setDetailsVisble(true)
  //     setButtonLabel('hide')
  //   }

  // }


  const handleDelete = async () => {
    try {
      const confirmation = window.confirm(`Remove blog ${blog.title} by ${blog.author}`);
      console.log(confirmation)
      if (confirmation) {
        deleteBlogMutuation.mutate(blog.id);
        navigate('/')
      }
    }
    catch (e) {
      console.log(e);
    }
  }

  const handleLike = async () => {
    try {
      likeBlogMutuation.mutate({ blogId: blog.id, likes: blog.likes + 1 })
    }
    catch (error) {
      console.log(error);
    }

  }
  // console.log(blog)

  return (
    <div className="blog">
      {/* <div> */}
      <h2>{blog.title} {blog.author}</h2>
      {/* <button onClick={handleClick}>{buttonLabel}</button></div> */}
      {/* <div style={visibleStyle} data-testid="togglableContent">  */}
      <div><a href={blog.url}>{blog.url}</a></div>
      <div>{blog.likes} <button onClick={handleLike}>like</button></div>
      <div>added by {blog.userId.name}</div>
      <div style={{ display: blog.userId.username !== user.username ? 'none' : '' }}><button onClick={handleDelete}>remove</button></div>
      <h3>comments</h3>
      <CommentForm blog={blog}/>
      <ul>
        {blog.comments.map(comment => 
          <li >{comment}</li>
        )}
      </ul>
      {/* </div> */}
    </div>
  )
}

// Blog.propTypes = {
//   blog: PropTypes.object.isRequired,
// }

const Blogs = ({ blogs }) => {
  const generalStyle = {
    border: "2px solid black",
    padding: "3px",
    margin: "3px"
  }
  return (
    <>
      {blogs.map(blog =>
        <div key={blog.id} style={generalStyle}><Link to={`/blogs/${blog.id}`}>{blog.title}</Link></div>
      )}

    </>
  )
}
export { Blog, Blogs }