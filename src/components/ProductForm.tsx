import { useState } from "react";
import { useNavigate } from "react-router";
import type { Product, DanhMuc } from "../types/Product";

interface ProductFormProps {
  product?: Product;
  onSubmit: (product: Product) => void;
}

interface FormErrors {
  ten?: string;
  gia?: string;
  soLuong?: string;
  danhMuc?: string;
}

const categories: DanhMuc[] = ["Điện tử", "Quần áo", "Đồ ăn", "Sách", "Khác"];

const ProductForm = ({ product, onSubmit }: ProductFormProps) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    ten: product?.ten || "",
    danhMuc: product?.danhMuc || ("" as DanhMuc),
    gia: product?.gia?.toString() || "",
    soLuong: product?.soLuong?.toString() || "",
    moTa: product?.moTa || "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.ten.trim()) {
      newErrors.ten = "Tên sản phẩm là bắt buộc";
    } else if (formData.ten.trim().length < 3) {
      newErrors.ten = "Tên sản phẩm phải có ít nhất 3 ký tự";
    }

    if (!formData.danhMuc) {
      newErrors.danhMuc = "Vui lòng chọn danh mục";
    }

    if (!formData.gia) {
      newErrors.gia = "Giá là bắt buộc";
    } else if (Number(formData.gia) <= 0) {
      newErrors.gia = "Giá phải là số dương";
    }

    if (!formData.soLuong) {
      newErrors.soLuong = "Số lượng là bắt buộc";
    } else if (
      !Number.isInteger(Number(formData.soLuong)) ||
      Number(formData.soLuong) <= 0
    ) {
      newErrors.soLuong = "Số lượng phải là số nguyên dương";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const productData: Product = {
        id: product?.id || Date.now(),
        ten: formData.ten.trim(),
        danhMuc: formData.danhMuc,
        gia: Number(formData.gia),
        soLuong: Number(formData.soLuong),
        moTa: formData.moTa.trim(),
      };
      onSubmit(productData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="form-group">
        <label>Tên sản phẩm *</label>
        <input
          type="text"
          value={formData.ten}
          onChange={(e) => setFormData({ ...formData, ten: e.target.value })}
          className={errors.ten ? "error" : ""}
        />
        {errors.ten && <span className="error-message">{errors.ten}</span>}
      </div>

      <div className="form-group">
        <label>Danh mục *</label>
        <select
          value={formData.danhMuc}
          onChange={(e) =>
            setFormData({ ...formData, danhMuc: e.target.value as DanhMuc })
          }
          className={errors.danhMuc ? "error" : ""}
        >
          <option value="">-- Chọn danh mục --</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.danhMuc && (
          <span className="error-message">{errors.danhMuc}</span>
        )}
      </div>

      <div className="form-group">
        <label>Giá *</label>
        <input
          type="number"
          value={formData.gia}
          onChange={(e) => setFormData({ ...formData, gia: e.target.value })}
          className={errors.gia ? "error" : ""}
        />
        {errors.gia && <span className="error-message">{errors.gia}</span>}
      </div>

      <div className="form-group">
        <label>Số lượng *</label>
        <input
          type="number"
          value={formData.soLuong}
          onChange={(e) =>
            setFormData({ ...formData, soLuong: e.target.value })
          }
          className={errors.soLuong ? "error" : ""}
        />
        {errors.soLuong && (
          <span className="error-message">{errors.soLuong}</span>
        )}
      </div>

      <div className="form-group">
        <label>Mô tả</label>
        <textarea
          value={formData.moTa}
          onChange={(e) => setFormData({ ...formData, moTa: e.target.value })}
          rows={4}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {product ? "Cập nhật" : "Thêm mới"}
        </button>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="btn btn-secondary"
        >
          Hủy
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
