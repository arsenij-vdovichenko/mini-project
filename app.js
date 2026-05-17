const postsDiv = document.getElementById("posts");
const form = document.getElementById("postForm");
const search = document.getElementById("search");

let template;

async function loadTemplate() {
  const response = await fetch("./templates/post.hbs");
  const text = await response.text();
  template = Handlebars.compile(text);
}

function getPosts() {
  return JSON.parse(localStorage.getItem("posts")) || [];
}

function savePosts(posts) {
  localStorage.setItem("posts", JSON.stringify(posts));
}

function renderPosts(posts) {
  postsDiv.innerHTML = template({ posts });
}

function updateUI() {
  const posts = getPosts();
  renderPosts(posts);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const posts = getPosts();
  const newPost = {
    id: Date.now(),
    title: title,
    content: content,
    comments: [],
  };
  posts.push(newPost);
  savePosts(posts);
  form.reset();
  updateUI();
});

function deletePost(id) {
  let posts = getPosts();
  posts = posts.filter((post) => post.id !== id);
  savePosts(posts);
  updateUI();
}

function editPost(id) {
  const posts = getPosts();
  const post = posts.find((post) => post.id === id);
  const newTitle = prompt("Новий заголовок", post.title);
  const newContent = prompt("Новий текст", post.content);
  post.title = newTitle;
  post.content = newContent;
  savePosts(posts);
  updateUI();
}

function addComment(id) {
  const posts = getPosts();
  const post = posts.find((post) => post.id === id);
  const input = document.getElementById(`comment-${id}`);
  if (input.value === "") return;
  post.comments.push(input.value);
  savePosts(posts);
  input.value = "";
  updateUI();
}

search.addEventListener("input", () => {
  const posts = getPosts();
  const filtered = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(search.value.toLowerCase()) ||
      post.content.toLowerCase().includes(search.value.toLowerCase()),
  );

  renderPosts(filtered);
});

async function start() {
  await loadTemplate();
  updateUI();
}

start();

window.deletePost = deletePost;
window.editPost = editPost;
window.addComment = addComment;
