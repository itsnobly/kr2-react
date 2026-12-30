import { Button, Card } from 'antd';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useFavoriteStore } from '../store/useFavoriteStore';
export default function ProductCard({ data }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const addFavorite = useFavoriteStore((state) => state.addFavorite);
  return (
    <>
      <Link to={`/products/${data.id}`}>
        <Card>
          <img src={data?.images?.[0]} alt={data?.title} />
          <h2>{data?.title}</h2>
          <span>{data?.price}</span>
          <p>{data?.category.name}</p>
        </Card>
      </Link>

      <Button onClick={() => addFavorite(data)}>В избранное</Button>
      <Button onClick={() => addToCart(data)}>В корзину</Button>
    </>
  );
}
