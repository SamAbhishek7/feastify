import React from 'react';
import { Link } from 'react-router-dom';
import './DishItem.css';

const DishItem = ({ dish }) => {
  const renderRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<span key={i} className="star filled">★</span>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<span key={i} className="star half">★</span>);
      } else {
        stars.push(<span key={i} className="star">★</span>);
      }
    }
    
    return (
      <div className="rating">
        {stars}
        <span className="rating-value">{rating.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <div className={`dish-card ${dish.type === 'Veg' ? 'veg' : 'non-veg'}`}>
      <Link to={`/dish/${dish.id}`} className="dish-link">
        <div className="dish-content">
          <div className="dish-header">
            <h3 className="dish-name">{dish.name}</h3>
            <div className={`dish-type ${dish.type.toLowerCase()}`}>
              {dish.type}
            </div>
          </div>
          <div className="dish-cuisine">{dish.cuisine} Cuisine</div>
          <p className="dish-description">{dish.description}</p>
          <div className="dish-footer">
            {renderRatingStars(dish.rating)}
            <span className="view-ingredients">View Ingredients →</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default DishItem;
