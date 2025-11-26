import { Link } from "react-router";
import type { Product } from "../types/Product";

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
}

const ProductCard = ({ product, onDelete }: ProductCardProps) => {
  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc muốn xóa sản phẩm "${product.ten}"?`)) {
      onDelete(product.id);
    }
  };

  return (
    <div className="product-card">
      <h3>{product.ten}</h3>
      <p className="category">{product.danhMuc}</p>
      <p className="price">{product.gia.toLocaleString("vi-VN")} đ</p>
      <p className="quantity">Số lượng: {product.soLuong}</p>
      <p className="description">{product.moTa.substring(0, 50)}...</p>
      <div className="card-actions">
        <Link to={`/products/${product.id}`} className="btn btn-view">
          Xem
        </Link>
        <Link to={`/edit/${product.id}`} className="btn btn-edit">
          Sửa
        </Link>
        <button onClick={handleDelete} className="btn btn-delete">
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
