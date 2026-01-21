const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const profileDiv = document.getElementById('profile');
const errorDiv = document.getElementById('errorMessage');
const loadingDiv = document.getElementById('loading');

const API_URL = 'https://api.github.com/users/';

searchBtn.addEventListener('click', () => {
    const username = searchInput.value.trim();
    if (username) {
        fetchUser(username);
    }
});

// Allow Enter key
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const username = searchInput.value.trim();
        if (username) {
            fetchUser(username);
        }
    }
});

// Debounce implementation for input (optional enhancement)
let timeout = null;
searchInput.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        const username = searchInput.value.trim();
        if (username && username.length > 2) {
            // Optional: auto-search on typing
            // fetchUser(username);
        }
    }, 500);
});

async function fetchUser(username) {
    // Reset UI
    errorDiv.textContent = '';
    profileDiv.classList.add('hidden');
    loadingDiv.classList.remove('hidden');

    try {
        const response = await fetch(`${API_URL}${username}`);
        if (!response.ok) {
            throw new Error('User not found');
        }
        const data = await response.json();
        displayProfile(data);
    } catch (error) {
        errorDiv.textContent = error.message;
    } finally {
        loadingDiv.classList.add('hidden');
    }
}

function displayProfile(user) {
    profileDiv.innerHTML = `
        <img src="${user.avatar_url}" alt="${user.login}" class="avatar">
        <h2>${user.name || user.login}</h2>
        <p>${user.bio || 'No bio available'}</p>
        <div class="stats">
            <div class="stat-item">
                <span class="stat-value">${user.followers}</span>
                <span class="stat-label">Followers</span>
            </div>
            <div class="stat-item">
                <span class="stat-value">${user.following}</span>
                <span class="stat-label">Following</span>
            </div>
            <div class="stat-item">
                <span class="stat-value">${user.public_repos}</span>
                <span class="stat-label">Repos</span>
            </div>
        </div>
        <br>
        <a href="${user.html_url}" target="_blank" style="text-decoration: none; color: #0366d6;">View Profile &rarr;</a>
    `;
    profileDiv.classList.remove('hidden');
}
