import { useFavoriteStore } from '../../store/useFavoriteStore';

export default function Favorites() {
  const favorites = useFavoriteStore((state) => state.favorites);

  return (
    <div>
      <h1>Избранное</h1>

      {favorites.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.price}$</p>
        </div>
      ))}
    </div>
  );
}
