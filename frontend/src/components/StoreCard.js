import Rating from "./Rating";

export default function StoreCard({ store }) {
  return (
    <div>
      <h4>{store.name}</h4>
      <p>{store.address}</p>
      <p>Overall Rating: {store.avgRating}</p>
      <Rating storeId={store.id} userRating={store.userRating} />
    </div>
  );
}
