import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useAuth } from '../context/AuthContext';
import { Clock, ChefHat, Star, Bookmark, Edit, Trash2, Send } from 'lucide-react';

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { recipes, addRating, addReview, toggleBookmark, isBookmarked, deleteRecipe, getAverageRating } = useRecipes();
  
  const recipe = recipes.find(r => r.id === id);
  const [userRating, setUserRating] = useState(0);
  const [comment, setComment] = useState('');

  if (!recipe) {
    return <div className="container"><p>Recipe not found</p></div>;
  }

  const avgRating = getAverageRating(recipe);
  const bookmarked = user ? isBookmarked(id, user.id) : false;
  const isAuthor = user && recipe.authorId === user.id;

  const handleRating = (rating) => {
    if (!user) {
      alert('Please login to rate recipes');
      return;
    }
    setUserRating(rating);
    addRating(id, user.id, rating);
  };

  const handleReview = (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to add reviews');
      return;
    }
    if (comment.trim()) {
      addReview(id, user.id, user.name, comment);
      setComment('');
    }
  };

  const handleBookmark = () => {
    if (!user) {
      alert('Please login to bookmark recipes');
      return;
    }
    toggleBookmark(id, user.id);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      deleteRecipe(id);
      navigate('/recipes');
    }
  };

  return (
    <div className="recipe-detail">
      <div className="recipe-header">
        <img src={recipe.image} alt={recipe.title} className="recipe-hero-image" />
        <div className="recipe-header-content">
          <div className="recipe-title-section">
            <h1>{recipe.title}</h1>
            <div className="recipe-actions">
              {isAuthor && (
                <>
                  <Link to={`/edit-recipe/${id}`} className="btn-icon">
                    <Edit size={20} />
                  </Link>
                  <button onClick={handleDelete} className="btn-icon delete">
                    <Trash2 size={20} />
                  </button>
                </>
              )}
              <button 
                onClick={handleBookmark} 
                className={`btn-icon ${bookmarked ? 'bookmarked' : ''}`}
              >
                <Bookmark size={20} fill={bookmarked ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
          <p className="recipe-description">{recipe.description}</p>
          <div className="recipe-stats">
            <span className="cuisine-tag">{recipe.cuisine}</span>
            <span className="difficulty-tag">{recipe.difficulty}</span>
            <span><Clock size={18} /> Prep: {recipe.prepTime} min</span>
            <span><Clock size={18} /> Cook: {recipe.cookTime} min</span>
            <span className="rating-display">
              <Star size={18} fill="gold" stroke="gold" />
              {avgRating > 0 ? `${avgRating} (${recipe.ratings.length})` : 'No ratings yet'}
            </span>
          </div>
          <p className="recipe-author">By {recipe.authorName}</p>
        </div>
      </div>

      {recipe.videoUrl && (
        <div className="video-section">
          <h2>Cooking Video</h2>
          <div className="video-container">
            <iframe
              src={recipe.videoUrl}
              title={recipe.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      <div className="recipe-content">
        <div className="ingredients-section">
          <h2><ChefHat size={24} /> Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>

        <div className="instructions-section">
          <h2>Instructions</h2>
          <ol>
            {recipe.instructions.map((instruction, index) => (
              <li key={index}>{instruction}</li>
            ))}
          </ol>
        </div>
      </div>

      <div className="rating-section">
        <h2>Rate this Recipe</h2>
        <div className="star-rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={32}
              className="star-icon"
              fill={star <= userRating ? 'gold' : 'none'}
              stroke={star <= userRating ? 'gold' : 'currentColor'}
              onClick={() => handleRating(star)}
            />
          ))}
        </div>
      </div>

      <div className="reviews-section">
        <h2>Reviews ({recipe.reviews.length})</h2>
        
        {user && (
          <form onSubmit={handleReview} className="review-form">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this recipe..."
              rows="4"
            />
            <button type="submit" className="btn-primary">
              <Send size={18} />
              Post Review
            </button>
          </form>
        )}

        <div className="reviews-list">
          {recipe.reviews.length === 0 ? (
            <p className="no-reviews">No reviews yet. Be the first to review!</p>
          ) : (
            recipe.reviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <strong>{review.userName}</strong>
                  <span className="review-date">
                    {new Date(review.date).toLocaleDateString()}
                  </span>
                </div>
                <p>{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
