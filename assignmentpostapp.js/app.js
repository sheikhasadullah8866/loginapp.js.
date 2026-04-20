// --- Auth Logic ---
const toggleAuth = () => {
    document.getElementById('signup-box').classList.toggle('hidden');
    document.getElementById('login-box').classList.toggle('hidden');
}

const handleSignup = () => {
    const user = document.getElementById('signup-user').value;
    const pass = document.getElementById('signup-pass').value;
    if(user && pass) {
        localStorage.setItem(`user_${user}`, pass);
        alert("Account Created!");
        toggleAuth();
    }
}

const handleLogin = () => {
    const user = document.getElementById('login-user').value;
    const pass = document.getElementById('login-pass').value;
    if (localStorage.getItem(`user_${user}`) === pass) {
        localStorage.setItem('currentUser', user);
        showApp();
    } else { alert("Wrong credentials!"); }
}

const logout = () => { localStorage.removeItem('currentUser'); location.reload(); }

// --- App Logic ---
let posts = JSON.parse(localStorage.getItem('app_posts')) || [];
let editId = null;

const showApp = () => {
    document.getElementById('auth-container').classList.add('hidden');
    document.getElementById('app-container').classList.remove('hidden');
    document.getElementById('display-user').innerText = localStorage.getItem('currentUser');
    renderPosts();
}

// Function to extract YouTube Video ID
function getYouTubeID(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

const addPost = () => {
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;

    if (!title || !content) return;

    // Check if content has a YouTube link
    const ytId = getYouTubeID(content);
    const thumbnail = ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : null;

    if (editId) {
        posts = posts.map(p => p.id === editId ? { ...p, title, content, image: thumbnail } : p);
        editId = null;
        document.getElementById('post-btn').innerText = "Post Now";
    } else {
        posts.unshift({ id: Date.now(), title, content, image: thumbnail });
    }

    saveAndRender();
    document.getElementById('post-title').value = "";
    document.getElementById('post-content').value = "";
}

const deletePost = (id) => {
    posts = posts.filter(p => p.id !== id);
    saveAndRender();
}

const saveAndRender = () => {
    localStorage.setItem('app_posts', JSON.stringify(posts));
    renderPosts();
}

const renderPosts = () => {
    const list = document.getElementById('post-list');
    list.innerHTML = posts.length ? "" : "<p>No posts yet.</p>";
    
    posts.forEach(post => {
        // Agar post mein image hai to dikhao, varna khali rakho
        const imgTag = post.image ? `<img src="${post.image}" style="width:100%; border-radius:12px; margin:10px 0;">` : "";
        
        list.innerHTML += `
            <div class="post-card">
                <h3>${post.title}</h3>
                <p>${post.content}</p>
                ${imgTag}
                <div class="post-actions">
                    <button class="btn-delete" onclick="deletePost(${post.id})">Delete</button>
                </div>
            </div>
        `;
    });
}

if(localStorage.getItem('currentUser')) showApp();