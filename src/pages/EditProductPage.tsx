import { useParams, useNavigate, Link } from "react-router";
import { useProducts } from "../context/ProductContext";
import ProductForm from "../components/ProductForm";
import type { Product } from "../types/Product";

const EditProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useProducts();

  const product = state.products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="form-page">
        <h2>Không tìm thấy sản phẩm</h2>
        <Link to="/" className="btn btn-primary">
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const handleSubmit = (updatedProduct: Product) => {
    dispatch({ type: "UPDATE_PRODUCT", payload: updatedProduct });
    navigate("/");
  };

  return (
    <div className="form-page">
      <h1>Chỉnh Sửa Sản Phẩm</h1>
      <ProductForm product={product} onSubmit={handleSubmit} />
    </div>
  );
};

export default EditProductPage;
