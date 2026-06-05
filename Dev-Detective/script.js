// Utility Functions
function formatDate(isoString) {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(isoString).toLocaleDateString('en-GB', options); 
}

// --------------------------------------------------------
// PHASE 1 & 2: SINGLE SEARCH LOGIC
// --------------------------------------------------------
async function fetchGitHubUser() {
    const username = document.getElementById('username-input').value.trim();
    if (!username) return;

    document.getElementById('loading').style.display = 'block';
    document.getElementById('error').style.display = 'none';
    document.getElementById('profile-card').style.display = 'none';
    const reposList = document.getElementById('repos-list');
    reposList.innerHTML = ''; 

    try {
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) throw new Error("404");
        
        const userData = await userRes.json();
        document.getElementById('avatar').src = userData.avatar_url;
        document.getElementById('name').textContent = userData.name || userData.login;
        document.getElementById('bio').textContent = userData.bio || "No bio";
        document.getElementById('portfolio').href = userData.html_url;
        document.getElementById('join-date').textContent = formatDate(userData.created_at);

        const reposRes = await fetch(userData.repos_url);
        const reposData = await reposRes.json();
        
        reposData.slice(0, 5).forEach(repo => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="${repo.html_url}" target="_blank">${repo.name}</a>`;
            reposList.appendChild(li);
        });

        document.getElementById('loading').style.display = 'none';
        document.getElementById('profile-card').style.display = 'block';
    } catch (error) {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('error').style.display = 'block';
    }
}
document.getElementById('search-btn').addEventListener('click', fetchGitHubUser);

// ---> NAYA LOGIC: Jab input box khali ho jaye, toh purana card aur error hata do <---
document.getElementById('username-input').addEventListener('input', function(e) {
    if (e.target.value.trim() === '') {
        document.getElementById('profile-card').style.display = 'none';
        document.getElementById('error').style.display = 'none';
    }
});


// --------------------------------------------------------
// PHASE 3: BATTLE MODE (Promise.all & Reduce)
// --------------------------------------------------------
async function executeBattle() {
    const user1 = document.getElementById('user1-input').value.trim();
    const user2 = document.getElementById('user2-input').value.trim();
    if (!user1 || !user2) return alert("Please enter both usernames!");

    document.getElementById('battle-loading').style.display = 'block';
    document.getElementById('battle-error').style.display = 'none';
    document.getElementById('battle-results').style.display = 'none';

    try {
        // Fetch base data for BOTH users simultaneously using Promise.all
        const [res1, res2] = await Promise.all([
            fetch(`https://api.github.com/users/${user1}`),
            fetch(`https://api.github.com/users/${user2}`)
        ]);

        if (!res1.ok || !res2.ok) throw new Error("User Not Found");

        const data1 = await res1.json();
        const data2 = await res2.json();

        // Populate base UI
        document.getElementById('avatar-1').src = data1.avatar_url;
        document.getElementById('name-1').textContent = data1.login;
        document.getElementById('avatar-2').src = data2.avatar_url;
        document.getElementById('name-2').textContent = data2.login;

        // Fetch repositories for BOTH users
        const [reposRes1, reposRes2] = await Promise.all([
            fetch(data1.repos_url),
            fetch(data2.repos_url)
        ]);

        const repos1 = await reposRes1.json();
        const repos2 = await reposRes2.json();

        // Calculate Total Stars using Array.reduce()
        const stars1 = repos1.reduce((acc, repo) => acc + repo.stargazers_count, 0);
        const stars2 = repos2.reduce((acc, repo) => acc + repo.stargazers_count, 0);

        document.getElementById('stars-1').textContent = stars1;
        document.getElementById('stars-2').textContent = stars2;

        // Conditional UI: Determine Winner
        const card1 = document.getElementById('battle-card-1');
        const card2 = document.getElementById('battle-card-2');
        const text1 = document.getElementById('result-text-1');
        const text2 = document.getElementById('result-text-2');

        // Reset classes
        card1.className = 'card'; card2.className = 'card';

        if (stars1 > stars2) {
            card1.classList.add('winner-card'); text1.textContent = "🏆 WINNER"; text1.className = "winner-text";
            card2.classList.add('loser-card'); text2.textContent = "LOSER"; text2.className = "loser-text";
        } else if (stars2 > stars1) {
            card2.classList.add('winner-card'); text2.textContent = "🏆 WINNER"; text2.className = "winner-text";
            card1.classList.add('loser-card'); text1.textContent = "LOSER"; text1.className = "loser-text";
        } else {
            text1.textContent = "TIE"; text2.textContent = "TIE";
        }

        document.getElementById('battle-loading').style.display = 'none';
        document.getElementById('battle-results').style.display = 'flex';

    } catch (error) {
        document.getElementById('battle-loading').style.display = 'none';
        document.getElementById('battle-error').style.display = 'block';
    }
}
document.getElementById('battle-btn').addEventListener('click', executeBattle);


// --------------------------------------------------------
// TOGGLE LOGIC: Dark Mode & Battle Mode
// --------------------------------------------------------
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const modeToggleBtn = document.getElementById('mode-toggle-btn');

// Theme Logic
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') themeToggleBtn.textContent = '☀️ Light Mode';
}

themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggleBtn.textContent = '🌙 Dark Mode';
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggleBtn.textContent = '☀️ Light Mode';
        localStorage.setItem('theme', 'dark');
    }
});

// Switch between Single Search and Battle Mode
let isBattleMode = false;
modeToggleBtn.addEventListener('click', () => {
    isBattleMode = !isBattleMode;
    if (isBattleMode) {
        document.getElementById('single-search-section').style.display = 'none';
        document.getElementById('battle-section').style.display = 'block';
        modeToggleBtn.textContent = '🔍 Single Search';
    } else {
        document.getElementById('single-search-section').style.display = 'block';
        document.getElementById('battle-section').style.display = 'none';
        modeToggleBtn.textContent = '⚔️ Battle Mode';
    }
});
