import Link from "next/link";
import "./styles.css";
import "./palette.css";
import "./type.css";

const properties = [
  { name: "Casa Alta", place: "Palm Springs, CA", price: "$2.4M", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85" },
  { name: "The Glass House", place: "Austin, TX", price: "$1.85M", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85" },
  { name: "Villa Sol", place: "Scottsdale, AZ", price: "$3.1M", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85" },
];

export default function GlassEstateDemo() {
  return <main className="estate-demo">
    <div className="estate-hero">
      <nav className="estate-nav"><Link className="estate-logo" href="/">aurelia<span>estates</span></Link><div className="estate-navlinks"><a href="#collection">Collection</a><a href="#story">Our story</a><a href="#contact">Contact</a></div><button className="estate-menu">Menu <span>↗</span></button></nav>
      <div className="estate-hero-copy"><p className="estate-kicker">CURATED HOMES / 2026</p><h1>Spaces that<br /><em>stay with you.</em></h1><p>Rare homes for people who notice the light, the silence, and the view.</p><button className="estate-primary">Explore the collection <span>↗</span></button></div>
      <div className="estate-glass-search"><div className="estate-field"><small>LOCATION</small><strong>Where do you want to be?</strong></div><div className="estate-field estate-select"><small>PROPERTY TYPE</small><strong>All residences <span>⌄</span></strong></div><div className="estate-field estate-select"><small>PRICE RANGE</small><strong>$1M — $5M <span>⌄</span></strong></div><button className="estate-search-button">Search <span>⌕</span></button></div>
      <div className="estate-hero-note"><span>01 / 04</span><span>Scroll to discover ↓</span></div>
    </div>
    <section className="estate-intro" id="story"><div><p className="estate-kicker">THE AURELIA POINT OF VIEW</p><h2>Not just a<br /><em>place to live.</em></h2></div><p>We believe the right home changes the rhythm of your life. Our collection brings together architecture, landscape, and the rare feeling of arriving somewhere that was meant for you.</p></section>
    <section className="estate-collection" id="collection"><div className="estate-section-head"><div><p className="estate-kicker">02 / SELECTED RESIDENCES</p><h2>Find your<br /><em>next chapter.</em></h2></div><a href="#collection">View all residences ↗</a></div><div className="estate-properties">{properties.map((property) => <article className="property" key={property.name}><div className="property-image" style={{ backgroundImage: `url(${property.image})` }}><span>↗</span></div><div className="property-meta"><div><h3>{property.name}</h3><p>{property.place}</p></div><strong>{property.price}</strong></div></article>)}</div></section>
    <section className="estate-cta" id="contact"><p className="estate-kicker">START A CONVERSATION</p><h2>Your next view<br /><em>could be here.</em></h2><button className="estate-primary">Talk to an advisor <span>↗</span></button></section>
    <footer className="estate-footer"><Link className="estate-logo" href="/">aurelia<span>estates</span></Link><span>Made for the way you want to live.</span><span>MakeDifferent demo / Glassmorphism</span></footer>
  </main>;
}
