import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRecipes } from '../context/RecipeContext';
import { BookMarked, Clock, Star } from 'lucide-react';

const Bookmarks = () => {
  const { user } = useAuth();
  const { recipes, isBookmarked, getAverageRating } = useRecipes();

  if (!user) {
    return (
      <div className="container">
        <p>Please login to view your bookmarks</p>
      </div>
    );
  }

  const bookmarkedRecipes = recipes.filter(recipe => 
    isBookmarked(recipe.id, user.id)
  );

  return (
    <div className="bookmarks-page">
      <div className="page-header">
        <BookMarked size={32} />
        <h1>My Bookmarks</h1>
        <p>{bookmarkedRecipes.length} saved recipes</p>
      </div>

      {bookmarkedRecipes.length === 0 ? (
        <div className="empty-state">
          <BookMarked size={64} />
          <h2>No bookmarks yet</h2>
          <p>Start exploring and save your favorite recipes</p>
          <Link to="/recipes" className="btn-primary">Browse Recipes</Link>
        </div>
      ) : (
        <div className="recipes-grid">
          {bookmarkedRecipes.map(recipe => (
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
      )}
    </div>
  );
};

export default Bookmarks;
