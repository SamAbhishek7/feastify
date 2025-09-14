import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './DishDetails.css';

const DishDetails = ({ dishes }) => {
  const { id } = useParams();
  const dish = dishes.find(d => d.id === parseInt(id));

  if (!dish) {
    return (
      <div className="dish-not-found">
        <h2>Dish not found</h2>
        <Link to="/" className="back-link">← Back to menu</Link>
      </div>
    );
  }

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
    <div className="dish-details">
      <Link to="/" className="back-link">← Back to menu</Link>
      
      <div className="dish-card">
        <div className="dish-header">
          <h2 className="dish-name">{dish.name}</h2>
          <span className={`dish-type ${dish.type.toLowerCase()}`}>
            {dish.type}
          </span>
        </div>
        
        <div className="dish-cuisine">{dish.cuisine} Cuisine</div>
        
        <div className="dish-rating">
          {renderRatingStars(dish.rating)}
          <span className="rating-count">(based on 24 reviews)</span>
        </div>
        
        <div className="dish-section">
          <h3>Description</h3>
          <p className="dish-description">{dish.description}</p>
        </div>
        
        <div className="dish-section">
          <h3>Ingredients</h3>
          <ul className="ingredients-list">
            {dish.ingredients.map((ingredient, index) => (
              <li key={index} className="ingredient-item">
                <span className="ingredient-bullet">•</span>
                <span className="ingredient-name">{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="dish-nutrition">
          <h3>Nutritional Information</h3>
          <div className="nutrition-facts">
            <div className="nutrition-item">
              <span className="nutrition-value">450</span>
              <span className="nutrition-label">Calories</span>
            </div>
            <div className="nutrition-item">
              <span className="nutrition-value">18g</span>
              <span className="nutrition-label">Protein</span>
            </div>
            <div className="nutrition-item">
              <span className="nutrition-value">45g</span>
              <span className="nutrition-label">Carbs</span>
            </div>
            <div className="nutrition-item">
              <span className="nutrition-value">22g</span>
              <span className="nutrition-label">Fat</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishDetails;
