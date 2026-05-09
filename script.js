// GitHub Username to fetch projects from
const GITHUB_USERNAME = 'google'; // You can change this to your actual username
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`;

const projectsGrid = document.getElementById('projectsGrid');
const loader = document.getElementById('loader');
const errorMsg = document.getElementById('errorMsg');
const projectSearch = document.getElementById('projectSearch');

let allProjects = [];

// Initialize Fetch
document.addEventListener('DOMContentLoaded', fetchProjects);

async function fetchProjects() {
    try {
        loader.classList.remove('hidden');
        projectsGrid.classList.add('hidden');
        
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch from GitHub');
        
        const data = await response.json();
        
        // Filter out forks if desired, or just use the data
        allProjects = data.filter(repo => !repo.fork);
        
        renderProjects(allProjects);
        
    } catch (error) {
        console.error('API Error:', error);
        loader.classList.add('hidden');
        errorMsg.classList.remove('hidden');
    }
}

function renderProjects(projects) {
    loader.classList.add('hidden');
    projectsGrid.innerHTML = '';
    
    if(projects.length === 0) {
        projectsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No projects found.</p>';
        projectsGrid.classList.remove('hidden');
        return;
    }
    
    projects.forEach(repo => {
        const card = document.createElement('div');
        card.classList.add('project-card');
        
        const desc = repo.description ? repo.description : 'No description provided for this repository.';
        const lang = repo.language ? repo.language : 'Unknown';
        
        card.innerHTML = `
            <div class="project-header">
                <i class="fa-regular fa-folder-open"></i>
                <div class="project-links">
                    <a href="${repo.html_url}" target="_blank" title="View Source"><i class="fa-brands fa-github"></i></a>
                    ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" title="Live Demo"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
                </div>
            </div>
            <h3 class="project-title">${repo.name}</h3>
            <p class="project-desc">${desc}</p>
            <div class="project-footer">
                <div class="project-lang">
                    <div class="lang-dot"></div>
                    <span>${lang}</span>
                </div>
                <div class="project-stars">
                    <i class="fa-regular fa-star"></i> ${repo.stargazers_count}
                </div>
            </div>
        `;
        projectsGrid.appendChild(card);
    });
    
    projectsGrid.classList.remove('hidden');
}

// Search functionality
projectSearch.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allProjects.filter(repo => repo.name.toLowerCase().includes(term));
    renderProjects(filtered);
});

// Mobile Menu Toggle (Basic)
const mobileMenuBtn = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(10, 10, 10, 0.95)';
        navLinks.style.padding = '2rem 0';
        navLinks.style.alignItems = 'center';
    }
});
