# 🚀 Quick Start Guide

## Getting Your Recipe Platform Running

### Step 1: Start the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Step 2: Explore the Platform

#### 🏠 Home Page
- Beautiful landing page with feature highlights
- Click "Explore Recipes" to browse all recipes
- Click "Get Started" to register

#### 📚 Browse Recipes
- View all recipes in a grid layout
- Use the search bar to find specific recipes (try "Idli" or "Paneer")
- Filter by cuisine type (South Indian, North Indian, Chinese, etc.)
- Filter by difficulty (Easy, Medium, Hard)
- Sort by Latest, Highest Rated, or Most Popular

#### 🔐 Create an Account
1. Click "Register" in the navigation
2. Fill in your name, email, and password
3. You'll be automatically logged in

#### ➕ Add Your First Recipe
1. After logging in, click "Add Recipe"
2. Fill in the recipe details:
   - Title (e.g., "My Special Biryani")
   - Cuisine type
   - Difficulty level
   - Image URL (use any image URL from the web)
   - Description
   - Prep and cook time
   - Video URL (optional - use YouTube embed URL)
   - Ingredients (click "+ Add Ingredient" for more)
   - Instructions (click "+ Add Step" for more)
3. Click "Publish Recipe"

#### 👁️ View Recipe Details
1. Click on any recipe card
2. You'll see:
   - Full recipe image
   - Embedded cooking video (if available)
   - Complete ingredients list
   - Step-by-step instructions
   - Rating system (click stars to rate)
   - Reviews section (add your comments)
   - Bookmark button (save for later)

#### ⭐ Rate & Review
1. Open any recipe
2. Click on the stars to give a rating (1-5)
3. Scroll to reviews section
4. Type your review and click "Post Review"

#### 🔖 Bookmark Recipes
1. Click the bookmark icon on any recipe
2. Access all bookmarked recipes from "Bookmarks" in navigation

#### ✏️ Edit Your Recipes
1. Open a recipe you created
2. Click the edit icon (pencil)
3. Make your changes
4. Click "Update Recipe"

#### 🗑️ Delete Your Recipes
1. Open a recipe you created
2. Click the delete icon (trash)
3. Confirm deletion

## 🎯 Sample Test Flow

### Test User Registration & Recipe Creation
```
1. Register: Name: "John Chef", Email: "john@example.com", Password: "test123"
2. Add Recipe: "Chicken Tikka Masala"
3. Rate existing recipe: Give "Masala Dosa" 5 stars
4. Review: "Amazing recipe! Loved it!"
5. Bookmark: Save "Paneer Butter Masala"
6. View Bookmarks: Check your saved recipes
```

### Test Search & Filter
```
1. Search: Type "Dosa" in search bar
2. Filter: Select "South Indian" cuisine
3. Sort: Choose "Highest Rated"
4. Clear: Select "All" to see all recipes again
```

## 📱 Features to Try

### ✅ Working Features
- [x] User registration and login
- [x] Browse recipes with images
- [x] Search recipes by name
- [x] Filter by cuisine and difficulty
- [x] Sort by latest, rating, popularity
- [x] View recipe details with video
- [x] Add new recipes
- [x] Edit your own recipes
- [x] Delete your own recipes
- [x] Rate recipes (1-5 stars)
- [x] Write reviews
- [x] Bookmark recipes
- [x] View bookmarked recipes
- [x] Responsive design (mobile-friendly)

## 🎨 UI Elements to Notice

### Color Coding
- **Orange badges**: Cuisine type
- **Blue badges**: Difficulty level
- **Green "Easy"**: Easy difficulty
- **Yellow "Medium"**: Medium difficulty
- **Red "Hard"**: Hard difficulty
- **Gold stars**: Ratings

### Interactive Elements
- Hover over recipe cards (they lift up)
- Click stars to rate (they turn gold)
- Bookmark icon fills when saved
- Search updates results in real-time
- Filters apply immediately

## 🔧 Troubleshooting

### Port Already in Use?
```bash
# Kill the process on port 5173
npx kill-port 5173
# Then restart
npm run dev
```

### Clear All Data?
Open browser console (F12) and run:
```javascript
localStorage.clear()
location.reload()
```

### Reset to Default Recipes?
Delete the 'recipes' key from localStorage:
```javascript
localStorage.removeItem('recipes')
location.reload()
```

## 📊 Pre-loaded Data

The app comes with 6 sample recipes:
1. **Masala Dosa** - South Indian, Medium
2. **Paneer Butter Masala** - North Indian, Easy
3. **Chicken Fried Rice** - Chinese, Easy
4. **Pasta Carbonara** - Continental, Medium
5. **Chocolate Lava Cake** - Desserts, Hard
6. **Idli Sambar** - South Indian, Medium

## 🎓 Learning Points

This project demonstrates:
- React functional components with hooks
- Context API for state management
- React Router for navigation
- LocalStorage for data persistence
- Responsive CSS design
- Form handling and validation
- CRUD operations
- Search and filter implementation
- Rating and review systems
- User authentication flow

## 🚀 Next Steps

After exploring the basic features, try:
1. Adding recipes from different cuisines
2. Rating and reviewing multiple recipes
3. Creating a collection of bookmarked recipes
4. Testing the mobile responsive design
5. Exploring the filter combinations

---

Enjoy cooking and sharing! 🍳👨‍🍳👩‍🍳
