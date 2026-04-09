import { createContext, useContext, useState, useEffect } from 'react';
import { initialRecipes } from '../data/recipesData';

const RecipeContext = createContext(null);

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const storedRecipes = localStorage.getItem('recipes');
    if (storedRecipes) {
      setRecipes(JSON.parse(storedRecipes));
    } else {
      setRecipes(initialRecipes);
      localStorage.setItem('recipes', JSON.stringify(initialRecipes));
    }

    const storedBookmarks = localStorage.getItem('bookmarks');
    if (storedBookmarks) {
      setBookmarks(JSON.parse(storedBookmarks));
    }
  }, []);

  const addRecipe = (recipe) => {
    const newRecipe = {
      ...recipe,
      id: Date.now().toString(),
      ratings: [],
      reviews: []
    };
    const updatedRecipes = [...recipes, newRecipe];
    setRecipes(updatedRecipes);
    localStorage.setItem('recipes', JSON.stringify(updatedRecipes));
    return newRecipe.id;
  };

  const updateRecipe = (id, updatedData) => {
    const updatedRecipes = recipes.map(r => 
      r.id === id ? { ...r, ...updatedData } : r
    );
    setRecipes(updatedRecipes);
    localStorage.setItem('recipes', JSON.stringify(updatedRecipes));
  };

  const deleteRecipe = (id) => {
    const updatedRecipes = recipes.filter(r => r.id !== id);
    setRecipes(updatedRecipes);
    localStorage.setItem('recipes', JSON.stringify(updatedRecipes));
  };

  const addRating = (recipeId, userId, rating) => {
    const updatedRecipes = recipes.map(recipe => {
      if (recipe.id === recipeId) {
        const existingRatingIndex = recipe.ratings.findIndex(r => r.userId === userId);
        const newRatings = [...recipe.ratings];
        
        if (existingRatingIndex >= 0) {
          newRatings[existingRatingIndex] = { userId, rating };
        } else {
          newRatings.push({ userId, rating });
        }
        
        return { ...recipe, ratings: newRatings };
      }
      return recipe;
    });
    
    setRecipes(updatedRecipes);
    localStorage.setItem('recipes', JSON.stringify(updatedRecipes));
  };

  const addReview = (recipeId, userId, userName, comment) => {
    const updatedRecipes = recipes.map(recipe => {
      if (recipe.id === recipeId) {
        const newReview = {
          id: Date.now().toString(),
          userId,
          userName,
          comment,
          date: new Date().toISOString()
        };
        return { ...recipe, reviews: [...recipe.reviews, newReview] };
      }
      return recipe;
    });
    
    setRecipes(updatedRecipes);
    localStorage.setItem('recipes', JSON.stringify(updatedRecipes));
  };

  const toggleBookmark = (recipeId, userId) => {
    const bookmarkKey = `${userId}-${recipeId}`;
    const newBookmarks = bookmarks.includes(bookmarkKey)
      ? bookmarks.filter(b => b !== bookmarkKey)
      : [...bookmarks, bookmarkKey];
    
    setBookmarks(newBookmarks);
    localStorage.setItem('bookmarks', JSON.stringify(newBookmarks));
  };

  const isBookmarked = (recipeId, userId) => {
    return bookmarks.includes(`${userId}-${recipeId}`);
  };

  const getAverageRating = (recipe) => {
    if (!recipe.ratings || recipe.ratings.length === 0) return 0;
    const sum = recipe.ratings.reduce((acc, r) => acc + r.rating, 0);
    return (sum / recipe.ratings.length).toFixed(1);
  };

  return (
    <RecipeContext.Provider value={{
      recipes,
      addRecipe,
      updateRecipe,
      deleteRecipe,
      addRating,
      addReview,
      toggleBookmark,
      isBookmarked,
      getAverageRating
    }}>
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipes must be used within RecipeProvider');
  }
  return context;
};
