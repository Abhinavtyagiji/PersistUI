/**
 * Utility functions for localStorage operations
 * Handles all CRUD operations with error handling
 */

const STORAGE_KEY = 'persistui_items';

/**
 * Get all items from localStorage
 * @returns {Array} Array of items or empty array if none exist
 */
export const getItems = () => {
  try {
    const items = localStorage.getItem(STORAGE_KEY);
    return items ? JSON.parse(items) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

/**
 * Save items to localStorage
 * @param {Array} items - Array of items to save
 * @returns {boolean} Success status
 */
export const saveItems = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

/**
 * Add a new item to localStorage
 * @param {Object} item - Item object to add
 * @returns {boolean} Success status
 */
export const addItem = (item) => {
  try {
    const items = getItems();
    const newItem = {
      ...item,
      id: Date.now().toString(), // Simple ID generation
      createdAt: new Date().toISOString(),
    };
    items.push(newItem);
    return saveItems(items);
  } catch (error) {
    console.error('Error adding item:', error);
    return false;
  }
};

/**
 * Update an existing item in localStorage
 * @param {string} id - Item ID
 * @param {Object} updatedItem - Updated item data
 * @returns {boolean} Success status
 */
export const updateItem = (id, updatedItem) => {
  try {
    const items = getItems();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return false;
    
    items[index] = {
      ...items[index],
      ...updatedItem,
      updatedAt: new Date().toISOString(),
    };
    return saveItems(items);
  } catch (error) {
    console.error('Error updating item:', error);
    return false;
  }
};

/**
 * Delete an item from localStorage
 * @param {string} id - Item ID to delete
 * @returns {boolean} Success status
 */
export const deleteItem = (id) => {
  try {
    const items = getItems();
    const filteredItems = items.filter((item) => item.id !== id);
    return saveItems(filteredItems);
  } catch (error) {
    console.error('Error deleting item:', error);
    return false;
  }
};

/**
 * Get theme preference from localStorage
 * @returns {string} 'dark' or 'light'
 */
export const getTheme = () => {
  try {
    return localStorage.getItem('persistui_theme') || 'light';
  } catch (error) {
    console.error('Error reading theme:', error);
    return 'light';
  }
};

/**
 * Save theme preference to localStorage
 * @param {string} theme - 'dark' or 'light'
 */
export const saveTheme = (theme) => {
  try {
    localStorage.setItem('persistui_theme', theme);
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

