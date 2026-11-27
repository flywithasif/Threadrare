import CategoryPage from "../components/products/CategoryPage";

export default function CustomPrinted(props) {
  return (
    <CategoryPage
      {...props}
      title="Custom Printed"
      eyebrow="MAKE IT YOURS"
      description="Explore customizable T-shirt options and create something personal."
      filter={(product) => product.isCustomizable === true}
    />
  );
}
