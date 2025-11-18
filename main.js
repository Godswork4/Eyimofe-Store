// Simple React SPA for Eyimofe Bakery Store UI
// Uses React 18 UMD builds loaded from CDN in index.html

const { useState } = React;

function Layout({ currentPage, setCurrentPage, children }) {
  return (
    <div className="app-root">
      <header className="top-nav">
        <div className="top-nav__brand">Eyimofe Success Bakers World</div>
        <nav className="top-nav__links">
          <button
            className={"top-nav__link" + (currentPage === "home" ? " top-nav__link--active" : "")}
            onClick={() => setCurrentPage("home")}
          >
            Home
          </button>
          <button
            className={"top-nav__link" + (currentPage === "recipes" ? " top-nav__link--active" : "")}
            onClick={() => setCurrentPage("recipes")}
          >
            Recipes
          </button>
          <button
            className={"top-nav__link" + (currentPage === "blog" ? " top-nav__link--active" : "")}
            onClick={() => setCurrentPage("blog")}
          >
            Blog
          </button>
          <button
            className={"top-nav__link" + (currentPage === "about" ? " top-nav__link--active" : "")}
            onClick={() => setCurrentPage("about")}
          >
            About us
          </button>
          <button
            className={"top-nav__link" + (currentPage === "contact" ? " top-nav__link--active" : "")}
            onClick={() => setCurrentPage("contact")}
          >
            Contact
          </button>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <p>
          &copy; {new Date().getFullYear()} Powered by Eyimofe Success Bakers World.
        </p>
      </footer>
    </div>
  );
}

function HomePage({ goToRecipe }) {
  return (
    <div className="page page--home">
      <section className="hero-grid">
        <div className="hero-grid__card hero-grid__card--info">
          <p className="eyebrow">Different Cakes</p>
          <h1>Sweet treats for life&apos;s special moments</h1>
          <p>
            From irresistible cakes to savory finger foods and refreshing cocktails,
            we make every moment sweeter with our delicious touch.
          </p>
          <div className="hero-grid__actions">
            <button className="btn btn--primary" onClick={() => goToRecipe()}>
              Order Your Cake
            </button>
            <button className="btn btn--ghost">Let&apos;s talk today</button>
          </div>
        </div>
        <div className="hero-grid__image" aria-hidden="true">
          <div className="hero-grid__image-placeholder">Hero cake image</div>
        </div>
      </section>

      <section className="section section--categories">
        <h2>Categories</h2>
        <div className="pill-grid">
          {["Snacks", "Pastries & Desserts", "Cookies", "Bread and Rolls", "Cake Cupcakes", "Speciality items"].map(
            (cat) => (
              <button key={cat} className="pill">
                {cat}
              </button>
            )
          )}
        </div>
      </section>

      <section className="section">
        <h2>What we bake, You&apos;ll love</h2>
        <div className="card-grid card-grid--products">
          {["Custom buttercream cake", "Ready to go cake", "Beautiful custom cake", "Luxury wedding cake"].map(
            (title) => (
              <article key={title} className="product-card">
                <div className="product-card__image">Image</div>
                <h3>{title}</h3>
                <p>Short description of this delicious cake.</p>
              </article>
            )
          )}
        </div>
      </section>

      <section className="section section--accent">
        <div className="section-two-column">
          <div>
            <h2>About us</h2>
            <p>
              At Eyimofe Success Bakers World, customer satisfaction is our top priority. We bring
              creativity and precision to every cake and pastry.
            </p>
          </div>
          <div className="about-chef">Chef photo</div>
        </div>
      </section>

      <section className="section section--newsletter">
        <h2>Sweetness to your inbox</h2>
        <p>
          Get the latest baking tips, recipes and behind-the-scenes stories from Eyimofe Success Bakers
          World.
        </p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Your email address..." />
          <button className="btn btn--primary" type="submit">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}

function BlogListPage({ openPost }) {
  return (
    <div className="page page--blog">
      <section className="page-header">
        <h1>Blog &amp; Article</h1>
        <p>
          We love sharing stories, recipes, and success tips. Drop your comments, share your creations,
          and be part of our growing community of cake lovers.
        </p>
        <div className="search-bar">
          <input placeholder="Search article, news or recipe..." />
          <button className="btn btn--primary">Search</button>
        </div>
      </section>

      <section className="section section--blog-layout">
        <div className="blog-list">
          {[1, 2, 3, 4, 5, 6].map((id) => (
            <article key={id} className="blog-card" onClick={() => openPost()}>
              <div className="blog-card__thumb">Img</div>
              <div className="blog-card__body">
                <h3>The Secret Behind Fluffy Vanilla Cakes</h3>
                <p>
                  Discover simple techniques to make your vanilla cakes extra soft, moist, and flavorful
                  — just like professionals do!
                </p>
                <div className="blog-card__meta">By Toyin Oranmiyan · 10 November 2025</div>
              </div>
            </article>
          ))}
        </div>
        <aside className="blog-sidebar">
          <h2>Tasty Recipes</h2>
          <ul className="sidebar-list">
            <li>Vanilla Cake</li>
            <li>Traditional Fruits Juice</li>
            <li>Fruity Zobo</li>
          </ul>
        </aside>
      </section>
    </div>
  );
}

function BlogDetailPage() {
  return (
    <div className="page page--blog-detail">
      <section className="page-header">
        <h1>Full Guide to Becoming a Professional Baker</h1>
        <div className="page-header__meta">By Toyin Oranmiyan · 12 November, 2025</div>
      </section>
      <section className="section">
        <div className="hero-article-image">Hero image</div>
        <article className="article-body">
          <h2>How did you start out in the baking industry?</h2>
          <p>
            Every great baker starts with curiosity — a simple desire to make something sweet and
            beautiful.
          </p>
          <h2>What do you love most about baking?</h2>
          <p>
            It&apos;s the joy of creating smiles. Watching someone&apos;s face light up at the first bite of
            your cake.
          </p>
          <blockquote>
            “Baking is not just a skill, it&apos;s a story told through sweetness and care.”
          </blockquote>
          <h2>What&apos;s the biggest misconception about professional baking?</h2>
          <p>
            Many think it&apos;s just about making cakes look pretty. But behind every perfect bake are long
            hours of learning, testing, and refining.
          </p>
        </article>
      </section>
    </div>
  );
}

function RecipesPage({ openRecipe }) {
  return (
    <div className="page page--recipes">
      <section className="page-header">
        <h1>Recipes</h1>
        <p>Discover delicious recipes, baking tips and sweet inspirations for every occasion.</p>
      </section>
      <section className="section">
        <div className="card-grid card-grid--recipes">
          {["Vanilla Cake", "Mixed Tropical Fruit Salad", "Healthy Fried Rice"].map((name) => (
            <article key={name} className="recipe-card" onClick={() => openRecipe()}>
              <div className="recipe-card__thumb">Img</div>
              <h3>{name}</h3>
              <div className="recipe-card__meta">30 Minutes · Healthy</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function RecipeDetailPage() {
  return (
    <div className="page page--recipe-detail">
      <section className="page-header page-header--wide">
        <h1>Vanilla Cake</h1>
        <div className="page-header__meta">By Oluwatoyin Oranmiyan · 15 March 2022</div>
      </section>
      <section className="section section--recipe-layout">
        <div className="recipe-hero">Video / image area</div>
        <aside className="nutrition-card">Nutrition information</aside>
      </section>
      <section className="section">
        <h2>Ingredients</h2>
        <ul className="bulleted-list">
          <li>2 1/2 cups all-purpose flour</li>
          <li>2 1/2 tsp baking powder</li>
          <li>1/2 tsp salt</li>
          <li>1 cup unsalted butter</li>
        </ul>
        <h2>Directions</h2>
        <ol className="numbered-list">
          <li>Prepare your pans and oven.</li>
          <li>Make the batter.</li>
          <li>Bake, cool and frost.</li>
        </ol>
      </section>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="page page--contact">
      <section className="page-header">
        <h1>Contact us</h1>
        <p>Have a question or custom order? We&apos;d love to hear from you.</p>
      </section>
      <section className="section section--contact-layout">
        <div className="contact-image">Chef image</div>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-row">
            <label>
              Name
              <input placeholder="Enter your name..." />
            </label>
            <label>
              Email address
              <input placeholder="Your email address..." />
            </label>
          </div>
          <div className="form-row">
            <label>
              Subject
              <input placeholder="Enter subject..." />
            </label>
            <label>
              Enquiry type
              <select>
                <option>Late Delivery</option>
                <option>Custom Order</option>
                <option>Feedback</option>
              </select>
            </label>
          </div>
          <label className="form-full">
            Messages
            <textarea rows="4" placeholder="Enter your messages..."></textarea>
          </label>
          <button className="btn btn--primary" type="submit">
            Submit
          </button>
        </form>
      </section>

      <section className="section section--newsletter">
        <h2>Sweetness to your inbox</h2>
        <p>Get the latest baking tips, recipes and stories from Eyimofe Success Bakers World.</p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Your email address..." />
          <button className="btn btn--primary" type="submit">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("home");

  const goToRecipeDetail = () => setPage("recipe-detail");
  const goToBlogDetail = () => setPage("blog-detail");

  let content = null;
  if (page === "home") {
    content = <HomePage goToRecipe={goToRecipeDetail} />;
  } else if (page === "blog") {
    content = <BlogListPage openPost={goToBlogDetail} />;
  } else if (page === "blog-detail") {
    content = <BlogDetailPage />;
  } else if (page === "recipes") {
    content = <RecipesPage openRecipe={goToRecipeDetail} />;
  } else if (page === "recipe-detail") {
    content = <RecipeDetailPage />;
  } else if (page === "contact") {
    content = <ContactPage />;
  } else if (page === "about") {
    content = <HomePage goToRecipe={goToRecipeDetail} />;
  }

  return (
    <Layout currentPage={page} setCurrentPage={setPage}>
      {content}
    </Layout>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
