import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Bot,
  Check,
  CircleHelp,
  Compass,
  ExternalLink,
  Facebook,
  FileUp,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Plus,
  Search,
  Send,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { business, categories, categoryOptions, products, type Category, type Product } from '@/data';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Xerox', href: '#xerox' },
  { label: 'About us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const reviews = [
  { quote: 'Great variety of stationery items at reasonable prices!', name: 'Local customer', initials: 'G' },
  { quote: 'Experience is nice with good service.', name: 'S customer', initials: 'S' },
  { quote: "It's really good shop. Every thing is available in this shop for children..", name: 'Neighbourhood review', initials: 'N' },
];

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [assistantInput, setAssistantInput] = useState('');
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [assistantMessages, setAssistantMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Hi! I can help you find the right stationery category or explain how the Xerox upload works.' },
  ]);

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    return products.filter((product: Product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = !normalizedSearch || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const scrollToProducts = (category: Category = 'All') => {
    setActiveCategory(category);
    document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3600);
  };

  const enquire = (productName?: string) => {
    if (!business.whatsapp) {
      showNotice('WhatsApp is ready to connect. Add your number in the editable business details first.');
      return;
    }
    const message = productName ? `Hello, I would like to enquire about ${productName}.` : 'Hello, I would like to enquire about stationery products.';
    window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  const handleAssistantSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = assistantInput.trim();
    if (!question || assistantLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: question };
    const nextMessages = [...assistantMessages, userMessage];
    setAssistantMessages(nextMessages);
    setAssistantInput('');
    setAssistantLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_SUPABASE_URL;
      const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      if (!apiUrl || !anonKey) throw new Error('Assistant is not connected');

      const response = await fetch(`${apiUrl}/functions/v1/stationery-ai`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${anonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: nextMessages.slice(-12) }),
      });
      if (!response.ok) throw new Error('Assistant request failed');

      const data: unknown = await response.json();
      const reply = typeof data === 'object' && data !== null && 'reply' in data && typeof (data as { reply?: unknown }).reply === 'string'
        ? (data as { reply: string }).reply
        : '';
      if (!reply) throw new Error('Assistant response was empty');
      setAssistantMessages((messages) => [...messages, { role: 'assistant', content: reply }]);
    } catch {
      setAssistantMessages((messages) => [...messages, { role: 'assistant', content: 'I’m not connected right now. Please browse the categories or use the Xerox upload button instead.' }]);
    } finally {
      setAssistantLoading(false);
    }
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="Mahadev Stationery home">
            <span className="brand-mark"><Sparkles size={17} strokeWidth={2.4} /></span>
            <span>mahadev<span>stationery</span></span>
          </a>

          <nav className={isMenuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setIsMenuOpen(false)}>{item.label}</a>
            ))}
            <button className="nav-mobile-cta" type="button" onClick={() => enquire()}>Enquire on WhatsApp <ArrowRight size={15} /></button>
          </nav>

          <div className="nav-actions">
            <button className={isSearchOpen ? 'icon-button active' : 'icon-button'} type="button" aria-label="Open product search" onClick={() => setIsSearchOpen((open) => !open)}>
              {isSearchOpen ? <X size={19} /> : <Search size={19} />}
            </button>
            <button className="whatsapp-button" type="button" onClick={() => enquire()}>
              <MessageCircle size={17} /> <span>WhatsApp us</span>
            </button>
            <button className="menu-toggle" type="button" aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} onClick={() => setIsMenuOpen((open) => !open)}>
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {isSearchOpen && (
          <div className="search-panel">
            <div className="container search-panel-inner">
              <Search size={18} />
              <input autoFocus value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search notebooks, art supplies, pens..." aria-label="Search products" />
              <button type="button" onClick={() => { setSearchTerm(''); setIsSearchOpen(false); }} aria-label="Clear search"><X size={17} /></button>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid container">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> Your everyday creative store</div>
              <h1>Everything you need to <em>create,</em> learn & imagine.</h1>
              <p className="hero-intro">Discover everyday stationery essentials, school supplies and creative materials at Mahadev Stationery.</p>
              <div className="hero-actions">
                <button className="primary-button" type="button" onClick={() => scrollToProducts()}><span>Explore products</span><ArrowDownRight size={18} /></button>
                <a className="text-link" href={business.mapUrl} target="_blank" rel="noreferrer">Find our store <ArrowRight size={17} /></a>
                <a className="text-link xerox-link" href={business.xeroxUploadUrl} target="_blank" rel="noreferrer">Upload for Xerox <FileUp size={16} /></a>
              </div>
              <div className="hero-proof">
                <div className="avatar-stack" aria-hidden="true"><span>MS</span><span>✦</span><span>+</span></div>
                <div><strong>Made for curious minds</strong><small>Students, makers & everyday doers</small></div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-sun" />
              <div className="hero-image-wrap">
                <img src="https://images.pexels.com/photos/10607184/pexels-photo-10607184.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Colourful stationery, notebooks and creative supplies on a desk" />
              </div>
              <div className="hero-note hero-note-top"><Sparkles size={16} /><span>Ideas<br /><strong>start here</strong></span></div>
              <div className="hero-note hero-note-bottom"><span>01</span><div><strong>Small tools.</strong><br />Big imagination.</div></div>
              <div className="scribble" aria-hidden="true"><svg viewBox="0 0 118 65" fill="none"><path d="M5 54C25 26 43 56 57 29C71 3 85 38 114 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></div>
            </div>
          </div>
          <div className="hero-marquee" aria-hidden="true"><div><span>WRITE</span><i>✦</i><span>DRAW</span><i>✦</i><span>MAKE</span><i>✦</i><span>LEARN</span><i>✦</i><span>WRITE</span><i>✦</i><span>DRAW</span><i>✦</i></div></div>
        </section>

        <section className="section category-section" id="categories">
          <div className="container">
            <div className="section-heading split-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" /> Find your kind of fun</div><h2>Made for every <em>kind</em> of day.</h2></div>
              <p>From first-day supplies to last-minute ideas, explore a colourful corner for whatever you’re working on.</p>
            </div>
            <div className="category-grid">
              {categories.map((category, index) => (
                <button className={`category-card tone-${category.tone}`} type="button" key={category.name} onClick={() => scrollToProducts(category.name)}>
                  <span className="category-number">{String(index + 1).padStart(2, '0')}</span>
                  <img src={category.image} alt={category.name} loading="lazy" />
                  <span className="category-overlay" />
                  <span className="category-copy"><small>{category.eyebrow}</small><strong>{category.name}</strong><span className="category-explore">Explore <ArrowUpRightIcon /></span></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section product-section" id="products">
          <div className="container">
            <div className="section-heading product-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" /> A little something for everyone</div><h2>Featured <em>finds.</em></h2></div>
              <div className="product-heading-side"><p>Our shelves are always changing. Browse a few of the things you may find in store.</p><div className="result-count">{visibleProducts.length} {visibleProducts.length === 1 ? 'find' : 'finds'} <span /></div></div>
            </div>
            <div className="filter-bar">
              <div className="filter-scroll" role="tablist" aria-label="Product categories">
                {categoryOptions.map((category) => <button key={category} type="button" className={activeCategory === category ? 'filter-button active' : 'filter-button'} onClick={() => setActiveCategory(category)}>{category}</button>)}
              </div>
              <button className="mobile-search-link" type="button" onClick={() => setIsSearchOpen(true)}><Search size={16} /> Search</button>
            </div>
            {visibleProducts.length > 0 ? (
              <div className="product-grid">
                {visibleProducts.map((product) => <ProductCard key={product.name} product={product} onEnquire={enquire} />)}
              </div>
            ) : (
              <div className="empty-state"><Search size={25} /><h3>No finds yet</h3><p>Try a different search or browse all categories.</p><button type="button" className="text-link" onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}>Show everything <ArrowRight size={17} /></button></div>
            )}
          </div>
        </section>

        <section className="xerox-section" id="xerox">
          <div className="container xerox-card">
            <div className="xerox-icon"><FileUp size={25} /></div>
            <div className="xerox-copy"><div className="eyebrow"><span className="eyebrow-line" /> Print without the queue</div><h2>Upload files for <em>Xerox.</em></h2><p>Send your documents through the secure upload page, then visit the shop for your photocopy request.</p></div>
            <a className="primary-button" href={business.xeroxUploadUrl} target="_blank" rel="noreferrer"><span>Upload files</span><ExternalLink size={17} /></a>
          </div>
        </section>

        <section className="values-section">
          <div className="container values-grid">
            <div className="values-intro"><div className="eyebrow light"><span className="eyebrow-line" /> The Mahadev way</div><h2>Good things for <em>good days.</em></h2><p>Stationery is more than what sits inside a school bag. It is the start of a note, a project, a plan, a new idea.</p></div>
            <div className="value-list">
              <ValueItem number="01" title="Everyday essentials" text="The basics that keep school, work and life moving." />
              <ValueItem number="02" title="A local stop" text="A convenient neighbourhood place to browse, ask and pick up." />
              <ValueItem number="03" title="For every maker" text="Practical tools and creative materials for students and offices." />
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-image-wrap"><img src="https://images.pexels.com/photos/41691937/pexels-photo-41691937.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Stationery shop owner inside a colourful store" loading="lazy" /><div className="about-stamp"><span>Since</span><strong>your<br />neighbourhood</strong><span>✦</span></div></div>
            <div className="about-copy"><div className="eyebrow"><span className="eyebrow-line" /> About Mahadev Stationery</div><h2>Your neighbourhood destination for <em>everyday creativity.</em></h2><p>Mahadev Stationery is a friendly local stop in Bengaluru for the things that help you write, learn, organise and make. Come by for the basics, stay for the inspiration.</p><a className="text-link" href={business.mapUrl} target="_blank" rel="noreferrer">Visit us in Bengaluru <ArrowRight size={17} /></a><div className="about-facts"><div><span className="fact-icon yellow"><MapPin size={18} /></span><strong>Local & close</strong><small>Find us in Bengaluru</small></div><div><span className="fact-icon blue"><Sparkles size={18} /></span><strong>Made to inspire</strong><small>For all ages & ideas</small></div></div></div>
          </div>
        </section>

        <section className="section reviews-section" id="reviews">
          <div className="container reviews-grid">
            <div className="review-summary"><div className="eyebrow"><span className="eyebrow-line" /> Kind words from around the corner</div><h2>People <em>notice</em> the little things.</h2><div className="rating-row"><strong>4.8</strong><div><div className="stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={20} fill="currentColor" />)}</div><span>32 reviews</span></div></div><div className="rating-bars">{[5, 4, 3, 2, 1].map((rating, index) => <div className="rating-bar" key={rating}><span>{rating}</span><div><i style={{ width: `${[92, 8, 8, 1, 1][index]}%` }} /></div></div>)}</div></div>
            <div className="review-quotes">{reviews.map((review) => <blockquote key={review.initials}><div className="review-avatar">{review.initials}</div><div><p>“{review.quote}”</p><cite>{review.name}</cite></div></blockquote>)}</div>
          </div>
        </section>

        <section className="location-section" id="location">
          <div className="container location-card"><div className="location-copy"><div className="eyebrow"><span className="eyebrow-line" /> Come say hello</div><h2>Good things are <em>closer</em> than you think.</h2><div className="location-details"><span className="location-icon"><MapPin size={20} /></span><div><strong>{business.name}</strong><p>{business.location}</p></div></div><a className="primary-button" href={business.mapUrl} target="_blank" rel="noreferrer"><span>Get directions</span><Compass size={18} /></a></div><div className="map-frame"><iframe src={business.mapEmbedUrl} title="Map showing Mahadev Stationery in Bengaluru" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-grid"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line" /> Have a question?</div><h2>Let’s make room for your <em>next idea.</em></h2><p>Ask about a product, share what you’re looking for, or simply say hello. We’ll get back to you soon.</p><div className="contact-note"><MessageCircle size={19} /><span>WhatsApp enquiries are welcome.<br /><strong>Number to be added</strong></span></div></div><form className="contact-form" onSubmit={handleSubmit}><div className="form-row"><label><span>Your name</span><input name="name" type="text" placeholder="Your name" required /></label><label><span>Email address</span><input name="email" type="email" placeholder="you@example.com" required /></label></div><label><span>What can we help with?</span><textarea name="message" rows={4} placeholder="Tell us what you’re looking for..." required /></label><div className="form-footer"><span className="form-disclaimer"><CircleHelp size={15} /> No order or payment is placed here.</span><button className="primary-button" type="submit"><span>{submitted ? 'Message noted' : 'Send enquiry'}</span>{submitted ? <Check size={18} /> : <Send size={17} />}</button></div>{submitted && <p className="form-success" role="status">Thanks — your enquiry has been noted on this page. Connect your preferred inbox to receive submissions.</p>}</form></div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-top"><div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark"><Sparkles size={17} strokeWidth={2.4} /></span><span>mahadev<span>stationery</span></span></a><p>Everyday tools for curious minds.</p><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram size={18} /></a><a href="#contact" aria-label="Facebook"><Facebook size={18} /></a></div></div><div className="footer-column"><strong>Explore</strong>{navItems.slice(0, 4).map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}</div><div className="footer-column"><strong>Browse</strong><a href="#products" onClick={() => setActiveCategory('School Stationery')}>School supplies</a><a href="#products" onClick={() => setActiveCategory('Art & Craft')}>Art & craft</a><a href="#products" onClick={() => setActiveCategory('Office Essentials')}>Office essentials</a></div><div className="footer-column footer-contact"><strong>Visit</strong><a href={business.mapUrl} target="_blank" rel="noreferrer">{business.location}</a><a href="#contact"><Mail size={15} /> Contact us</a><button type="button" onClick={() => enquire()}><MessageCircle size={15} /> WhatsApp us</button></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Mahadev Stationery</span><span>Built for everyday creativity <Sparkles size={13} /></span></div></footer>

      <button className={isAssistantOpen ? 'ai-trigger is-open' : 'ai-trigger'} type="button" aria-label={isAssistantOpen ? 'Close stationery assistant' : 'Open stationery assistant'} onClick={() => setIsAssistantOpen((open) => !open)}>{isAssistantOpen ? <X size={20} /> : <Bot size={21} />}<span>{isAssistantOpen ? 'Close' : 'Ask us'}</span></button>
      {isAssistantOpen && <aside className="ai-panel" aria-label="Mahadev stationery assistant"><div className="ai-panel-header"><div className="ai-avatar"><Bot size={18} /></div><div><strong>Mahadev assistant</strong><small>Ask about stationery or Xerox</small></div><button type="button" aria-label="Close assistant" onClick={() => setIsAssistantOpen(false)}><X size={17} /></button></div><div className="ai-messages">{assistantMessages.map((message, index) => <div className={`ai-message ${message.role}`} key={`${message.role}-${index}`}><span>{message.content}</span></div>)}{assistantLoading && <div className="ai-message assistant"><span className="ai-typing"><i /><i /><i /></span></div>}</div><form className="ai-form" onSubmit={handleAssistantSubmit}><input value={assistantInput} onChange={(event) => setAssistantInput(event.target.value)} placeholder="Ask a question..." aria-label="Ask the stationery assistant" maxLength={500} /><button type="submit" aria-label="Send question" disabled={assistantLoading || !assistantInput.trim()}><Send size={16} /></button></form></aside>}
      {notice && <div className="toast" role="status"><span className="toast-icon"><MessageCircle size={17} /></span><span>{notice}</span><button type="button" aria-label="Close notification" onClick={() => setNotice('')}><X size={15} /></button></div>}
    </div>
  );
}

function ProductCard({ product, onEnquire }: { product: Product; onEnquire: (productName?: string) => void }) {
  return <article className="product-card"><div className={`product-image accent-${product.accent}`}><img src={product.image} alt={product.name} loading="lazy" /><span className="product-badge">In store</span><button className="product-plus" type="button" aria-label={`Enquire about ${product.name}`} onClick={() => onEnquire(product.name)}><Plus size={19} /></button></div><div className="product-card-copy"><span>{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><button className="product-enquire" type="button" onClick={() => onEnquire(product.name)}>Enquire <ArrowUpRightIcon /></button></div></article>;
}

function ValueItem({ number, title, text }: { number: string; title: string; text: string }) {
  return <div className="value-item"><span className="value-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowRight size={18} /></div>;
}

function ArrowUpRightIcon() {
  return <ArrowRight size={15} className="arrow-up-right" />;
}

export default App;
