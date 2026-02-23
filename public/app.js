const API_URL = "http://localhost:3000/posts";

async function loadPosts() {
  const container = document.getElementById("posts-container");

  if (!container) return;

  const response = await fetch(API_URL);
  const posts = await response.json();

  container.innerHTML = "";

  posts.forEach((post) => {
    const postContainer = document.createElement("postContainer");
    const button = document.createElement("button");
    button.textContent = "Delete";
    button.addEventListener("click", () => deletePost(post.id));
    postContainer.innerHTML = `
      <img src="${post.image}" width="200"/>
      <h3>${post.title}</h3>
      <p>${post.description}</p>
    `;

    postContainer.appendChild(button);
    container.appendChild(postContainer);
  });
}

const form = document.getElementById("post-form");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const image = document.getElementById("image").value;
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ image, title, description }),
    });

    window.location.href = "index.html";
  });
}

async function deletePost(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  loadPosts();
}

loadPosts();
