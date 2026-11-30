import { useEffect, useState } from "react";
import slide1 from "../assets/crousel/C1.jpg";
import slide2 from "../assets/crousel/C2.jpg";
import slide3 from "../assets/crousel/C3.jpg";
import slide4 from "../assets/crousel/C4.jpg";
import slide5 from "../assets/crousel/C5.jpg";
import slide6 from "../assets/crousel/C6.jpg";
import menCategory from "../assets/shop-by-feature/men.jpg";
import womenCategory from "../assets/shop-by-feature/women.jpg";
import kidsCategory from "../assets/shop-by-feature/kids.jpg";
import newbornCategory from "../assets/shop-by-feature/new-born.jpg";
import feature1 from "../assets/1.jpg";
import feature2 from "../assets/2.jpg";
import feature3 from "../assets/3.jpg";
import feature4 from "../assets/4.jpg";
import feature5 from "../assets/5.jpg";

const heroSlides = [
  { image: slide1, alt: "Bestsellers, chosen by many" },
  { image: slide2, alt: "Yellow festive outfit at an evening celebration" },
  { image: slide3, alt: "Cream embroidered festive outfit" },
  { image: slide4, alt: "Festive gifting and occasionwear" },
  { image: slide5, alt: "Red occasionwear collection" },
  { image: slide6, alt: "Traditional outfits for a special occasion" },
];

const shopByCategories = [
  { name: "Men", image: menCategory, alt: "Men's clothing collection" },
  { name: "Women", image: womenCategory, alt: "Women's clothing collection" },
  { name: "Kids", image: kidsCategory, alt: "Kids' clothing collection" },
  { name: "New Born", image: newbornCategory, alt: "Newborn clothing collection" },
];

const categoryFeatures = [
  { image: feature1, alt: "Online exclusive fashion collection", label: "Online Exclusive" },
  { image: feature2, alt: "Raja Garments festive collection", label: "Festive Wear" },
  { image: feature3, alt: "Men's wedding and occasion collection", label: "Men" },
  { image: feature4, alt: "Kids fashion collection", label: "Kids" },
  { image: feature5, alt: "Newborn clothing collection", label: "New Born" },
];

export default function HomePage({ go }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [storyExpanded, setStoryExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);
  const nextSlide = (activeSlide + 1) % heroSlides.length;

  return (
    <main className="home-page">
      <section className="hero-carousel" aria-roledescription="carousel" aria-label="Featured collections">
        <div className="hero">
          {heroSlides.map((item, index) => (
            <img
              className={`hero-slide${index === activeSlide ? " active" : ""}`}
              key={item.image}
              src={index === activeSlide || index === nextSlide ? item.image : undefined}
              alt=""
              aria-hidden="true"
              loading={index === activeSlide ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={index === activeSlide ? "high" : "low"}
            />
          ))}
          <button
            className="hero-link"
            aria-label={`Shop featured collection: ${heroSlides[activeSlide].alt}`}
            onClick={() => go("/products")}
          />
        </div>
        <div className="hero-controls" role="group" aria-label="Carousel controls">
          {heroSlides.map((item, index) => (
            <button
              className={`hero-dot${index === activeSlide ? " active" : ""}`}
              key={item.image}
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === activeSlide ? "true" : undefined}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
      </section>
      <section className="discount-offers" aria-label="Special discounts">
        <div className="discount-offer-list">
          {[30, 40, 50, 60].map((discount) => (
            <article className="discount-offer" key={discount}>
              <span>FLAT</span>
              <strong>{discount}%</strong>
              <span>OFF</span>
            </article>
          ))}
        </div>
      </section>
      <section className="shop-by-section" aria-labelledby="shop-by-heading">
        <div className="shop-by-section-inner">
          <div className="shop-by-heading">
            <p>FOR THE WHOLE FAMILY</p>
            <h2 id="shop-by-heading">Shop By Category</h2>
          </div>
          <div className="shop-by-grid">
            {shopByCategories.map((category) => (
              <article className="shop-by-card" key={category.name}>
                <img
                  src={category.image}
                  alt={category.alt}
                  loading="lazy"
                />
                <div className="shop-by-card-shade" aria-hidden="true" />
                <div className="shop-by-card-content">
                  <h3>{category.name}</h3>
                  <button
                    className="shop-by-card-cta"
                    onClick={() => go(`/products?category=${encodeURIComponent(category.name)}`)}
                    aria-label={`Shop ${category.name}`}
                  >
                    SHOP NOW <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="category-feature-gallery" aria-label="Featured collections">
        <div className="category-feature-grid">
          {categoryFeatures.map((feature) => (
            <div
              className="category-feature-card"
              key={feature.image}
            >
              <img src={feature.image} alt={feature.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>
      <section className="brand-story-section" aria-labelledby="brand-story-heading">
        <div className="brand-story-content">
          <p className="brand-story-eyebrow">OUR HERITAGE</p>
          <h2 id="brand-story-heading">Raja Garments Story</h2>
          <p className="brand-story-copy">
            For over five decades, Raja’s has defined Indian elegance — a house
            of ethnic fashion that carries the weight of heritage while
            embracing the spirit of modernity. Founded in XXXX by the visionary
            Mr/Mrs XYZ, Raja’s began as a boutique atelier devoted to embroidery
            and fine tailoring. From those...
          </p>
          <p
            className="brand-story-copy"
            id="brand-story-details"
            hidden={!storyExpanded}
          >
            Today, under the leadership of{" "}
            <strong>Mr./Mrs. XYZ, Chairman &amp; Managing Director</strong>,
            Raja’s has become one of the most trusted and admired ethnic wear
            brands in India and beyond. With{" "}
            <strong>
              over 100 exclusive and multi-brand outlets across 25+ cities
            </strong>{" "}
            and a global clientele that spans the UK, USA, Canada, and the
            Middle East, Raja’s is recognized not only as a retailer, but as a
            custodian of Indian tradition — bringing its artistry to the world
            stage.
          </p>
          <button
            className="brand-story-toggle"
            type="button"
            aria-expanded={storyExpanded}
            aria-controls="brand-story-details"
            onClick={() => setStoryExpanded((expanded) => !expanded)}
          >
            {storyExpanded ? "Read Less..." : "Read More"}
          </button>
        </div>
      </section>
      <section className="seo-content-section" aria-labelledby="seo-heading">
        <div className="seo-content-inner">
          <h1 id="seo-heading">Raja Garments - Indian Ethnic Wear for Women</h1>
          <p>
            Are you also tired of scrolling online for endless hours to find
            the best ethnic wear for women? A clothing piece that catches your
            eye instantly while scrolling? We understand.
          </p>
          <p>
            At Raja Garments, we bring together women&apos;s ethnic wear that
            works for real life. From modern ethnic styles loved by a younger
            generation to traditional Indian wear trusted for every occasion,
            our collections are designed to suit different ages, moods, and
            moments. You will find relaxed everyday styles and special outfits
            for celebrations.
          </p>
          <p>
            Raja Garments makes choosing ethnic wear simpler. No confusion, no
            overthinking, just clothing that feels comfortable and right for
            the day you are dressing for.
          </p>

          <div className="seo-content-details">
            <h2>Women&apos;s Ethnic Wear Online Shopping at One Stop Store</h2>
            <p>
              Everyone shops differently. Some start with a fabric in mind,
              some look for a colour, and others already know the kind of outfit
              they want. At Raja Garments, exploring ethnic wear feels easier
              because you can narrow down your choices without getting lost.
              Browse by fabric, colour, style, or bottom wear and quickly find
              pieces that suit your occasion and comfort.
            </p>

            <h3>Classic Indian Sarees for Everyday and Special Moments</h3>
            <p>
              From simple everyday sarees to festive and occasion-ready options,
              our collection suits different styles and comfort needs. Explore{" "}
              <button type="button" onClick={() => go("/products")}>
                sarees
              </button>{" "}
              and modern ready-to-wear styles for a graceful look without the
              effort.
            </p>

            <h3>Well-Fitted Blouses for Indian Sarees</h3>
            <p>
              Finding a good blouse is often harder than finding a saree. Raja
              Garments offers well-fitted blouses in classic necklines, versatile
              sizes, padded styles, and embellished options for festive looks.
            </p>

            <h3>Evergreen Suit Sets and Salwar Kameez</h3>
            <p>
              Our{" "}
              <button type="button" onClick={() => go("/products")}>
                suit sets
              </button>{" "}
              make dressing for an event easier. Choose lightweight cotton prints
              for daytime plans or silk-blend and embellished sets when the
              occasion needs a little more presence.
            </p>

            <h3>Comfortable Kurta Sets and Kurtas for Women</h3>
            <p>
              Everyday moments deserve fresh styles too. Discover women&apos;s
              kurta sets and kurtas in comfortable fabrics, easy silhouettes,
              prints, embroidery, and thoughtful details for regular wear,
              meetings, errands, and visits.
            </p>

            <h3>Sparkle and Shine of Indian Lehengas for Women</h3>
            <p>
              Explore stylish{" "}
              <button type="button" onClick={() => go("/products")}>
                lehengas
              </button>{" "}
              and crop-top ghagra sets for pujas, weddings, festive celebrations,
              and special family occasions. Light embroidered styles are perfect
              for intimate gatherings, while richly detailed designs make a
              statement at weddings.
            </p>

            <h3>Dress Materials for Custom Stitching and Personal Fits</h3>
            <p>
              Start with a fabric, print, or colour you already love. Our
              unstitched dress materials give you the freedom to create a
              personal fit, from understated everyday outfits to festive
              statement pieces.
            </p>

            <h3>Latest Ethnic Co-Ord Sets for Women</h3>
            <p>
              Raja Garments&apos; ethnic co-ord sets pair complementary tops
              and bottoms in coordinated colours and prints. They offer an
              effortless balance of contemporary style and everyday comfort.
            </p>

            <h3>Trendy Chic Indo-Western Tunics for Women</h3>
            <p>
              Make an attractive fashion statement with versatile tunics featuring
              A-line, empire-waist, and gathered silhouettes. They work equally
              well for everyday wear and special events.
            </p>

            <h3>Fusion Trend of Indo-Western Kaftans for Women</h3>
            <p>
              Our kaftans and kaftan suits feature flowing shapes and elegant
              fabrics. From georgette and muslin to silk and cotton, they bring
              effortless style to evening parties and casual outings.
            </p>

            <h3>Trendy Pants for Women</h3>
            <p>
              Complete your favourite kurta or tunic with palazzo pants and
              straight-cut trousers. Premium fabrics and relaxed silhouettes
              make them an easy choice for festive and everyday dressing.
            </p>

            <h3>Stylish Ethnic Dupattas for Women</h3>
            <p>
              Add the finishing touch with ethnic dupattas in vibrant colours,
              delicate prints, and intricate embellishments. A well-chosen
              dupatta can transform even a simple outfit.
            </p>

            <h2>The Perfect Harmony: Weddings and Raja Garments</h2>
            <p>
              Raja Garments brings tradition and elegance together for weddings.
              Choose designer sarees, lehenga cholis, and ethnic gowns with
              detailed embroidery and timeless silhouettes. Rich reds remain
              a beloved choice for brides, while guests can explore blue,
              green, yellow, pink, peach, cream, beige, and pastel palettes.
            </p>

            <h3>Women&apos;s Ethnic Wear for Haldi Ceremony</h3>
            <p>
              Haldi celebrations call for colourful yet comfortable attire.
              Brides can choose elegant sarees or yellow and pastel lehengas,
              while guests may prefer simple embroidered kurtas with subtle
              sequin details.
            </p>

            <h3>Women&apos;s Ethnic Attires for Mehendi Ceremony</h3>
            <p>
              Green and yellow are popular Mehendi colours, especially in
              breathable fabrics and weather-friendly silhouettes. Angrakha
              styles, flowing ensembles, tunics, kurta sets, and pastel sarees
              create an effortless festive look.
            </p>

            <h3>Exquisite Women&apos;s Ethnic Outfits for Sangeet</h3>
            <p>
              Sangeet outfits should feel traditional while allowing room to
              move. Elegant sarees, embellished ensembles, and jumpsuits bring
              comfort and style to music-filled celebrations.
            </p>

            <h3>Raja Garments&apos; Party Wear Collection for Women</h3>
            <p>
              Discover Indian party wear with handcrafted details, sequins,
              cutdanas, and shimmering finishes. Light fabrics such as chiffon
              and organza create an easy, breathable look for summer events.
            </p>

            <h2>Why Choose Raja Garments?</h2>
            <p>
              <strong>Unmatched Quality:</strong> We focus on craftsmanship,
              durability, comfort, and long-lasting style. Our ethnic wear
              collections are made to become timeless additions to your wardrobe.
            </p>
            <p>
              <strong>Customer-Centric Approach:</strong> We value customer
              feedback and preferences, offering attentive styling and sizing
              support and dependable service throughout every purchase.
            </p>
            <p>
              Make Indian ethnic fashion an experience to remember with Raja
              Garments, where tradition meets modern style and every detail
              tells a story.
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}
