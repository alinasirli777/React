import "./Shelf.css";
import type { Product } from "./App";

type ShelfProps = {
  title: string;
  items: Product[];
};

function Shelf({ title, items }: ShelfProps) {
  if (items.length === 0) {
    return (
      <section className="shelf">
        <h2>{title}</h2>
        <p>В этой категории пока нет товаров</p>
      </section>
    );
  }
  return (
    <section className="shelf">
      <h2>{title}</h2>
      <ul className="shelf-list">
        {items.map((item) => {
          const isOutOfStock = item.stock <= 0;
          return (
            <li
              key={item.id}
              className={
                isOutOfStock ? "product-card out-of-stock" : "product-card"
              }
            >
              <div className="product-image">
                <span className="product-category-badge">{item.category}</span>
                <img
                  src={item.image}
                  alt={item.title}
                  className="product-photo"
                />
              </div>

              <div className="product-body">
                <div className="product-price">{item.price} $</div>
                <div className="product-title">{item.title}</div>

                <div className={isOutOfStock ? "stock-out" : "stock-in"}>
                  {isOutOfStock
                    ? "● Нет в наличии"
                    : `● В наличии: ${item.stock} шт.`}
                </div>
                <button className="buy-btn" disabled={isOutOfStock}>
                  {isOutOfStock ? "Нет в наличии" : "В корзину"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Shelf;
