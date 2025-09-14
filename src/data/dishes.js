const dishes = [
  {
    "id": 1,
    "name": "Paneer Butter Masala",
    "cuisine": "Indian",
    "type": "Veg",
    "rating": 4.5,
    "ingredients": ["Paneer", "Butter", "Tomato", "Cream", "Spices", "Ginger", "Garlic"],
    "description": "Rich and creamy curry with soft paneer cubes in a spiced tomato and butter sauce.",
    "prepTime": "30 mins"
  },
  {
    "id": 2,
    "name": "Chicken Biryani",
    "cuisine": "Indian",
    "type": "Non-Veg",
    "rating": 4.7,
    "ingredients": ["Chicken", "Basmati Rice", "Yogurt", "Saffron", "Mint", "Coriander", "Spices"],
    "description": "Aromatic basmati rice layered with marinated chicken and slow-cooked with saffron and spices.",
    "prepTime": "60 mins"
  },
  {
    "id": 3,
    "name": "Margherita Pizza",
    "cuisine": "Italian",
    "type": "Veg",
    "rating": 4.2,
    "ingredients": ["Pizza Dough", "Fresh Mozzarella", "San Marzano Tomatoes", "Fresh Basil", "Olive Oil"],
    "description": "Classic Neapolitan pizza with a thin crust, topped with tomato sauce, fresh mozzarella, and basil leaves.",
    "prepTime": "25 mins"
  },
  {
    "id": 4,
    "name": "Grilled Salmon",
    "cuisine": "Continental",
    "type": "Non-Veg",
    "rating": 4.8,
    "ingredients": ["Salmon Fillet", "Lemon", "Dill", "Garlic", "Butter", "Black Pepper"],
    "description": "Perfectly grilled salmon with a crispy skin, served with lemon butter sauce and fresh dill.",
    "prepTime": "20 mins"
  },
  {
    "id": 5,
    "name": "Veggie Burger",
    "cuisine": "American",
    "type": "Veg",
    "rating": 3.9,
    "ingredients": ["Chickpeas", "Quinoa", "Bread Crumbs", "Avocado", "Lettuce", "Tomato", "Special Sauce"],
    "description": "A hearty plant-based burger packed with protein and fresh vegetables, served on a brioche bun.",
    "prepTime": "35 mins"
  },
  {
    "id": 6,
    "name": "Mushroom Risotto",
    "cuisine": "Italian",
    "type": "Veg",
    "rating": 4.6,
    "ingredients": ["Arborio Rice", "Mushrooms", "White Wine", "Parmesan", "Vegetable Stock", "Shallots"],
    "description": "Creamy Italian rice dish cooked slowly with mushrooms, white wine, and parmesan cheese.",
    "prepTime": "45 mins"
  },
  {
    "id": 7,
    "name": "Beef Bulgogi",
    "cuisine": "Korean",
    "type": "Non-Veg",
    "rating": 4.7,
    "ingredients": ["Ribeye Steak", "Soy Sauce", "Pear", "Garlic", "Sesame Oil", "Brown Sugar"],
    "description": "Korean-style grilled marinated beef, thinly sliced and full of sweet and savory flavors.",
    "prepTime": "40 mins (plus marinating)"
  },
  {
    "id": 8,
    "name": "Vegetable Paella",
    "cuisine": "Spanish",
    "type": "Veg",
    "rating": 4.4,
    "ingredients": ["Bomba Rice", "Saffron", "Bell Peppers", "Artichokes", "Green Beans", "Smoked Paprika"],
    "description": "Traditional Spanish rice dish with seasonal vegetables and aromatic saffron.",
    "prepTime": "50 mins"
  },
  {
    "id": 9,
    "name": "Chicken Tikka Masala",
    "cuisine": "Indian",
    "type": "Non-Veg",
    "rating": 4.8,
    "ingredients": ["Chicken Thighs", "Yogurt", "Tomato Sauce", "Ginger", "Garlic", "Cream", "Garam Masala"],
    "description": "Tender pieces of chicken in a rich and creamy tomato-based curry sauce.",
    "prepTime": "55 mins"
  },
  {
    "id": 10,
    "name": "Caprese Salad",
    "cuisine": "Italian",
    "type": "Veg",
    "rating": 4.3,
    "ingredients": ["Fresh Mozzarella", "Tomatoes", "Basil", "Balsamic Glaze", "Olive Oil"],
    "description": "Simple and fresh salad with mozzarella, tomatoes, and basil, drizzled with balsamic glaze.",
    "prepTime": "15 mins"
  },
  {
    "id": 11,
    "name": "Beef Wellington",
    "cuisine": "British",
    "type": "Non-Veg",
    "rating": 4.9,
    "ingredients": ["Beef Tenderloin", "Puff Pastry", "Mushrooms", "Prosciutto", "Dijon Mustard"],
    "description": "Tender beef fillet coated with pâté and duxelles, wrapped in puff pastry and baked to perfection.",
    "prepTime": "90 mins"
  },
  {
    "id": 12,
    "name": "Vegetable Lasagna",
    "cuisine": "Italian",
    "type": "Veg",
    "rating": 4.5,
    "ingredients": ["Lasagna Noodles", "Ricotta", "Spinach", "Zucchini", "Tomato Sauce", "Mozzarella"],
    "description": "Layers of pasta, vegetables, and cheese baked in a rich tomato sauce.",
    "prepTime": "70 mins"
  }
];

export default dishes;
