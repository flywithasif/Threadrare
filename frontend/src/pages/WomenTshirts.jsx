import CategoryPage from "../components/products/CategoryPage";

export default function WomenTshirts(props) {
  return (
    <CategoryPage
      {...props}
      title="Women's T-Shirts"
      eyebrow="THE WOMENSWEAR EDIT"
      description="Discover versatile essentials and contemporary silhouettes for everyday styling."
      filter={(product) => ["women", "unisex"].includes(product.gender)}
    />
  );
}
