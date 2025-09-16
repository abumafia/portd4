const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// MongoDB ulanish
mongoose.connect('mongodb+srv://refbot:refbot00@gamepaymentbot.ffcsj5v.mongodb.net/portd4?retryWrites=true&w=majority', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Modellar
const ImageSchema = new mongoose.Schema({
  title: String,
  url: String,
  style: String,
  createdAt: { type: Date, default: Date.now }
});

const PostSchema = new mongoose.Schema({
  title: String,
  content: String,
  mediaType: String,
  mediaUrl: String,
  style: String,
  createdAt: { type: Date, default: Date.now }
});

const ServiceSchema = new mongoose.Schema({
  title: String,
  description: String,
  icon: String
});

const Image = mongoose.model('Image', ImageSchema);
const Post = mongoose.model('Post', PostSchema);
const Service = mongoose.model('Service', ServiceSchema);

// API yo'llari

// Rasmlar uchun
app.get('/api/images', async (req, res) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/images', async (req, res) => {
  try {
    const newImage = new Image(req.body);
    await newImage.save();
    res.json(newImage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Postlar uchun
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts', async (req, res) => {
  try {
    const newPost = new Post(req.body);
    await newPost.save();
    res.json(newPost);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Xizmatlar uchun
app.get('/api/services', async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/services', async (req, res) => {
  try {
    const newService = new Service(req.body);
    await newService.save();
    res.json(newService);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Sahifalarni serverda ishlatish
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

app.listen(PORT, () => {
  console.log(`Server ${PORT} portida ishga tushdi`);
});