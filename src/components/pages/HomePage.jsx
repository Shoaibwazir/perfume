import React, { useState, useEffect, useRef } from 'react';
// import './HomePage.css';

/* ─────────────────────────────────────────────────────────────
   NOIR PARFUMERIE — HomePage.jsx
   Sections: Navbar · Hero · Ticker · Story · Products ·
             Categories · Perks · Testimonials · Newsletter · Footer
───────────────────────────────────────────────────────────── */

// ── Mock Data ────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    brand: 'Maison Noir',
    name: 'Velvet Oud',
    price: 185,
    badge: 'Bestseller',
    badgeMod: 'gold',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80',
    rating: 4.9,
    reviews: 312,
  },
  {
    id: 2,
    brand: 'Aura Lab',
    name: 'Solar Bloom',
    price: 148,
    badge: 'New',
    badgeMod: '',
    image: 'https://images.unsplash.com/photo-1547671722-12c37b1f7c27?w=600&q=80',
    rating: 4.8,
    reviews: 204,
  },
  {
    id: 3,
    brand: 'Nocturne',
    name: 'Cedarwood Mist',
    price: 210,
    badge: 'Limited',
    badgeMod: '',
    image: 'https://images.unsplash.com/photo-1563170351-be82bc888bb4?w=600&q=80',
    rating: 4.9,
    reviews: 179,
  },
  {
    id: 4,
    brand: 'Lux Flora',
    name: 'Rose Absolue',
    price: 165,
    badge: 'Award',
    badgeMod: '',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
    rating: 5.0,
    reviews: 97,
  },
];

const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1800&q=80',
    eyebrow: 'New Collection',
    title: 'Velvet &',
    accent: 'Dusk',
    sub: 'A deep odyssey through rare oud and midnight botanicals.',
    cta: 'Discover the Collection',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1547671722-12c37b1f7c27?w=1800&q=80',
    eyebrow: 'Spring Edit',
    title: 'Solar',
    accent: 'Bloom',
    sub: 'The essence of ten thousand sun-drenched petals, bottled.',
    cta: 'Shop the Edit',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=1800&q=80',
    eyebrow: 'Limited Run',
    title: 'Dark',
    accent: 'Resin',
    sub: 'Only 200 bottles. Crafted for those who dare the extraordinary.',
    cta: 'Reserve Yours',
  },
];

const CATEGORIES = [
  {
    label: 'Woody',
    note: 'Cedar · Oud · Vetiver',
    image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=800&q=80',
  },
  {
    label: 'Floral',
    note: 'Rose · Jasmine · Iris',
    image: 'https://images.unsplash.com/photo-1592914610354-fd359645f8b2?w=800&q=80',
  },
  {
    label: 'Citrus',
    note: 'Bergamot · Yuzu · Lime',
    image: 'https://images.unsplash.com/photo-1541108564883-bde6d3309018?w=800&q=80',
  },
];

const TICKER_ITEMS = [
  'Free Worldwide Shipping',
  'Handcrafted Artisan Formulas',
  'Cruelty-Free & Vegan',
  'Exclusive Limited Editions',
  'Luxury Gift Wrapping',
];

const FOOTER_COLS = [
  {
    heading: 'Shop',
    links: ['New Arrivals', 'Bestsellers', 'Limited Edition', 'Gift Sets', 'Discovery Kits'],
  },
  {
    heading: 'Company',
    links: ['Our Story', 'Sustainability', 'Press', 'Careers', 'Blog'],
  },
  {
    heading: 'Support',
    links: ['Track Order', 'Returns', 'FAQ', 'Contact Us', 'Store Locator'],
  },
];

const PERKS = [
  {
    title: 'Free Worldwide Shipping',
    desc: 'Complimentary on all orders above $100. Delivered in 3–5 business days.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: 'Authentic & Certified',
    desc: 'Every product is verified and sourced directly from the artisan houses.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: '30-Day Returns',
    desc: 'Unsatisfied? Return any unopened item within 30 days, no questions asked.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
  },
  {
    title: 'Expert Consultations',
    desc: 'Chat with our master perfumers to find your perfect signature scent.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
];

const TESTIMONIALS = [
  {
    quote:
      'NOIR changed everything I thought I knew about fragrance. Velvet Oud is the scent I never knew I was missing — it feels like it was made for me.',
    name: 'Amara K.',
    location: 'Dubai, UAE',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
  {
    quote:
      "The packaging alone is a work of art. Solar Bloom lasts all day and strangers stop me to ask what I'm wearing. Extraordinary.",
    name: 'Léa M.',
    location: 'Paris, France',
    avatar: 'https://i.pravatar.cc/80?img=32',
  },
  {
    quote:
      "I've tried hundreds of perfumes. Rose Absolue is in a category of its own — warm, complex, alive. NOIR is now my only destination.",
    name: 'Jin T.',
    location: 'Seoul, Korea',
    avatar: 'https://i.pravatar.cc/80?img=12',
  },
];

// ── Reusable SVG Icons ───────────────────────────────────────
function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function IconHeart({ filled = false }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? 'var(--gold)' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" />
    </svg>
  );
}

function IconBag({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function StarFilled() {
  return (
    <svg width="12" height="12" viewBox="0 0 10 10" fill="var(--gold)">
      <polygon points="5,1 6.2,3.8 9.5,4.1 7.2,6.1 7.9,9.4 5,7.8 2.1,9.4 2.8,6.1 0.5,4.1 3.8,3.8" />
    </svg>
  );
}

// ── StarRating ───────────────────────────────────────────────
function StarRating({ rating }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill={i <= Math.round(rating) ? 'var(--gold)' : 'none'}
          stroke="var(--gold)"
          strokeWidth="1.2"
        >
          <polygon points="5,1 6.2,3.8 9.5,4.1 7.2,6.1 7.9,9.4 5,7.8 2.1,9.4 2.8,6.1 0.5,4.1 3.8,3.8" />
        </svg>
      ))}
    </span>
  );
}

// ── ProductCard ──────────────────────────────────────────────
function ProductCard({ product, isWishlisted, onAddToCart, onToggleWishlist }) {
  return (
    <article className="product-card">
      <div className="product-card__img-wrap">
        <span
          className={`product-card__badge${product.badgeMod ? ` product-card__badge--${product.badgeMod}` : ''}`}
        >
          {product.badge}
        </span>

        <img
          src={product.image}
          alt={product.name}
          className="product-card__img"
          loading="lazy"
        />

        <div className="product-card__actions">
          <button
            className="action-btn action-btn--bag"
            onClick={() => onAddToCart(product.name)}
            aria-label={`Add ${product.name} to bag`}
          >
            <IconBag size={13} />
            Add to Bag
          </button>
          <button
            className={`action-btn action-btn--wish${isWishlisted ? ' action-btn--wish--active' : ''}`}
            onClick={() => onToggleWishlist(product.id)}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={isWishlisted}
          >
            <IconHeart filled={isWishlisted} />
          </button>
        </div>
      </div>

      <div className="product-card__info">
        <p className="product-card__brand">{product.brand}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__bottom">
          <span className="product-card__price">${product.price}</span>
          <div className="product-card__rating">
            <StarRating rating={product.rating} />
            <span className="rating-count">({product.reviews})</span>
          </div>
        </div>
      </div>
    </article>
  );
}

// ── TestimonialCard ──────────────────────────────────────────
function TestimonialCard({ testimonial }) {
  return (
    <blockquote className="test-card">
      <div className="test-card__stars" aria-label="5 stars">
        {[...Array(5)].map((_, i) => <StarFilled key={i} />)}
      </div>
      <p className="test-card__quote">"{testimonial.quote}"</p>
      <footer className="test-card__author">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="test-card__avatar"
          loading="lazy"
        />
        <div>
          <p className="test-card__name">{testimonial.name}</p>
          <p className="test-card__location">{testimonial.location}</p>
        </div>
      </footer>
    </blockquote>
  );
}

// ── HomePage (Main) ──────────────────────────────────────────
export default function HomePage() {
  const [slide, setSlide]         = useState(0);
  const [transitioning, setTrans] = useState(false);
  const [wishlist, setWishlist]   = useState([]);
  const [cartPop, setCartPop]     = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const heroRef                   = useRef(null);

  // Auto-advance hero slides every 7 s
  useEffect(() => {
    const timer = setInterval(
      () => goToSlide((slide + 1) % HERO_SLIDES.length),
      7000,
    );
    return () => clearInterval(timer);
  }, [slide]);

  function goToSlide(n) {
    if (transitioning || n === slide) return;
    setTrans(true);
    setTimeout(() => { setSlide(n); setTrans(false); }, 600);
  }

  function toggleWishlist(id) {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function addToCart(name) {
    setCartCount((c) => c + 1);
    setCartPop(name);
    setTimeout(() => setCartPop(null), 2800);
  }

  const current = HERO_SLIDES[slide];

  return (
    <div className="page-wrapper">

      {/* ── Cart Toast ──────────────────────────────────────── */}
      <div className={`cart-toast${cartPop ? ' show' : ''}`} role="status" aria-live="polite">
        <div className="cart-toast__icon">
          <IconBag size={14} />
        </div>
        <div className="cart-toast__text">
          <strong>{cartPop}</strong>
          Added to your bag
        </div>
      </div>

      {/* ── Navbar ──────────────────────────────────────────── */}
      <nav className="navbar" aria-label="Main navigation">
        <a href="/" className="navbar__logo">
          NOI<span>R</span>
        </a>

        <div className="navbar__links">
          {['Shop', 'Collections', 'Discover', 'Bespoke', 'Journal'].map((label) => (
            <a key={label} href="#">{label}</a>
          ))}
        </div>

        <div className="navbar__actions">
          <button className="icon-btn" aria-label="Search">
            <IconSearch />
          </button>
          <button className="icon-btn" aria-label="Wishlist">
            <IconHeart filled={false} />
          </button>
          <button className="icon-btn" aria-label={`Cart — ${cartCount} items`}>
            <IconBag />
            {cartCount > 0 && (
              <span className="cart-badge" aria-hidden="true">{cartCount}</span>
            )}
          </button>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="hero" ref={heroRef} aria-label="Featured collection">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.id}
            className={`hero__slide ${i === slide ? 'hero__slide--active' : 'hero__slide--inactive'}`}
            aria-hidden={i !== slide}
          >
            <img
              src={s.image}
              className="hero__img"
              alt=""
              loading={i === 0 ? 'eager' : 'lazy'}
            />
            <div className="hero__overlay" />
          </div>
        ))}

        <div className="hero__content">
          <div className={`hero__text${transitioning ? ' hero__text--transitioning' : ''}`}>
            <p className="eyebrow hero__eyebrow">{current.eyebrow}</p>
            <h1 className="hero__title">
              {current.title}
              <em>{current.accent}</em>
            </h1>
            <p className="hero__sub">{current.sub}</p>
            <div className="hero__cta">
              <button className="btn-primary" onClick={() => addToCart(current.accent)}>
                <span>{current.cta} →</span>
              </button>
              <button className="btn-ghost">View Lookbook</button>
            </div>
          </div>
        </div>

        <div className="hero__dots" role="tablist" aria-label="Slide navigation">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              className={`hero__dot${i === slide ? ' hero__dot--active' : ''}`}
              onClick={() => goToSlide(i)}
              role="tab"
              aria-selected={i === slide}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <p className="hero__counter" aria-hidden="true">
          {String(slide + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
        </p>

        <div className="hero__scroll" aria-hidden="true">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── Ticker ──────────────────────────────────────────── */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...Array(2)].flatMap((_, r) =>
            TICKER_ITEMS.map((text, i) => (
              <span key={`${r}-${i}`} className="ticker__item">
                {text}
                <span className="ticker__sep">◆</span>
              </span>
            )),
          )}
        </div>
      </div>

      {/* ── Brand Story ─────────────────────────────────────── */}
      <section className="story" aria-labelledby="story-heading">
        <div className="container">
          <div className="story__grid">
            <div>
              <p className="eyebrow">Our Philosophy</p>
              <h2 id="story-heading" className="story__title">
                Scent is the <strong>language of memory.</strong>
              </h2>
              <p className="story__body">
                We don't simply blend fragrances — we compose emotional landscapes.
                Every formula begins with a story, sourced from the rarest botanicals
                on earth, refined through decades of master perfumery. What you wear
                should feel like a second skin — invisible, yet unforgettable.
              </p>
              <a href="#" className="story__link">Discover Our Craft →</a>

              <div className="story__stats">
                {[
                  ['18+', 'Years of Craft'],
                  ['64',  'Rare Ingredients'],
                  ['40k', 'Happy Clients'],
                ].map(([num, label]) => (
                  <div key={label}>
                    <p className="stat__number">{num}</p>
                    <p className="stat__label">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="story__images">
              <div className="story__img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80"
                  alt="Craftsmanship"
                  loading="lazy"
                />
              </div>
              <div className="story__img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1563170351-be82bc888bb4?w=600&q=80"
                  alt="Perfume bottle"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Products ────────────────────────────────────────── */}
      <section className="products-section" aria-labelledby="products-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">Curated Selection</p>
              <h2 id="products-heading" className="section-title">The Curator's Edit</h2>
            </div>
            <div className="filter-pills" role="group" aria-label="Filter products">
              {['All', 'New Arrivals', 'Limited', 'Bestsellers'].map((label, i) => (
                <button key={label} className={`pill${i === 0 ? ' pill--active' : ''}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="products-grid">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onAddToCart={addToCart}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ──────────────────────────────────────── */}
      <section className="categories" aria-labelledby="cat-heading">
        <div className="container">
          <p className="eyebrow categories__eyebrow">Shop by Scent</p>
          <h2 id="cat-heading" className="categories__title">
            Explore every <em>dimension</em>
          </h2>
          <div className="cat-grid">
            {CATEGORIES.map((cat) => (
              <div key={cat.label} className="cat-card">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="cat-card__img"
                  loading="lazy"
                />
                <div className="cat-card__overlay">
                  <span className="cat-card__name">{cat.label}</span>
                  <span className="cat-card__note">{cat.note}</span>
                  <button className="cat-card__arrow" aria-label={`Shop ${cat.label}`}>
                    <IconArrow />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Perks ───────────────────────────────────────────── */}
      <section className="perks" aria-label="Why shop with us">
        <div className="container">
          <div className="perks-grid">
            {PERKS.map((perk) => (
              <div key={perk.title} className="perk">
                <div className="perk__icon" aria-hidden="true">{perk.icon}</div>
                <h3 className="perk__title">{perk.title}</h3>
                <p className="perk__desc">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────── */}
      <section className="testimonials" aria-labelledby="test-heading">
        <div className="container">
          <p className="eyebrow testimonials__eyebrow">What They Say</p>
          <h2 id="test-heading" className="testimonials__title">
            Worn by <em>dreamers</em>
          </h2>
          <div className="test-grid">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ──────────────────────────────────────── */}
      <section className="newsletter" aria-labelledby="nl-heading">
        <div className="container">
          <div className="newsletter__inner">
            <p className="eyebrow newsletter__eyebrow">Stay Connected</p>
            <h2 id="nl-heading" className="newsletter__title">
              Scent stories, <em>delivered.</em>
            </h2>
            <p className="newsletter__sub">
              Join 40,000+ fragrance lovers. Get early access to new collections,
              exclusive offers, and the art behind the bottle.
            </p>
            <div className="newsletter__form" role="form" aria-label="Newsletter signup">
              <input
                type="email"
                className="newsletter__input"
                placeholder="your@email.com"
                aria-label="Email address"
              />
              <button className="newsletter__btn" type="button">
                Subscribe
              </button>
            </div>
            <p className="newsletter__note">
              ✦ No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <p className="footer__logo">NOI<span>R</span></p>
              <p className="footer__desc">
                Luxury fragrances handcrafted from the world's rarest botanicals.
                Each bottle is a story waiting to be worn.
              </p>
              <div className="footer__socials">
                {['IG', 'TW', 'FB', 'PT'].map((s) => (
                  <a key={s} href="#" className="social-btn" aria-label={s}>{s}</a>
                ))}
              </div>
            </div>

            {FOOTER_COLS.map((col) => (
              <nav key={col.heading} aria-label={`${col.heading} links`}>
                <p className="footer__col-heading">{col.heading}</p>
                <ul className="footer__links">
                  {col.links.map((link) => (
                    <li key={link}><a href="#">{link}</a></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="footer__bottom">
            <p className="footer__copy">© 2024 NOIR Parfumerie. All rights reserved.</p>
            <div className="footer__payments" aria-label="Accepted payment methods">
              {['VISA', 'MC', 'AMEX', 'PayPal', 'Apple Pay'].map((p) => (
                <span key={p} className="pay-badge">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </footer> */}

    </div>
  );
}
