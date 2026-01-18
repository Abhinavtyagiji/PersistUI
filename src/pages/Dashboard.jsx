import { useState, useEffect } from 'react';
import { Plus, Search, Filter, SortAsc, SortDesc } from 'lucide-react';
import ItemCard from '../components/ItemCard';
import ItemForm from '../components/ItemForm';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import {
  getItems,
  addItem,
  updateItem,
  deleteItem,
} from '../utils/localStorage';

/**
 * Dashboard Page Component
 * Main page with CRUD functionality and search/filter/sort
 */
const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest', 'oldest', 'title'

  // Load items from localStorage on mount
  useEffect(() => {
    loadItems();
  }, []);

  // Filter and sort items when search, filter, or sort changes
  useEffect(() => {
    let result = [...items];

    // Apply search filter
    if (searchQuery.trim()) {
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    if (filterCategory) {
      result = result.filter((item) => item.category === filterCategory);
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortOrder) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    setFilteredItems(result);
  }, [items, searchQuery, filterCategory, sortOrder]);

  const loadItems = () => {
    const loadedItems = getItems();
    setItems(loadedItems);
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSubmit = (formData) => {
    if (editingItem) {
      // Update existing item
      const success = updateItem(editingItem.id, formData);
      if (success) {
        loadItems();
        setIsModalOpen(false);
        setEditingItem(null);
        showToast('Item updated successfully!', 'success');
      } else {
        showToast('Failed to update item', 'error');
      }
    } else {
      // Add new item
      const success = addItem(formData);
      if (success) {
        loadItems();
        setIsModalOpen(false);
        showToast('Item added successfully!', 'success');
      } else {
        showToast('Failed to add item', 'error');
      }
    }
  };

  const handleDeleteItem = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      const success = deleteItem(id);
      if (success) {
        loadItems();
        showToast('Item deleted successfully!', 'success');
      } else {
        showToast('Failed to delete item', 'error');
      }
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  // Get unique categories for filter
  const categories = [...new Set(items.map((item) => item.category).filter(Boolean))];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-0">
              Task Dashboard
            </h1>
            <button
              onClick={handleAddItem}
              className="flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md hover:shadow-lg transition-all font-medium"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add New Item
            </button>
          </div>

          {/* Search, Filter, and Sort Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white appearance-none"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="relative">
              <button
                onClick={() => {
                  setSortOrder(
                    sortOrder === 'newest'
                      ? 'oldest'
                      : sortOrder === 'oldest'
                      ? 'title'
                      : 'newest'
                  );
                }}
                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors dark:bg-gray-700 dark:text-white"
              >
                {sortOrder === 'newest' && (
                  <>
                    <SortDesc className="w-5 h-5 mr-2" />
                    Newest First
                  </>
                )}
                {sortOrder === 'oldest' && (
                  <>
                    <SortAsc className="w-5 h-5 mr-2" />
                    Oldest First
                  </>
                )}
                {sortOrder === 'title' && (
                  <>
                    <SortAsc className="w-5 h-5 mr-2" />
                    Sort by Title
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing {filteredItems.length} of {items.length} items
          </div>
        </div>

        {/* Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onEdit={handleEditItem}
                onDelete={handleDeleteItem}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-12 max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {items.length === 0
                  ? 'No items yet'
                  : 'No items match your search'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {items.length === 0
                  ? 'Get started by adding your first item!'
                  : 'Try adjusting your search or filter criteria.'}
              </p>
              {items.length === 0 && (
                <button
                  onClick={handleAddItem}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
                >
                  Add Your First Item
                </button>
              )}
            </div>
          </div>
        )}

        {/* Modal for Add/Edit */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingItem(null);
          }}
          title={editingItem ? 'Edit Item' : 'Add New Item'}
        >
          <ItemForm
            item={editingItem}
            onSubmit={handleSubmit}
            onCancel={() => {
              setIsModalOpen(false);
              setEditingItem(null);
            }}
          />
        </Modal>

        {/* Toast Notification */}
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={closeToast}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;

