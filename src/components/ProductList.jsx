import { useDispatch, useSelector } from "react-redux";
import React, { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { plants, categories } from "../data/plants";
import { addToCart, selectCartItems } from "../features/CartSlice";

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const [activeCategory, setActiveCategory] = useState("All Plants");

  const visiblePlants = activeCategory === "All Plants"
    ? plants
    : plants.filter(plant => plant.category === activeCategory);

  const isInCart = id => cartItems.some(item => item.id === id);

  return (
    <main className="page-shell">
      <section className="catalog-intro">
        <span className="eyebrow">FIND YOUR NEW FAVORITE</span>
        <h1>Bring home a little <em>happiness.</em></h1>
        <p>Explore our collection of indoor plants and find the perfect green companion for your space.</p>
      </section>

      <div className="category-tabs" aria-label="Filter plants by category">
        {["All Plants", ...categories].map(category => (
          <button
            className={activeCategory === category ? "category-tab active" : "category-tab"}
            key={category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {categories
        .filter(category => activeCategory === "All Plants" || activeCategory === category)
        .map(category => {
          const categoryPlants = visiblePlants.filter(plant => plant.category === category);
          if (!categoryPlants.length) return null;
          return (
            <section className="plant-category" key={category}>
              <div className="category-title-row">
                <h2>{category}</h2>
                <span>{categoryPlants.length} plants</span>
              </div>
              <div className="plant-grid">
                {categoryPlants.map(plant => {
                  const added = isInCart(plant.id);
                  return (
                    <article className="plant-card" key={plant.id}>
                      <div className="plant-image-wrap">
                        <img src={plant.image} alt={plant.name} loading="lazy"
                          onError={event => { event.currentTarget.src = "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800"; }} />
                        <span className="plant-tag">Indoor favorite</span>
                      </div>
                      <div className="plant-card-content">
                        <h3>{plant.name}</h3>
                        <p>{plant.description}</p>
                        <div className="plant-card-bottom">
                          <strong>₹{plant.price.toLocaleString("en-IN")}</strong>
                          <button
                            className={added ? "add-button added" : "add-button"}
                            onClick={() => dispatch(addToCart(plant))}
                            disabled={added}
                          >
                            {added ? <><Check size={16} /> Added</> : <><ShoppingBag size={16} /> Add to Cart</>}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
    </main>
  );
}