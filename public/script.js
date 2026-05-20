const API = "http://localhost:5000";

async function createUser() {
    const name = document.getElementById("username").value;

    await fetch(`${API}/users`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ name })
    });

    loadUsers();
}

async function createPost() {
    const content = document.getElementById("postcontent").value;

    await fetch(`${API}/posts`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ content })
    });

    loadPosts();
}

async function createComment() {
    const text = document.getElementById("commenttext").value;

    await fetch(`${API}/comments`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ text })
    });

    loadComments();
}

async function loadUsers() {
    const res = await fetch(`${API}/users`);
    const users = await res.json();

    document.getElementById("users").innerHTML =
    users.map(user => `
        <div class="card">
            ${user.name}
            <br>
            Followers: ${user.followers}
            <br>
            <button onclick="followUser('${user._id}')">Follow</button>
        </div>
    `).join("");
}

async function loadPosts() {
    const res = await fetch(`${API}/posts`);
    const posts = await res.json();

    document.getElementById("posts").innerHTML =
    posts.map(post => `
        <div class="card">
            ${post.content}
            <br>
            Likes: ${post.likes}
            <br>
            <button onclick="likePost('${post._id}')">Like</button>
        </div>
    `).join("");
}

async function loadComments() {
    const res = await fetch(`${API}/comments`);
    const comments = await res.json();

    document.getElementById("comments").innerHTML =
    comments.map(comment => `
        <div class="card">
            ${comment.text}
        </div>
    `).join("");
}

async function followUser(id) {
    await fetch(`${API}/users/${id}/follow`, {
        method: "PUT"
    });

    loadUsers();
}

async function likePost(id) {
    await fetch(`${API}/posts/${id}/like`, {
        method: "PUT"
    });

    loadPosts();
}

loadUsers();
loadPosts();
loadComments();