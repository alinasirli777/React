import "./App.css";
import Shelf from "./Shelf";

export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  stock: number;
  image: string;
};

const products: Product[] = [
  { id: 1, title: "Наушники", price: 120, category: "техника", stock: 4, image: "/images/headphones.jpg"},
  { id: 2, title: "Клавиатура", price: 85, category: "техника", stock: 3, image: "/images/keyboard.jpg"},
  { id: 3, title: "Мышь", price: 45, category: "техника", stock: 6, image: "/images/mouse.jpg"},
  { id: 4, title: "Чистый код", price: 30, category: "книги", stock: 2, image: "/images/clean-code.jpg"},
  { id: 5, title: "Грокаем алгоритмы", price: 25, category: "книги", stock: 0, image: "/images/algorithms.jpg"},
];

function App() {
  const techItems = products.filter((item) => item.category === "техника");
  const books = products.filter((item) => item.category === "книги");
  return (
    <div className="app">
      <h1>Магазин</h1>
      <Shelf items={techItems} title="Техника"/>
      <Shelf items={books} title="Книги"/>
    </div>
  );
}

export default App;
