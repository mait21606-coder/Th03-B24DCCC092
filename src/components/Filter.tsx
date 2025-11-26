import { DanhMuc } from "../types/Product";

interface FilterProps {
  selectedCategory: string;
  minPrice: string;
  maxPrice: string;
  onCategoryChange: (category: string) => void;
  onMinPriceChange: (price: string) => void;
  onMaxPriceChange: (price: string) => void;
}

const categories: (DanhMuc | "Tất cả")[] = [
  "Tất cả",
  "Điện tử",
  "Quần áo",
  "Đồ ăn",
  "Sách",
  "Khác",
];

const Filter = ({
  selectedCategory,
  minPrice,
  maxPrice,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
}: FilterProps) => {
  return (
    <div className="filter-container">
      <div className="filter-group">
        <label>Danh mục:</label>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
      <div className="filter-group">
        <label>Giá từ:</label>
        <input
          type="number"
          placeholder="Min"
          value={minPrice}
          onChange={(e) => onMinPriceChange(e.target.value)}
        />
      </div>
      <div className="filter-group">
        <label>Đến:</label>
        <input
          type="number"
          placeholder="Max"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Filter;
