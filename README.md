# PersistUI - Task Management App

A modern, fully functional React.js frontend application with localStorage persistence. Built with React, Tailwind CSS, and no backend dependencies.

## 🚀 Features

- **Full CRUD Operations**: Create, Read, Update, and Delete items
- **localStorage Persistence**: All data is stored locally in your browser
- **Search & Filter**: Find items quickly with search and category filtering
- **Sorting**: Sort items by date (newest/oldest) or alphabetically
- **Dark/Light Theme**: Toggle between themes with preference saved in localStorage
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Modern UI/UX**: Clean, professional interface with smooth animations
- **Toast Notifications**: User-friendly feedback for all actions
- **Form Validation**: Input validation with error messages
- **Empty States**: Helpful UI when no data exists

## 🛠️ Tech Stack

- **React.js** (v18.2.0) - Functional components with Hooks
- **React Router** (v6.20.0) - Client-side routing
- **Tailwind CSS** (v3.3.6) - Utility-first CSS framework
- **Vite** (v5.0.8) - Fast build tool and dev server
- **lucide-react** (v0.294.0) - Beautiful icon library
- **localStorage** - Browser storage API for data persistence

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd PersistUI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🏗️ Project Structure

```
src/
 ├── components/
 │    ├── Navbar.jsx          # Navigation bar with theme toggle
 │    ├── ItemCard.jsx        # Card component for displaying items
 │    ├── ItemForm.jsx        # Form component for add/edit
 │    ├── Modal.jsx           # Reusable modal component
 │    └── Toast.jsx           # Toast notification component
 ├── pages/
 │    ├── Home.jsx            # Landing page with hero section
 │    └── Dashboard.jsx       # Main dashboard with CRUD operations
 ├── utils/
 │    └── localStorage.js     # localStorage utility functions
 ├── App.jsx                  # Main app component with routing
 ├── main.jsx                 # Entry point
 ├── index.css                # Global styles and Tailwind imports
 └── App.css                  # App-specific styles
```

## 🎯 Usage

### Adding Items
1. Click "Add New Item" button on the Dashboard
2. Fill in the form (Title is required)
3. Click "Add Item" to save

### Editing Items
1. Click "Edit" button on any item card
2. Modify the fields
3. Click "Update Item" to save changes

### Deleting Items
1. Click "Delete" button on any item card
2. Confirm the deletion in the popup

### Searching & Filtering
- Use the search bar to find items by title or description
- Select a category from the filter dropdown
- Use the sort button to change sorting order

### Theme Toggle
- Click the moon/sun icon in the navbar to switch themes
- Your preference is saved automatically

## 🔧 Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## 📝 Key Features Explained

### localStorage Persistence
All data is automatically saved to and loaded from localStorage. Data persists across page refreshes and browser sessions.

### State Management
Uses React's built-in `useState` and `useEffect` hooks for state management. No external state management library required.

### Responsive Design
Built with mobile-first approach using Tailwind CSS. Fully responsive across all device sizes.

### Error Handling
- Form validation with error messages
- Try-catch blocks in localStorage operations
- User-friendly error notifications

## 🎨 Customization

### Adding New Fields
1. Update the form in `ItemForm.jsx`
2. Update the `addItem` and `updateItem` functions in `localStorage.js`
3. Update `ItemCard.jsx` to display new fields

### Changing Colors
Modify Tailwind classes throughout components or update `tailwind.config.js` for global theme changes.

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

**Built with ❤️ using React.js**

