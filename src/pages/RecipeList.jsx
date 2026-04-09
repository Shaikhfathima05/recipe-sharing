import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { Search, Filter, Clock, Star } from 'lucide-react';

const RecipeList = () => {
  const { recipes, getAverageRating } = useRecipes();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [sortBy, setSortBy] = useState('latest');

  useEffect(() => {
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      setSearchTerm(searchQuery);
    }
  }, [searchParams]);

  const cuisines = ['All', 'South Indian', 'North Indian', 'Chinese', 'Continental', 'Desserts & Beverages'];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  const filteredRecipes = useMemo(() => {
    let filtered = recipes.filter(recipe => {
      const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCuisine = selectedCuisine === 'All' || recipe.cuisine === selectedCuisine;
      const matchesDifficulty = selectedDifficulty === 'All' || recipe.difficulty === selectedDifficulty;
      
      return matchesSearch && matchesCuisine && matchesDifficulty;
    });

    // Sort recipes
    if (sortBy === 'latest') {
      filtered = [...filtered].reverse();
    } else if (sortBy === 'rating') {
      filtered = [...filtered].sort((a, b) => 
        parseFloat(getAverageRating(b)) - parseFloat(getAverageRating(a))
      );
    } else if (sortBy === 'popular') {
      filtered = [...filtered].sort((a, b) => 
        (b.ratings?.length || 0) - (a.ratings?.length || 0)
      );
    }

    return filtered;
  }, [recipes, searchTerm, selectedCuisine, selectedDifficulty, sortBy, getAverageRating]);

  return (
    <div className="recipe-list-page">
      <div className="search-section">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search recipes (e.g., Idli, Paneer Butter Masala)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="filters-section">
        <div className="filter-group">
          <Filter size={18} />
          <select value={selectedCuisine} onChange={(e) => setSelectedCuisine(e.target.value)}>
            {cuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>{cuisine}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <select value={selectedDifficulty} onChange={(e) => setSelectedDifficulty(e.target.value)}>
            <option value="All">All Difficulties</option>
            {difficulties.slice(1).map(diff => (
              <option key={diff} value={diff}>{diff}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="latest">Latest</option>
            <option value="rating">Highest Rated</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>
      </div>

      <div className="recipes-grid">
        {filteredRecipes.length === 0 ? (
          <div className="no-results">
            <p>No recipes found. Try adjusting your filters.</p>
          </div>
        ) : (
          filteredRecipes.map(recipe => (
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
          ))
        )}
      </div>
    </div>
  );
};

export default RecipeList;
