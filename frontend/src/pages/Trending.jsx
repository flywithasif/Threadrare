import CategoryPage from "../components/products/CategoryPage";

export default function Trending(props) {
  return (
    <CategoryPage
      {...props}
      title="Trending Now"
      eyebrow="THE CURRENT EDIT"
      description="Explore the styles currently trending in the THREADRARE collection."
      filter={(product) => product.isTrending === true}
    />
  );
}
