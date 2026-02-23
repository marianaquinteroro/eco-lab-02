const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

let posts = [];

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.post("/posts", (req, res) => {
  const { image, title, description } = req.body;

  const newPost = {
    id: crypto.randomUUID(),
    image,
    title,
    description,
  };

  posts.push(newPost);

  res.status(201).json(newPost);
});


app.delete("/posts/:id", (req, res) => {
  const id = req.params.id;

  posts = posts.filter((post) => post.id !== id);

  res.json({ message: "Post deleted" });
});

app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});