import { emergencyCategories } from './data.js';

const emergencyGrid = document.getElementById('emergencyGrid');
const searchInput = document.getElementById('searchInput');
const homeView = document.getElementById('homeView');
const detailView = document.getElementById('detailView');
const detailContent = document.getElementById('detailContent');
const backBtn = document.getElementById('backBtn');

function init() {
    renderCards(emergencyCategories);
    setupEventListeners();
}

function renderCards(categories) {
    emergencyGrid.innerHTML = categories.map(cat => `
        <div class="card" data-id="${cat.id}">
            <div class="card-icon-container" style="background-color: ${cat.color}22">
                <i data-lucide="${cat.icon.toLowerCase()}" style="color: ${cat.color}"></i>
            </div>
            <div>
                <h3>${cat.title}</h3>
                <p>${cat.steps.length} Steps to follow</p>
            </div>
        </div>
    `).join('');

    // Process icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Add click listeners to cards
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-id');
            showDetail(id);
        });
    });
}

function showDetail(id) {
    const category = emergencyCategories.find(c => c.id === id);
    if (!category) return;

    detailContent.innerHTML = `
        <div class="detail-header">
            <div class="detail-icon" style="background-color: ${category.color}22">
                <i data-lucide="${category.icon.toLowerCase()}" style="color: ${category.color}"></i>
            </div>
            <h2>${category.title}</h2>
        </div>
        <div class="step-list">
            ${category.steps.map((step, index) => `
                <div class="step" style="animation-delay: ${index * 0.1}s">
                    <div class="step-num" style="background-color: ${category.color}">${index + 1}</div>
                    <div class="step-content">
                        <h4>${step.text}</h4>
                        <p>${step.detail}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    homeView.classList.add('hidden');
    detailView.classList.remove('hidden');
    window.scrollTo(0, 0);

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function setupEventListeners() {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = emergencyCategories.filter(cat =>
            cat.title.toLowerCase().includes(query) ||
            cat.id.toLowerCase().includes(query)
        );
        renderCards(filtered);
    });

    backBtn.addEventListener('click', () => {
        detailView.classList.add('hidden');
        homeView.classList.remove('hidden');
    });
}

init();
