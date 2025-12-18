import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [currentPost, setCurrentPost] = useState({
    id: null,
    title: '',
    body: '',
    userId: 1
  });
  const [editing, setEditing] = useState(false);

  const API_URL = 'https://jsonplaceholder.typicode.com/posts';

  // CREATE: Add new post
  const addPost = async () => {
    const newPost = {
      title: currentPost.title,
      body: currentPost.body,
      userId: currentPost.userId
    };

    try {
      const response = await axios.post(API_URL, newPost);
      setPosts([response.data, ...posts]);
      resetForm();
      alert('Post added successfully (simulated)');
    } catch (error) {
      console.error('Error adding post:', error);
    }
  };

  // READ: Fetch all posts
  const fetchPosts = async () => {
    try {
      const response = await axios.get(API_URL + '?_limit=5');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  // UPDATE: Edit existing post
  const updatePost = async () => {
    try {
      const response = await axios.put(`${API_URL}/${currentPost.id}`, {
        id: currentPost.id,
        title: currentPost.title,
        body: currentPost.body,
        userId: currentPost.userId
      });
      
      setPosts(posts.map(post => 
        post.id === currentPost.id ? response.data : post
      ));
      resetForm();
      alert('Post updated successfully (simulated)');
    } catch (error) {
      console.error('Error updating post:', error);
    }
  };

  // DELETE: Remove post
  const deletePost = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setPosts(posts.filter(post => post.id !== id));
      alert('Post deleted successfully (simulated)');
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  // Set post for editing
  const editPost = (post) => {
    setCurrentPost({
      id: post.id,
      title: post.title,
      body: post.body,
      userId: post.userId
    });
    setEditing(true);
  };

  const resetForm = () => {
    setCurrentPost({
      id: null,
      title: '',
      body: '',
      userId: 1
    });
    setEditing(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      updatePost();
    } else {
      addPost();
    }
  };

  // Load posts on component mount
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="App">
      <h1>JSONPlaceholder CRUD Demo</h1>
      
      {/* Form Section */}
      <div className="form-section">
        <h2>{editing ? 'Edit Post' : 'Add New Post'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={currentPost.title}
            onChange={e => setCurrentPost({...currentPost, title: e.target.value})}
            required
          />
          <textarea
            placeholder="Body"
            value={currentPost.body}
            onChange={e => setCurrentPost({...currentPost, body: e.target.value})}
            required
          />
          <div className="button-group">
            <button type="submit">
              {editing ? 'Update Post' : 'Add Post'}
            </button>
            {editing && (
              <button type="button" onClick={resetForm} className="cancel-btn">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Posts List Section */}
      <div className="posts-section">
        <h2>Posts List</h2>
        <button onClick={fetchPosts} className="refresh-btn">
          Refresh Posts
        </button>
        
        <div className="posts-container">
          {posts.length > 0 ? (
            posts.map(post => (
              <div key={post.id} className="post-card">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                <div className="post-meta">
                  <span>Post ID: {post.id}</span>
                  <span>User ID: {post.userId}</span>
                </div>
                <div className="post-actions">
                  <button onClick={() => editPost(post)} className="edit-btn">
                    Edit
                  </button>
                  <button 
                    onClick={() => deletePost(post.id)} 
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <></>
          )}
        </div>
      </div>

     
    </div>
  );
}

export default App;