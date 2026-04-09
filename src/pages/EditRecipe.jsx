import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRecipes } from '../context/RecipeContext';
import { Edit } from 'lucide-react';

const EditRecipe = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { recipes, updateRecipe } = useRecipes();
  const navigate = useNavigate();
  const recipe = recipes.find(r => r.id === id);

  const [formData, setFormData] = useState({
    title: '',
    cuisine: 'South Indian',
    image: '',
    description: '',
    difficulty: 'Easy',
    prepTime: '',
    cookTime: '',
    ingredients: [''],
    instructions: [''],
    videoUrl: ''
  });

  useEffect(() => {
    if (recipe) {
      if (!user || recipe.authorId !== user.id) {
        navigate('/recipes');
        return;
      }
      setFormData({
        title: recipe.title,
        cuisine: recipe.cuisine,
        image: recipe.image,
        description: recipe.description,
        difficulty: recipe.difficulty,
        prepTime: recipe.prepTime.toString(),
        cookTime: recipe.cookTime.toString(),
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        videoUrl: recipe.videoUrl || ''
      });
    }
  }, [recipe, user, navigate]);

  if (!recipe) {
    return <div className="container"><p>Recipe not found</p></div>;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (index, value, field) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({ ...formData, [field]: newArray });
  };

  const addArrayField = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const removeArrayField = (index, field) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const updatedRecipe = {
      ...formData,
      prepTime: parseInt(formData.prepTime),
      cookTime: parseInt(formData.cookTime),
      ingredients: formData.ingredients.filter(i => i.trim()),
      instructions: formData.instructions.filter(i => i.trim())
    };

    updateRecipe(id, updatedRecipe);
    navigate(`/recipe/${id}`);
  };

  return (
    <div className="add-recipe-page">
      <div className="form-header">
        <Edit size={32} />
        <h1>Edit Recipe</h1>
      </div>

      <form onSubmit={handleSubmit} className="recipe-form">
        <div className="form-group">
          <label>Recipe Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Cuisine *</label>
            <select name="cuisine" value={formData.cuisine} onChange={handleChange}>
              <option>South Indian</option>
              <option>North Indian</option>
              <option>Chinese</option>
              <option>Continental</option>
              <option>Desserts & Beverages</option>
            </select>
          </div>

          <div className="form-group">
            <label>Difficulty *</label>
            <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Image URL *</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Prep Time (minutes) *</label>
            <input
              type="number"
              name="prepTime"
              value={formData.prepTime}
              onChange={handleChange}
              required
              min="1"
            />
          </div>

          <div className="form-group">
            <label>Cook Time (minutes) *</label>
            <input
              type="number"
              name="cookTime"
              value={formData.cookTime}
              onChange={handleChange}
              required
              min="1"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Video URL (YouTube embed)</label>
          <input
            type="url"
            name="videoUrl"
            value={formData.videoUrl}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Ingredients *</label>
          {formData.ingredients.map((ingredient, index) => (
            <div key={index} className="array-input">
              <input
                type="text"
                value={ingredient}
                onChange={(e) => handleArrayChange(index, e.target.value, 'ingredients')}
              />
              {formData.ingredients.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeArrayField(index, 'ingredients')}
                  className="btn-remove"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => addArrayField('ingredients')}
            className="btn-add"
          >
            + Add Ingredient
          </button>
        </div>

        <div className="form-group">
          <label>Instructions *</label>
          {formData.instructions.map((instruction, index) => (
            <div key={index} className="array-input">
              <textarea
                value={instruction}
                onChange={(e) => handleArrayChange(index, e.target.value, 'instructions')}
                rows="2"
              />
              {formData.instructions.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeArrayField(index, 'instructions')}
                  className="btn-remove"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => addArrayField('instructions')}
            className="btn-add"
          >
            + Add Step
          </button>
        </div>

        <button type="submit" className="btn-primary btn-large">
          Update Recipe
        </button>
      </form>
    </div>
  );
};

export default EditRecipe;
