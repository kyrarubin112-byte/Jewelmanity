const products = [
    {
        name: 'Massive 18K Gold Coat of Arms Ring',
        description: 'Vintage Massive 18K Yellow Gold & Coat of Arms Chalcedony Intaglio',
        image: 'assets/media__1772902775031.png',
        url: 'https://www.etsy.com/listing/1875955266/vintage-massive-18k-yellow-gold-coat-of'
    },
    {
        name: 'Antique Victorian 10K Gold Clover Pendant',
        description: 'Antique Victorian 10K Gold, Silver Diamond Clover Pendant',
        image: 'assets/media__1772904073618.jpg',
        url: 'https://www.etsy.com/listing/1686971619/antique-victorian-10k-gold-silver-200ct'
    },
    {
        name: 'Estate 14K Gold Horse Head Necklace',
        description: 'Estate 14K Yellow Gold and Diamond Horse Head Pendant Necklace',
        image: 'assets/media__1772904124127.jpg',
        url: 'https://www.etsy.com/listing/4462394844/estate-14k-yellow-gold-and-diamond-horse'
    }
];

// Initializing the gallery
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-animate', '');
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-overlay">
                <p>${product.description}</p>
                <a href="${product.url}" target="_blank" class="btn-view">View on Etsy</a>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
        </div>
    `;
    
    return card;
}

function initGallery() {
    const productGrid = document.getElementById('product-grid');
    
    products.forEach(product => {
        const card = createProductCard(product);
        productGrid.appendChild(card);
    });

    // Initialize simple scroll observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
    
    initInstagram();
}

const instagramPosts = [
    { type: 'image', text: 'Vintage 18K Yellow Gold & Chalcedony Signet Ring.', image: 'assets/coat_of_arms_ring_1772902580942.png' },
    { type: 'image', text: 'Intricate details of this 10K Diamond Clover Pendant.', image: 'assets/enamel_heart_pendant_1772902390767.png' },
    { type: 'image', text: 'Majestic Horse Head Pendant in 14K Gold.', image: 'assets/dragon_ring_gold_1772902353464.png' },
    { type: 'image', text: 'The "NE DESPERES" motto captured in timeless gold.', image: 'assets/diamond_band_gold_1772902455945.png' },
    { type: 'image', text: 'NYC Unique Jewels: Curated estate finds.', image: 'assets/hero_section_1772902971930.png' }
];

function initInstagram() {
    const feed = document.getElementById('instagramFeed');
    if (!feed) return;
    
    feed.innerHTML = '';
    
    instagramPosts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'ig-post';
        
        postElement.innerHTML = `
            <div class="ig-post-header">
                <div class="ig-avatar">
                   <div class="ig-avatar-inner" style="background: url('${post.image}') center/cover no-repeat;"></div>
                </div>
                <span class="ig-username">jewelmanity</span>
            </div>
            <div class="ig-post-image">
                <img src="${post.image}" alt="Instagram Post">
            </div>
            <div class="ig-post-actions">
                <span>♥</span> <span>💬</span> <span>✈</span>
            </div>
            <div class="ig-post-content">
                <p>${post.text}</p>
            </div>
        `;
        feed.appendChild(postElement);
    });

    // Auto-scroll simulation
    let scrollPos = 0;
    const scrollInterval = setInterval(() => {
        if (!feed) {
            clearInterval(scrollInterval);
            return;
        }
        scrollPos += 0.5; // Slower, smoother scroll
        if (scrollPos > feed.scrollHeight - feed.clientHeight) {
            scrollPos = 0;
        }
        feed.scrollTop = scrollPos;
    }, 30);
}

// Simple parallax and header effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '0.8rem 0';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
    } else {
        nav.style.padding = '2rem 0';
        nav.style.boxShadow = 'none';
    }
});

document.addEventListener('DOMContentLoaded', initGallery);
