import { useParams, useNavigate, Link } from "react-router";
import { useProducts } from "../context/ProductContext";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useProducts();

  const product = state.products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="detail-page">
        <h2>Không tìm thấy sản phẩm</h2>
        <Link to="/" className="btn btn-primary">
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc muốn xóa sản phẩm "${product.ten}"?`)) {
      dispatch({ type: "DELETE_PRODUCT", payload: product.id });
      navigate("/");
    }
  };

  return (
    <div className="detail-page">
      <div className="detail-header">
        <h1>Chi Tiết Sản Phẩm</h1>
        <Link to="/" className="btn btn-secondary">
          ← Quay lại
        </Link>
      </div>

      <div className="detail-content">
        <div className="detail-info">
          <div className="info-row">
            <span className="label">ID:</span>
            <span className="value">{product.id}</span>
          </div>
          <div className="info-row">
            <span className="label">Tên sản phẩm:</span>
            <span className="value">{product.ten}</span>
          </div>
          <div className="info-row">
            <span className="label">Danh mục:</span>
            <span className="value category-badge">{product.danhMuc}</span>
          </div>
          <div className="info-row">
            <span className="label">Giá:</span>
            <span className="value price-large">
              {product.gia.toLocaleString("vi-VN")} đ
            </span>
          </div>
          <div className="info-row">
            <span className="label">Số lượng:</span>
            <span className="value">{product.soLuong}</span>
          </div>
          <div className="info-row">
            <span className="label">Mô tả:</span>
            <span className="value">{product.moTa}</span>
          </div>
        </div>

        <div className="detail-actions">
          <Link to={`/edit/${product.id}`} className="btn btn-edit">
            Chỉnh sửa
          </Link>
          <button onClick={handleDelete} className="btn btn-delete">
            Xóa sản phẩm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
