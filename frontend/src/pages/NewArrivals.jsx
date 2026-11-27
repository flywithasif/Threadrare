import CategoryPage from "../components/products/CategoryPage";

export default function NewArrivals(props) {
  return (
    <CategoryPage
      {...props}
      title="New Arrivals"
      eyebrow="JUST LANDED"
      description="Discover the latest additions to the THREADRARE collection."
      filter={(product) => product.isNewArrival === true}
    />
  );
}
