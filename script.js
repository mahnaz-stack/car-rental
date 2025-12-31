// فیلتر و سورت ماشین‌ها
const filterSelect = document.getElementById('car-filter');
const carCards = document.querySelectorAll('.car-card');
const carsGrid = document.querySelector('.cars-grid');

filterSelect.addEventListener('change', function() {
    const filterValue = this.value;
    const cardsArray = Array.from(carCards);
    
    console.log('فیلتر انتخاب شده:', filterValue);
    
    switch(filterValue) {
        case 'all':
            // نمایش همه ماشین‌ها
            carCards.forEach(card => {
                card.style.display = 'block';
                card.style.opacity = '1';
            });
            // بازگشت به ترتیب اصلی
            cardsArray.sort((a, b) => {
                return Array.from(carsGrid.children).indexOf(a) - Array.from(carsGrid.children).indexOf(b);
            });
            break;
            
        case 'price-low':
            // نمایش همه و مرتب‌سازی از ارزان به گران
            carCards.forEach(card => {
                card.style.display = 'block';
                card.style.opacity = '1';
            });
            cardsArray.sort((a, b) => {
                return parseInt(a.dataset.price) - parseInt(b.dataset.price);
            });
            break;
            
        case 'price-high':
            // نمایش همه و مرتب‌سازی از گران به ارزان
            carCards.forEach(card => {
                card.style.display = 'block';
                card.style.opacity = '1';
            });
            cardsArray.sort((a, b) => {
                return parseInt(b.dataset.price) - parseInt(a.dataset.price);
            });
            break;
    }
    
    // مرتب‌سازی مجدد در گرید
    cardsArray.forEach(card => {
        carsGrid.appendChild(card);
    });
});

// منوی موبایل
const headerBtn = document.querySelector(".mobile-menu");
const headerNav = document.querySelector(".nav");
const showIcon = document.querySelector(".bx-menu-wide");
const hideIcon = document.querySelector(".bx-x");

headerBtn.addEventListener("click", () => { 
    const isOpen = headerNav.classList.toggle("show");
    showIcon.style.display = isOpen ? "none" : "block";
    hideIcon.style.display = isOpen ? "block" : "none";
});

// باز کردن مودال ثبت نظر
document.getElementById('open-comment-modal').addEventListener('click', function() {
    alert('فرم ثبت نظر به زودی اضافه خواهد شد!');
});

// اضافه کردن event listener برای دکمه‌های اجاره (مورد 7)
document.querySelectorAll('.car-card .btn-primary').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const carName = this.closest('.car-card').querySelector('h1').textContent;
        const carPrice = this.closest('.car-card').querySelector('.price').textContent;
        alert(درخواست اجاره ${carName} به مبلغ ${carPrice} ثبت شد!\nهمکاران ما به زودی با شما تماس خواهند گرفت.);
    });
});

// اسکرول نرم برای لینک‌های منو
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});