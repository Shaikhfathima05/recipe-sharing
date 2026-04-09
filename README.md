# 🍳 Recipe Sharing Platform

A modern, full-stack Recipe Sharing Platform built with React, featuring user authentication, recipe management, ratings, reviews, and bookmarking capabilities.

## ✨ Features

### 🌐 Core Features
- **Multiple Cuisines**: Browse recipes from South Indian, North Indian, Chinese, Continental, and Desserts & Beverages
- **Powerful Search**: Search recipes by title or description (e.g., "Idli", "Paneer Butter Masala")
- **Advanced Filtering**: Filter by cuisine type, difficulty level, and cooking time
- **Smart Sorting**: Sort recipes by latest, highest rated, or most popular

### 📖 Recipe Details
- Embedded cooking videos (YouTube)
- Complete ingredients list
- Step-by-step cooking instructions
- Preparation & cooking time
- Difficulty level (Easy/Medium/Hard)
- Star ratings and average rating display
- User reviews and comments section

### 👤 User Features
- **Authentication**: Secure login and registration system
- **Recipe Management**: Add, edit, and delete your own recipes
- **Bookmarks**: Save favorite recipes for quick access
- **Ratings**: Give 5-star ratings to recipes
- **Reviews**: Share your cooking experience with comments

### 🎨 UI/UX
- Clean, modern interface with responsive design
- Intuitive navigation with visual feedback
- Mobile-friendly layout
- Beautiful recipe cards with images
- Smooth transitions and hover effects

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd recipe-sharing
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📱 Usage

### For Users
1. **Browse Recipes**: Visit the home page and click "Explore Recipes"
2. **Search**: Use the search bar to find specific recipes
3. **Filter**: Apply filters for cuisine, difficulty, or sort preferences
4. **View Details**: Click on any recipe card to see full details
5. **Register/Login**: Create an account to unlock all features

### For Registered Users
1. **Add Recipe**: Click "Add Recipe" in the navigation
2. **Rate & Review**: Give ratings and write reviews on recipe pages
3. **Bookmark**: Save recipes by clicking the bookmark icon
4. **Manage**: Edit or delete your own recipes
5. **View Bookmarks**: Access all saved recipes from "Bookmarks" page

## 🏗️ Project Structure

```
recipe-sharing/
├── src/
│   ├── components/
│   │   └── Navbar.jsx          # Navigation component
│   ├── context/
│   │   ├── AuthContext.jsx     # Authentication state management
│   │   └── RecipeContext.jsx   # Recipe state management
│   ├── data/
│   │   └── recipesData.js      # Initial recipe data
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── RecipeList.jsx      # Recipe browsing with filters
│   │   ├── RecipeDetail.jsx    # Individual recipe page
│   │   ├── Login.jsx           # User login
│   │   ├── Register.jsx        # User registration
│   │   ├── AddRecipe.jsx       # Add new recipe
│   │   ├── EditRecipe.jsx      # Edit existing recipe
│   │   └── Bookmarks.jsx       # Saved recipes
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Application styles
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── package.json
└── README.md
```

## 🛠️ Technologies Used

- **Frontend**: React 19
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Styling**: CSS3 with custom properties
- **Build Tool**: Vite
- **State Management**: React Context API
- **Storage**: LocalStorage for data persistence

## 🎯 Key Features Explained

### Authentication System
- User registration with validation
- Secure login system
- Session persistence using localStorage
- Protected routes for authenticated users

### Recipe Management
- CRUD operations for recipes
- Image URL support
- YouTube video embedding
- Dynamic ingredient and instruction lists

### Rating & Review System
- 5-star rating with visual feedback
- Average rating calculation
- User reviews with timestamps
- One rating per user per recipe

### Filter & Search
- Real-time search across title and description
- Multiple filter combinations
- Sort by latest, rating, or popularity
- Responsive filter UI

### Bookmark System
- Toggle bookmark functionality
- Persistent bookmark storage
- Dedicated bookmarks page
- Visual bookmark indicators

## 📝 Sample Recipes Included

The app comes pre-loaded with 6 sample recipes:
1. Masala Dosa (South Indian)
2. Paneer Butter Masala (North Indian)
3. Chicken Fried Rice (Chinese)
4. Pasta Carbonara (Continental)
5. Chocolate Lava Cake (Desserts & Beverages)
6. Idli Sambar (South Indian)

## 🔒 Data Storage

All data is stored in the browser's localStorage:
- User accounts
- Recipes
- Ratings
- Reviews
- Bookmarks

## 🎨 Color Scheme

- Primary: #ff6b35 (Orange)
- Secondary: #004e89 (Blue)
- Success: #2ecc71 (Green)
- Warning: #f39c12 (Yellow)
- Danger: #e74c3c (Red)

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🚀 Future Enhancements

- Backend API integration
- Image upload functionality
- Social sharing features
- Recipe collections/categories
- Nutritional information
- Print recipe feature
- Advanced search with ingredients
- User profiles with avatars
- Recipe recommendations

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

---

Built with ❤️ using React and Vite
