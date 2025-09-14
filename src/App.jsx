import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import MenuList from './components/MenuList/MenuList';
import Filter from './components/Filter/Filter';
import SearchBar from './components/SearchBar/SearchBar';
import DishDetails from './components/DishDetails/DishDetails';
import dishesData from './data/dishes';

function App() {
  const [dishes, setDishes] = useState(dishesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    type: 'all',
    highRating: false
  });

  // Filter dishes based on search term and filters
  useEffect(() => {
    let filteredDishes = [...dishesData];

    // Apply search filter
    if (searchTerm) {
      filteredDishes = filteredDishes.filter(dish =>
        dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dish.cuisine.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dish.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply type filter
    if (filters.type !== 'all') {
      filteredDishes = filteredDishes.filter(dish => dish.type === filters.type);
    }

    // Apply rating filter
    if (filters.highRating) {
      filteredDishes = filteredDishes.filter(dish => dish.rating >= 4);
    }

    setDishes(filteredDishes);
  }, [searchTerm, filters]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      ...newFilters
    }));
  };

  return (
    <div className="app">
        <header className="app-header">
          <Link to="/" className="app-title">
            <h1>Feastify</h1>
          </Link>
        </header>
        
        <main className="app-main">
          <Routes>
            <Route path="/" element={
              <>
                <div className="filters-container">
                  <SearchBar onSearch={handleSearch} />
                  <Filter onFilterChange={handleFilterChange} activeFilters={filters} />
                </div>
                <MenuList dishes={dishes} />
              </>
            } />
            <Route path="/dish/:id" element={<DishDetails dishes={dishesData} />} />
          </Routes>
        </main>
        
        <footer className="app-footer">
          <p>© {new Date().getFullYear()} Feastify - Discover Delicious Dishes</p>
        </footer>
      </div>
  );
}

export default App;
