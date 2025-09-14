import React from 'react';
import { Link } from 'react-router-dom';
import DishItem from '../DishItem/DishItem';
import './MenuList.css';

const MenuList = ({ dishes }) => {
  if (dishes.length === 0) {
    return <div className="no-dishes">No dishes found matching your criteria.</div>;
  }

  return (
    <div className="menu-list">
      {dishes.map(dish => (
        <Link to={`/dish/${dish.id}`} key={dish.id} className="dish-link">
          <DishItem dish={dish} />
        </Link>
      ))}
    </div>
  );
};

export default MenuList;
