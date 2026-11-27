import CategoryPage from "../components/products/CategoryPage";

export default function PrintedTshirts(props) {
  return (
    <CategoryPage
      {...props}
      title="Printed T-Shirts"
      eyebrow="GRAPHIC STORIES"
      description="Explore graphic expressions, distinctive artwork and statement printed styles."
      filter={(product) => product.productType === "printed"}
    />
  );
}
