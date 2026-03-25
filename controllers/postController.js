const Post = require('../models/Post');

// @desc    Get all posts for logged-in user
// @route   GET /api/posts
// @access  Private
const getPosts = async (req, res) => {
  try {
    // Only return posts belonging to the authenticated user
    const posts = await Post.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ data: posts });
  } catch (error) {
    console.error('GetPosts Error:', error.message);
    res.status(500).json({ error: 'Server error fetching posts' });
  }
};

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
  try {
    const { title, description, content } = req.body;

    const post = await Post.create({
      title,
      description,
      content,
      user: req.user._id,
    });

    res.status(201).json({ data: post });
  } catch (error) {
    console.error('CreatePost Error:', error.message);

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ error: messages.join(', ') });
    }

    res.status(500).json({ error: 'Server error creating post' });
  }
};

module.exports = { getPosts, createPost };
