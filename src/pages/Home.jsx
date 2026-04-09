import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { Search, ChefHat, Star, Users, UtensilsCrossed, Clock, ArrowRight } from 'lucide-react';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { recipes, getAverageRating } = useRecipes();

  // Get first 6 recipes for featured section
  const featuredRecipes = recipes.slice(0, 6);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/recipes?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/recipes');
    }
  };

  return (
    <div className="home">
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <UtensilsCrossed size={16} />
            <span>Discover Amazing Recipes</span>
          </div>
          <h1 className="hero-title">
            Cook with <span className="text-orange">Passion</span>,<br />
            Share with <span className="text-green">Heart</span>
          </h1>
          <p className="hero-description">
            Discover thousands of recipes from talented home cooks. Add your own creations, 
            rate your favorites, and build your culinary story.
          </p>
          
          <form onSubmit={handleSearch} className="hero-search">
            <div className="search-input-wrapper">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Search recipes, ingredients, or cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button type="submit" className="search-btn">Search</button>
          </form>

          <div className="hero-stats">
            <div className="stat-item">
              <ChefHat size={24} />
              <div className="stat-content">
                <div className="stat-number">500+</div>
                <div className="stat-label">Recipes</div>
              </div>
            </div>
            <div className="stat-item">
              <Users size={24} />
              <div className="stat-content">
                <div className="stat-number">1000+</div>
                <div className="stat-label">Home Cooks</div>
              </div>
            </div>
            <div className="stat-item">
              <Star size={24} />
              <div className="stat-content">
                <div className="stat-number">4.8</div>
                <div className="stat-label">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-recipes-section">
        <div className="section-header">
          <h2>Featured Recipes</h2>
          <p>Explore our most popular and delicious recipes</p>
        </div>

        <div className="recipes-grid">
          {featuredRecipes.map(recipe => (
            <Link to={`/recipe/${recipe.id}`} key={recipe.id} className="recipe-card">
              <div className="recipe-image">
                <img src={recipe.image} alt={recipe.title} />
                <span className="cuisine-badge">{recipe.cuisine}</span>
              </div>
              <div className="recipe-info">
                <h3>{recipe.title}</h3>
                <p>{recipe.description}</p>
                <div className="recipe-meta">
                  <span className={`difficulty ${recipe.difficulty.toLowerCase()}`}>
                    {recipe.difficulty}
                  </span>
                  <span className="time">
                    <Clock size={16} />
                    {recipe.prepTime + recipe.cookTime} min
                  </span>
                  <span className="rating">
                    <Star size={16} fill="gold" stroke="gold" />
                    {getAverageRating(recipe) || 'New'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/recipes" className="view-all-btn">
            View All Recipes
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <ChefHat size={48} />
          <h3>Multiple Cuisines</h3>
          <p>South Indian, North Indian, Chinese, Continental & more</p>
        </div>
        <div className="feature-card">
          <Star size={48} />
          <h3>Rate & Review</h3>
          <p>Share your experience and help others discover great recipes</p>
        </div>
        <div className="feature-card">
          <Users size={48} />
          <h3>Community Driven</h3>
          <p>Join thousands of food enthusiasts sharing their passion</p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Start Cooking?</h2>
        <p>Join our community and start sharing your favorite recipes today</p>
        <button onClick={() => navigate('/register')} className="btn-primary btn-large">
          Get Started
        </button>
      </section>
    </div>
  );
};

export default Home;
