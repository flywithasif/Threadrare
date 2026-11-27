import CategoryPage from "../components/products/CategoryPage";

export default function BulkPrinted(props) {
  return (
    <CategoryPage
      {...props}
      title="Bulk Printed T-Shirts"
      eyebrow="MADE FOR YOUR TEAM"
      description="Explore bulk printing options for teams, events, businesses and groups."
      filter={(product) => product.isBulkEligible === true}
    />
  );
}
