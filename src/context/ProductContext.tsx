import { createContext, useContext, useReducer } from "react";
import type { ReactNode } from "react";
import type { Product, ProductState, ProductAction } from "../types/Product";

const initialProducts: Product[] = [
  {
    id: 1,
    ten: "iPhone 15 Pro",
    danhMuc: "Điện tử",
    gia: 25000000,
    soLuong: 10,
    moTa: "Điện thoại thông minh cao cấp với chip A17 Pro",
  },
  {
    id: 2,
    ten: "Áo Thun Nam",
    danhMuc: "Quần áo",
    gia: 150000,
    soLuong: 50,
    moTa: "Áo thun cotton 100% thoáng mát",
  },
  {
    id: 3,
    ten: "Bánh Mì Sandwich",
    danhMuc: "Đồ ăn",
    gia: 25000,
    soLuong: 100,
    moTa: "Bánh mì sandwich thơm ngon",
  },
  {
    id: 4,
    ten: "Sách Lập Trình React",
    danhMuc: "Sách",
    gia: 350000,
    soLuong: 30,
    moTa: "Sách học React từ cơ bản đến nâng cao",
  },
  {
    id: 5,
    ten: "Laptop Dell XPS 15",
    danhMuc: "Điện tử",
    gia: 35000000,
    soLuong: 5,
    moTa: "Laptop cao cấp cho dân văn phòng",
  },
  {
    id: 6,
    ten: "Quần Jean Nam",
    danhMuc: "Quần áo",
    gia: 450000,
    soLuong: 40,
    moTa: "Quần jean chất liệu bền đẹp",
  },
  {
    id: 7,
    ten: "Cơm Gà Xối Mỡ",
    danhMuc: "Đồ ăn",
    gia: 45000,
    soLuong: 80,
    moTa: "Cơm gà thơm ngon đậm đà",
  },
  {
    id: 8,
    ten: "Sách Tiếng Anh Giao Tiếp",
    danhMuc: "Sách",
    gia: 120000,
    soLuong: 60,
    moTa: "Sách học tiếng Anh giao tiếp cơ bản",
  },
  {
    id: 9,
    ten: "Tai Nghe AirPods Pro",
    danhMuc: "Điện tử",
    gia: 5500000,
    soLuong: 15,
    moTa: "Tai nghe không dây chống ồn",
  },
  {
    id: 10,
    ten: "Áo Khoác Nữ",
    danhMuc: "Quần áo",
    gia: 650000,
    soLuong: 25,
    moTa: "Áo khoác thời trang cho nữ",
  },
  {
    id: 11,
    ten: "Pizza Hải Sản",
    danhMuc: "Đồ ăn",
    gia: 150000,
    soLuong: 50,
    moTa: "Pizza hải sản thơm ngon",
  },
  {
    id: 12,
    ten: "Sách Khởi Nghiệp",
    danhMuc: "Sách",
    gia: 200000,
    soLuong: 35,
    moTa: "Sách về khởi nghiệp và kinh doanh",
  },
];

const initialState: ProductState = {
  products: initialProducts,
};

const productReducer = (
  state: ProductState,
  action: ProductAction
): ProductState => {
  switch (action.type) {
    case "ADD_PRODUCT":
      return { products: [...state.products, action.payload] };
    case "UPDATE_PRODUCT":
      return {
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case "DELETE_PRODUCT":
      return {
        products: state.products.filter((p) => p.id !== action.payload),
      };
    case "SET_PRODUCTS":
      return { products: action.payload };
    default:
      return state;
  }
};

interface ProductContextType {
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within ProductProvider");
  }
  return context;
};
