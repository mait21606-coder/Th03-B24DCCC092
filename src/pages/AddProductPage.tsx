import { useNavigate } from "react-router";
import { useProducts } from "../context/ProductContext";
import ProductForm from "../components/ProductForm";
import type { Product } from "../types/Product";

const AddProductPage = () => {
  const navigate = useNavigate();
  const { dispatch } = useProducts();

  const handleSubmit = (product: Product) => {
    dispatch({ type: "ADD_PRODUCT", payload: product });
    navigate("/");
  };

  return (
    <div className="form-page">
      <h1>Thêm Sản Phẩm Mới</h1>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddProductPage;
