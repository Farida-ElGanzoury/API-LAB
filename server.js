const express = require("express");
const app = express();

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// In-memory storage for posts
let posts = [];
let nextId = 1; // Counter to assign unique IDs

// 1. CREATE a new post (POST /posts)
app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }

  const newPost = {
    id: nextId++,
    title: title,
    content: content,
    comments: [] // Included in case your mini-twitter supports comments
  };

  posts.push(newPost);
  console.log(`Added new post: ${JSON.stringify(newPost)}`);
  
  res.status(201).json(newPost);
});

// 2. READ all posts (GET /posts)
app.get("/posts", (req, res) => {
  res.status(200).json(posts);
});

// 3. READ a single post by ID (GET /posts/:id)
app.get("/posts/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.status(200).json(post);
});

// 4. UPDATE a post by ID (PUT /posts/:id)
app.put("/posts/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  // Update fields if provided in the request body
  if (req.body.title !== undefined) post.title = req.body.title;
  if (req.body.content !== undefined) post.content = req.body.content;

  console.log(`Updated post ${postId}: ${JSON.stringify(post)}`);
  res.status(200).json(post);
});

// 5. DELETE a post by ID (DELETE /posts/:id)
app.delete("/posts/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const postIndex = posts.findIndex((p) => p.id === postId);

  if (postIndex === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const deletedPost = posts.splice(postIndex, 1);
  console.log(`Deleted post: ${JSON.stringify(deletedPost[0])}`);
  
  res.status(200).json({ message: "Post deleted successfully", post: deletedPost[0] });
});

// Start the server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

let nextCommentId = 1;

// 6. ADD a comment to a post (POST /posts/:id/comments)
app.post("/posts/:id/comments", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Comment text is required" });
  }

  const newComment = {
    id: nextCommentId++,
    text: text
  };

  post.comments.push(newComment);
  res.status(201).json(newComment);
});

// 7. GET all comments for a post (GET /posts/:id/comments)
app.get("/posts/:id/comments", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.status(200).json(post.comments);
});