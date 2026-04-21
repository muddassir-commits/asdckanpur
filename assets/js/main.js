// main.js - Core functionality with IntersectionObserver animations

document.addEventListener('DOMContentLoaded', () => {

    // --- Scrolling Animations (Fade In & Sticky Nav) ---
    const nav = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    const faders = document.querySelectorAll('.fade-in, .card');
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    // Initial observation for static elements (index.html, about.html)
    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- Render Courses ---
    const coursesGrid = document.getElementById('courses-grid');
    if (coursesGrid) {
        if (typeof siteData !== 'undefined' && siteData.courses) {
            console.log("Courses loaded dynamically", siteData.courses);
            renderCourses(siteData.courses, coursesGrid);
            // Re-observe dynamically added cards
            document.querySelectorAll('#courses-grid .card').forEach(c => appearOnScroll.observe(c));
        } else {
            console.error("Courses data missing!");
            coursesGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--color-accent);">Error loading courses. Please refresh.</p>`;
        }
    }

    // --- Render Placements ---
    const placementsGrid = document.getElementById('placements-grid');
    if (placementsGrid) {
        if (typeof siteData !== 'undefined' && siteData.placements) {
            console.log("Placements loaded dynamically", siteData.placements);
            // Initial render (All categories)
            renderPlacements(siteData.placements, placementsGrid);
            document.querySelectorAll('#placements-grid .card').forEach(c => appearOnScroll.observe(c));
            
            // Setup Category Filters
            const filterBtns = document.querySelectorAll('.filter-btn');
            filterBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    // remove active class
                    filterBtns.forEach(b => b.classList.remove('active'));
                    // add active to clicked
                    e.target.classList.add('active');
                    
                    const filterValue = e.target.getAttribute('data-filter');
                    placementsGrid.style.opacity = '0'; // smooth transition trick
                    
                    setTimeout(() => {
                        if (filterValue === 'all') {
                            renderPlacements(siteData.placements, placementsGrid);
                        } else {
                            const filtered = siteData.placements.filter(p => p.category === filterValue);
                            renderPlacements(filtered, placementsGrid);
                        }
                        placementsGrid.style.opacity = '1';
                        
                        // re-observe new cards for fade-in effect
                        const newCards = placementsGrid.querySelectorAll('.card');
                        newCards.forEach(c => appearOnScroll.observe(c));
                    }, 300);
                });
            });
        } else {
            console.error("Placements data missing!");
            placementsGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--color-accent);">Error loading placements. Please refresh.</p>`;
        }
    }

});

function renderCourses(courses, container) {
    if (!courses || courses.length === 0) {
        container.innerHTML = `<p style="text-align: center;">No courses available right now.</p>`;
        return;
    }
    container.innerHTML = courses.map((course, index) => `
        <div class="card" style="transition-delay: ${index * 50}ms">
            <div style="position: relative;">
                <img src="${course.image}" alt="${course.title}" class="card-img" loading="lazy">
                ${course.popular ? '<span class="badge badge-popular" style="position:absolute; top: 12px; right: 12px;">★ Popular</span>' : ''}
            </div>
            <div class="card-content">
                <span class="badge">${course.category}</span>
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div style="margin-top: 1.5rem; display: flex; gap: 12px;">
                    <a href="contact.html" class="btn btn-primary" style="flex: 1; padding: 10px;">Enroll Now</a>
                    <button class="btn btn-outline" style="padding: 10px;" onclick="alert('Course details modal coming soon!')">Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderPlacements(placements, container) {
    if (!placements || placements.length === 0) {
        container.innerHTML = `<p style="grid-column: 1 / -1; text-align: center;">No placements found for this category yet.</p>`;
        return;
    }
    
    container.innerHTML = placements.map((student, index) => `
        <div class="card student-card" style="transition-delay: ${index * 30}ms">
            <div class="student-img-wrapper">
                <img src="${student.image}" alt="${student.name}" class="card-img" loading="lazy" onerror="this.src='../assets/images/courses_bg.png'">
                <div class="student-overlay">
                    <h3 style="color: white; font-size: 1.3rem;">${student.name}</h3>
                    <p style="color: #cbd5e1; margin-bottom: 1rem;">${student.category}</p>
                    <button class="btn btn-primary btn-sm">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}
