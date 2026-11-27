import CategoryPage from "../components/products/CategoryPage";

export default function MenTshirts(props) {
  return (
    <CategoryPage
      {...props}
      title="Men's T-Shirts"
      eyebrow="THE MENSWEAR EDIT"
      description="Explore everyday essentials and considered silhouettes made for modern everyday wear."
      filter={(product) => ["men", "unisex"].includes(product.gender)}
    />
  );
}
