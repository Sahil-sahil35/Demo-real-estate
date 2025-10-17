// LuxEstate - Main JavaScript File
// Comprehensive functionality for luxury real estate website

// Property data for dynamic content generation
const propertiesData = [
    {
        id: 1,
        title: "Modern Hillside Villa",
        location: "Beverly Hills, CA",
        price: 2800000,
        bedrooms: 5,
        bathrooms: 4,
        sqft: 4200,
        type: "house",
        image: "resources/property-exterior-1.jpg",
        featured: true,
        description: "Stunning contemporary villa with panoramic city views, infinity pool, and smart home technology throughout."
    },
    {
        id: 2,
        title: "Waterfront Estate",
        location: "Malibu, CA",
        price: 4200000,
        bedrooms: 6,
        bathrooms: 5,
        sqft: 5800,
        type: "house",
        image: "resources/property-exterior-2.jpg",
        featured: true,
        description: "Spectacular oceanfront property with private beach access, wine cellar, and expansive outdoor entertaining areas."
    },
    {
        id: 3,
        title: "Mountain Retreat",
        location: "Aspen, CO",
        price: 1900000,
        bedrooms: 4,
        bathrooms: 3,
        sqft: 3600,
        type: "house",
        image: "resources/property-exterior-3.jpg",
        featured: true,
        description: "Elegant mountain home with ski-in/ski-out access, stone fireplace, and breathtaking alpine views."
    },
    {
        id: 4,
        title: "Luxury Penthouse",
        location: "Manhattan, NY",
        price: 6500000,
        bedrooms: 4,
        bathrooms: 4,
        sqft: 4500,
        type: "apartment",
        image: "resources/penthouse-view-1.jpg",
        featured: false,
        description: "Exclusive penthouse with Central Park views, private terrace, and world-class amenities."
    },
    {
        id: 5,
        title: "Modern Luxury Condo",
        location: "Miami, FL",
        price: 3200000,
        bedrooms: 3,
        bathrooms: 3,
        sqft: 2800,
        type: "condo",
        image: "resources/interior-living-1.jpg",
        featured: false,
        description: "Sophisticated waterfront condo with panoramic ocean views and resort-style amenities."
    },
    {
        id: 6,
        title: "Beverly Hills Mansion",
        location: "Beverly Hills, CA",
        price: 8500000,
        bedrooms: 7,
        bathrooms: 6,
        sqft: 8200,
        type: "house",
        image: "resources/interior-kitchen-1.jpg",
        featured: false,
        description: "Magnificent estate with guest house, tennis court, and professional chef's kitchen."
    },
    {
        id: 7,
        title: "Manhattan Townhouse",
        location: "Manhattan, NY",
        price: 7800000,
        bedrooms: 5,
        bathrooms: 4,
        sqft: 5200,
        type: "townhouse",
        image: "resources/interior-bedroom-1.jpg",
        featured: false,
        description: "Historic townhouse with modern renovations, private garden, and rooftop terrace."
    },
    {
        id: 8,
        title: "Malibu Beach House",
        location: "Malibu, CA",
        price: 5200000,
        bedrooms: 4,
        bathrooms: 4,
        sqft: 3800,
        type: "house",
        image: "resources/luxury-bathroom-1.jpg",
        featured: false,
        description: "Contemporary beachfront home with direct ocean access and stunning sunset views."
    },
    {
        id: 9,
        title: "Aspen Ski Chalet",
        location: "Aspen, CO",
        price: 4100000,
        bedrooms: 6,
        bathrooms: 5,
        sqft: 5600,
        type: "house",
        image: "resources/home-office-1.jpg",
        featured: false,
        description: "Luxury ski chalet with hot tub, home theater, and ski storage room."
    },
    {
        id: 10,
        title: "Beverly Hills Condo",
        location: "Beverly Hills, CA",
        price: 2100000,
        bedrooms: 3,
        bathrooms: 2,
        sqft: 2200,
        type: "condo",
        image: "resources/property-exterior-1.jpg",
        featured: false,
        description: "Elegant condo in prestigious building with concierge and valet services."
    },
    {
        id: 11,
        title: "Manhattan Loft",
        location: "Manhattan, NY",
        price: 3900000,
        bedrooms: 2,
        bathrooms: 2,
        sqft: 2400,
        type: "apartment",
        image: "resources/property-exterior-2.jpg",
        featured: false,
        description: "Industrial chic loft with high ceilings, exposed brick, and modern finishes."
    },
    {
        id: 12,
        title: "Miami Penthouse",
        location: "Miami, FL",
        price: 4800000,
        bedrooms: 4,
        bathrooms: 4,
        sqft: 4200,
        type: "apartment",
        image: "resources/property-exterior-3.jpg",
        featured: false,
        description: "Ultra-modern penthouse with private elevator and panoramic city and ocean views."
    },
    {
        id: 13,
        title: "Beverly Hills Estate",
        location: "Beverly Hills, CA",
        price: 12000000,
        bedrooms: 8,
        bathrooms: 7,
        sqft: 10500,
        type: "house",
        image: "resources/interior-kitchen-1.jpg",
        featured: false,
        description: "Ultra-luxury estate with wine cellar, home theater, and resort-style pool."
    },
    {
        id: 14,
        title: "Malibu Villa",
        location: "Malibu, CA",
        price: 6800000,
        bedrooms: 5,
        bathrooms: 5,
        sqft: 6200,
        type: "house",
        image: "resources/interior-living-1.jpg",
        featured: false,
        description: "Cliffside villa with infinity pool, home gym, and breathtaking ocean views."
    },
    {
        id: 15,
        title: "Aspen Lodge",
        location: "Aspen, CO",
        price: 3200000,
        bedrooms: 5,
        bathrooms: 4,
        sqft: 4800,
        type: "house",
        image: "resources/interior-bedroom-1.jpg",
        featured: false,
        description: "Rustic luxury lodge with stone fireplace, vaulted ceilings, and mountain views."
    },
    {
        id: 16,
        title: "Manhattan Duplex",
        location: "Manhattan, NY",
        price: 5500000,
        bedrooms: 3,
        bathrooms: 3,
        sqft: 3500,
        type: "apartment",
        image: "resources/penthouse-view-1.jpg",
        featured: false,
        description: "Sophisticated duplex with private terrace, chef's kitchen, and doorman building."
    },
    {
        id: 17,
        title: "Beverly Hills Modern",
        location: "Beverly Hills, CA",
        price: 4600000,
        bedrooms: 4,
        bathrooms: 4,
        sqft: 4100,
        type: "house",
        image: "resources/luxury-bathroom-1.jpg",
        featured: false,
        description: "Architectural masterpiece with clean lines, floor-to-ceiling windows, and smart home technology."
    },
    {
        id: 18,
        title: "Miami Beach Condo",
        location: "Miami, FL",
        price: 2800000,
        bedrooms: 3,
        bathrooms: 3,
        sqft: 2600,
        type: "condo",
        image: "resources/home-office-1.jpg",
        featured: false,
        description: "Beachfront condo with wraparound balcony, marble finishes, and resort amenities."
    },
    {
        id: 19,
        title: "Aspen Contemporary",
        location: "Aspen, CO",
        price: 5900000,
        bedrooms: 6,
        bathrooms: 5,
        sqft: 6800,
        type: "house",
        image: "resources/property-exterior-1.jpg",
        featured: false,
        description: "Modern mountain home with glass walls, indoor pool, and spa-like bathrooms."
    },
    {
        id: 20,
        title: "Manhattan Studio",
        location: "Manhattan, NY",
        price: 1200000,
        bedrooms: 1,
        bathrooms: 1,
        sqft: 800,
        type: "apartment",
        image: "resources/property-exterior-2.jpg",
        featured: false,
        description: "Luxury studio in prime location with concierge, gym, and rooftop terrace."
    }
];

// Initialize website functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeCarousel();
    initializePropertyFilters();
    initializeMortgageCalculator();
    initializeContactForms();
    initializeChat();
    initializeFAQ();
    initializeCalendar();
    initializeAnimations();
    generatePropertyGrid();
    initializeCharts();
});

// Property carousel functionality
function initializeCarousel() {
    if (document.getElementById('property-carousel')) {
        new Splide('#property-carousel', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            breakpoints: {
                1024: { perPage: 2 },
                768: { perPage: 1 }
            }
        }).mount();
    }
}

// Property filtering and search
function initializePropertyFilters() {
    const priceMinSlider = document.getElementById('price-min');
    const priceMaxSlider = document.getElementById('price-max');
    const priceMinDisplay = document.getElementById('price-min-display');
    const priceMaxDisplay = document.getElementById('price-max-display');
    const bedroomFilters = document.querySelectorAll('.bedroom-filter');
    const resetButton = document.getElementById('reset-filters');
    const sortSelect = document.getElementById('sort-options');

    if (priceMinSlider && priceMaxSlider) {
        priceMinSlider.addEventListener('input', function() {
            priceMinDisplay.textContent = formatPrice(this.value);
            filterProperties();
        });

        priceMaxSlider.addEventListener('input', function() {
            priceMaxDisplay.textContent = formatPrice(this.value);
            filterProperties();
        });
    }

    // Bedroom filter buttons
    bedroomFilters.forEach(button => {
        button.addEventListener('click', function() {
            bedroomFilters.forEach(btn => {
                btn.classList.remove('bg-amber-600', 'text-white');
                btn.classList.add('bg-gray-200', 'hover:bg-amber-600', 'hover:text-white');
            });
            this.classList.add('bg-amber-600', 'text-white');
            this.classList.remove('bg-gray-200', 'hover:bg-amber-600', 'hover:text-white');
            filterProperties();
        });
    });

    // Property type filters
    const propertyTypeFilters = document.querySelectorAll('.property-type-filter');
    propertyTypeFilters.forEach(filter => {
        filter.addEventListener('change', filterProperties);
    });

    // Location filter
    const locationFilter = document.getElementById('location-filter');
    if (locationFilter) {
        locationFilter.addEventListener('change', filterProperties);
    }

    // Sort options
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProperties(this.value);
        });
    }

    // Reset filters
    if (resetButton) {
        resetButton.addEventListener('click', resetFilters);
    }
}

// Generate property grid
function generatePropertyGrid() {
    const grid = document.getElementById('properties-grid');
    if (!grid) return;

    const propertiesToShow = propertiesData.slice(0, 12); // Show first 12 properties
    grid.innerHTML = propertiesToShow.map(property => createPropertyCard(property)).join('');
    
    updatePropertyCount(propertiesToShow.length);
}

// Create property card HTML
function createPropertyCard(property) {
    return `
        <div class="property-card rounded-2xl overflow-hidden shadow-lg" data-property-id="${property.id}">
            <img src="${property.image}" alt="${property.title}" class="w-full h-64 object-cover">
            <div class="p-6">
                <div class="flex justify-between items-start mb-4">
                    <h3 class="text-2xl font-bold text-gray-800">${property.title}</h3>
                    <span class="text-3xl font-bold text-amber-600">${formatPrice(property.price)}</span>
                </div>
                <p class="text-gray-600 mb-4">${property.location}</p>
                <div class="flex justify-between text-sm text-gray-500 mb-4">
                    <span>${property.bedrooms} Beds</span>
                    <span>${property.bathrooms} Baths</span>
                    <span>${property.sqft.toLocaleString()} sq ft</span>
                </div>
                <p class="text-gray-700 mb-6">${property.description}</p>
                <div class="flex space-x-3">
                    <button class="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold transition-colors" onclick="viewPropertyDetails(${property.id})">
                        View Details
                    </button>
                    <button class="flex-1 border border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white py-3 rounded-lg font-semibold transition-colors" onclick="contactAgent(${property.id})">
                        Contact Agent
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Filter properties based on criteria
function filterProperties() {
    const priceMin = document.getElementById('price-min')?.value || 0;
    const priceMax = document.getElementById('price-max')?.value || 10000000;
    const selectedBedrooms = document.querySelector('.bedroom-filter.bg-amber-600')?.dataset.value || 1;
    const selectedTypes = Array.from(document.querySelectorAll('.property-type-filter:checked')).map(cb => cb.value);
    const selectedLocation = document.getElementById('location-filter')?.value || '';

    let filtered = propertiesData.filter(property => {
        const priceMatch = property.price >= priceMin && property.price <= priceMax;
        const bedroomMatch = property.bedrooms >= parseInt(selectedBedrooms);
        const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(property.type);
        const locationMatch = !selectedLocation || property.location.toLowerCase().includes(selectedLocation.replace('-', ' '));
        
        return priceMatch && bedroomMatch && typeMatch && locationMatch;
    });

    const grid = document.getElementById('properties-grid');
    if (grid) {
        grid.innerHTML = filtered.map(property => createPropertyCard(property)).join('');
        updatePropertyCount(filtered.length);
    }
}

// Sort properties
function sortProperties(sortType) {
    let sorted = [...propertiesData];
    
    switch(sortType) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            sorted.sort((a, b) => b.id - a.id);
            break;
        case 'size':
            sorted.sort((a, b) => b.sqft - a.sqft);
            break;
    }
    
    const grid = document.getElementById('properties-grid');
    if (grid) {
        grid.innerHTML = sorted.slice(0, 12).map(property => createPropertyCard(property)).join('');
    }
}

// Reset all filters
function resetFilters() {
    if (document.getElementById('price-min')) {
        document.getElementById('price-min').value = 500000;
        document.getElementById('price-min-display').textContent = '$500K';
    }
    if (document.getElementById('price-max')) {
        document.getElementById('price-max').value = 5000000;
        document.getElementById('price-max-display').textContent = '$5M';
    }
    
    // Reset bedroom filters
    document.querySelectorAll('.bedroom-filter').forEach(btn => {
        btn.classList.remove('bg-amber-600', 'text-white');
        btn.classList.add('bg-gray-200', 'hover:bg-amber-600', 'hover:text-white');
    });
    document.querySelector('.bedroom-filter[data-value="3"]')?.classList.add('bg-amber-600', 'text-white');
    
    // Reset property type filters
    document.querySelectorAll('.property-type-filter').forEach(cb => {
        cb.checked = true;
    });
    
    // Reset location filter
    if (document.getElementById('location-filter')) {
        document.getElementById('location-filter').value = '';
    }
    
    generatePropertyGrid();
}

// Update property count display
function updatePropertyCount(count) {
    const countElement = document.getElementById('property-count');
    if (countElement) {
        countElement.textContent = count;
    }
}

// Format price for display
function formatPrice(price) {
    if (price >= 1000000) {
        return '$' + (price / 1000000).toFixed(1) + 'M';
    } else if (price >= 1000) {
        return '$' + (price / 1000).toFixed(0) + 'K';
    } else {
        return '$' + price.toLocaleString();
    }
}

// Mortgage calculator functionality
function initializeMortgageCalculator() {
    const propertyPrice = document.getElementById('property-price');
    const downPaymentSlider = document.getElementById('down-payment');
    const downPaymentDisplay = document.getElementById('down-payment-display');
    const interestRate = document.getElementById('interest-rate');
    const loanTerm = document.getElementById('loan-term');

    if (propertyPrice && downPaymentSlider && interestRate && loanTerm) {
        [propertyPrice, downPaymentSlider, interestRate, loanTerm].forEach(element => {
            element.addEventListener('input', calculateMortgage);
        });
        
        downPaymentSlider.addEventListener('input', function() {
            downPaymentDisplay.textContent = this.value + '%';
        });
        
        calculateMortgage(); // Initial calculation
    }
}

// Calculate mortgage payments
function calculateMortgage() {
    const price = parseFloat(document.getElementById('property-price').value) || 2500000;
    const downPaymentPercent = parseFloat(document.getElementById('down-payment').value) || 20;
    const annualRate = parseFloat(document.getElementById('interest-rate').value) / 100 || 0.065;
    const years = parseInt(document.getElementById('loan-term').value) || 30;

    const downPayment = price * (downPaymentPercent / 100);
    const loanAmount = price - downPayment;
    const monthlyRate = annualRate / 12;
    const numPayments = years * 12;

    const monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                          (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    const totalInterest = (monthlyPayment * numPayments) - loanAmount;

    // Update display
    document.getElementById('monthly-payment').textContent = formatPrice(monthlyPayment);
    document.getElementById('principal-interest').textContent = formatPrice(monthlyPayment);
    document.getElementById('down-payment-amount').textContent = formatPrice(downPayment);
    document.getElementById('total-interest').textContent = formatPrice(totalInterest);

    // Update payment chart
    updatePaymentChart(loanAmount, totalInterest);
}

// Update payment breakdown chart
function updatePaymentChart(principal, interest) {
    const chartElement = document.getElementById('payment-chart');
    if (!chartElement || typeof echarts === 'undefined') return;

    const chart = echarts.init(chartElement);
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: ${c} ({d}%)'
        },
        series: [{
            name: 'Payment Breakdown',
            type: 'pie',
            radius: '70%',
            data: [
                { value: principal, name: 'Principal', itemStyle: { color: '#B8860B' } },
                { value: interest, name: 'Interest', itemStyle: { color: '#9CAF88' } }
            ],
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            }
        }]
    };
    chart.setOption(option);
}

// Contact form handling
function initializeContactForms() {
    const contactForms = document.querySelectorAll('#contact-form, #agent-contact-form');
    
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                submitButton.textContent = 'Message Sent!';
                submitButton.style.backgroundColor = '#10B981';
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    submitButton.style.backgroundColor = '';
                    form.reset();
                }, 2000);
            }, 1500);
        });
    });
}

// Live chat functionality
function initializeChat() {
    const chatInput = document.getElementById('chat-input');
    const sendButton = document.getElementById('send-message');
    const chatMessages = document.getElementById('chat-messages');

    if (chatInput && sendButton && chatMessages) {
        function sendMessage() {
            const message = chatInput.value.trim();
            if (!message) return;

            // Add user message
            addChatMessage(message, 'user');
            chatInput.value = '';

            // Simulate agent response
            setTimeout(() => {
                const responses = [
                    "Thank you for your question! I'd be happy to help you find the perfect luxury property.",
                    "That's a great question! Let me check our current listings for you.",
                    "I can definitely help with that. Would you like to schedule a consultation?",
                    "We have several properties that match your criteria. Let me send you some options.",
                    "Our team specializes in that area. I'll connect you with the right agent."
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addChatMessage(randomResponse, 'agent');
            }, 1000 + Math.random() * 2000);
        }

        sendButton.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

// Add chat message to chat window
function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-bubble p-3 rounded-lg mb-4 max-w-xs ${sender}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <p class="text-sm">${message}</p>
        <div class="text-xs text-gray-500 mt-1">${time}</div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// FAQ functionality
function initializeFAQ() {
    const faqTriggers = document.querySelectorAll('.faq-trigger');
    
    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const icon = this.querySelector('svg');
            
            // Close all other FAQs
            faqTriggers.forEach(otherTrigger => {
                if (otherTrigger !== this) {
                    const otherContent = otherTrigger.nextElementSibling;
                    const otherIcon = otherTrigger.querySelector('svg');
                    otherContent.classList.remove('active');
                    otherIcon.style.transform = 'rotate(0deg)';
                }
            });
            
            // Toggle current FAQ
            content.classList.toggle('active');
            const isActive = content.classList.contains('active');
            icon.style.transform = isActive ? 'rotate(180deg)' : 'rotate(0deg)';
        });
    });
}

// Calendar functionality
function initializeCalendar() {
    const calendarDays = document.getElementById('calendar-days');
    const timeSlots = document.querySelectorAll('.time-slot');
    const bookButton = document.getElementById('book-appointment');

    if (calendarDays) {
        generateCalendar();
    }

    if (timeSlots) {
        timeSlots.forEach(slot => {
            slot.addEventListener('click', function() {
                timeSlots.forEach(s => {
                    s.classList.remove('bg-amber-600', 'text-white');
                    s.classList.add('bg-gray-100', 'hover:bg-amber-600', 'hover:text-white');
                });
                this.classList.add('bg-amber-600', 'text-white');
                this.classList.remove('bg-gray-100', 'hover:bg-amber-600', 'hover:text-white');
            });
        });
    }

    if (bookButton) {
        bookButton.addEventListener('click', function() {
            const selectedSlot = document.querySelector('.time-slot.bg-amber-600');
            if (selectedSlot) {
                alert(`Appointment booked for ${selectedSlot.dataset.time}! You will receive a confirmation email shortly.`);
            } else {
                alert('Please select a time slot first.');
            }
        });
    }
}

// Generate calendar days
function generateCalendar() {
    const calendarDays = document.getElementById('calendar-days');
    if (!calendarDays) return;

    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    let calendarHTML = '';
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += '<div class="p-2"></div>';
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = day === today.getDate();
        const isPast = day < today.getDate();
        const isWeekend = (firstDay + day - 1) % 7 === 0 || (firstDay + day - 1) % 7 === 6;
        
        let classes = 'p-2 text-center cursor-pointer rounded-lg transition-colors ';
        if (isToday) {
            classes += 'bg-amber-600 text-white ';
        } else if (isPast || isWeekend) {
            classes += 'text-gray-400 cursor-not-allowed ';
        } else {
            classes += 'hover:bg-amber-100 text-gray-700 ';
        }
        
        calendarHTML += `<div class="${classes}" ${!isPast && !isWeekend ? 'onclick="selectDate(this, ' + day + ')"' : ''}>${day}</div>`;
    }
    
    calendarDays.innerHTML = calendarHTML;
}

// Select date in calendar
function selectDate(element, day) {
    // Remove previous selection
    document.querySelectorAll('#calendar-days > div').forEach(el => {
        el.classList.remove('bg-amber-600', 'text-white');
        if (!el.classList.contains('text-gray-400')) {
            el.classList.add('hover:bg-amber-100', 'text-gray-700');
        }
    });
    
    // Add selection to clicked date
    element.classList.add('bg-amber-600', 'text-white');
    element.classList.remove('hover:bg-amber-100', 'text-gray-700');
}

// Initialize animations
function initializeAnimations() {
    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.property-card, .agent-card, .stats-card, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Initialize Anime.js animations if available
    if (typeof anime !== 'undefined') {
        // Animate statistics numbers
        anime({
            targets: '.stats-card .text-4xl',
            innerHTML: [0, function(el) { return el.innerHTML; }],
            round: 1,
            duration: 2000,
            delay: anime.stagger(200),
            easing: 'easeOutExpo'
        });
    }
}

// Initialize charts
function initializeCharts() {
    // Market price chart
    const priceChart = document.getElementById('price-chart');
    if (priceChart && typeof echarts !== 'undefined') {
        const chart = echarts.init(priceChart);
        const option = {
            tooltip: {
                trigger: 'axis'
            },
            xAxis: {
                type: 'category',
                data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
            },
            yAxis: {
                type: 'value',
                axisLabel: {
                    formatter: '${value}M'
                }
            },
            series: [{
                data: [2.1, 2.3, 2.2, 2.5, 2.4, 2.6, 2.8, 2.7, 2.9, 3.1, 3.0, 3.2],
                type: 'line',
                smooth: true,
                lineStyle: {
                    color: '#B8860B',
                    width: 3
                },
                itemStyle: {
                    color: '#B8860B'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(184, 134, 11, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(184, 134, 11, 0.1)'
                        }]
                    }
                }
            }]
        };
        chart.setOption(option);
    }
}

// Property detail functions
function viewPropertyDetails(propertyId) {
    const property = propertiesData.find(p => p.id === propertyId);
    if (property) {
        alert(`Viewing details for ${property.title}\n\nPrice: ${formatPrice(property.price)}\nLocation: ${property.location}\n\n${property.description}\n\nContact us to schedule a viewing!`);
    }
}

function contactAgent(propertyId) {
    const property = propertiesData.find(p => p.id === propertyId);
    if (property) {
        alert(`Contacting agent about ${property.title}\n\nAn agent will reach out to you within 24 hours to discuss this property and schedule a viewing.`);
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Load more properties functionality
const loadMoreButton = document.getElementById('load-more');
if (loadMoreButton) {
    loadMoreButton.addEventListener('click', function() {
        // Simulate loading more properties
        this.textContent = 'Loading...';
        this.disabled = true;
        
        setTimeout(() => {
            this.textContent = 'Load More Properties';
            this.disabled = false;
            alert('More properties loaded! (This is a demo - in a real app, this would load additional properties from the server)');
        }, 1500);
    });
}

// Initialize page-specific functionality
function initializePageSpecific() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch(currentPage) {
        case 'index.html':
        case '':
            // Homepage specific initialization
            if (typeof anime !== 'undefined') {
                anime({
                    targets: '.animate-float',
                    translateY: [-10, 10],
                    duration: 3000,
                    loop: true,
                    direction: 'alternate',
                    easing: 'easeInOutSine'
                });
            }
            break;
            
        case 'properties.html':
            // Properties page specific initialization
            break;
            
        case 'agents.html':
            // Agents page specific initialization
            break;
            
        case 'contact.html':
            // Contact page specific initialization
            break;
    }
}

// Call page-specific initialization
document.addEventListener('DOMContentLoaded', initializePageSpecific);