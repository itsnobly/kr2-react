import { useCartStore } from '../../store/useCartStore';

export default function Cart() {
  const cart = useCartStore((state) => state.cart);

  return (
    <div>
      <h1>Корзина</h1>

      {cart.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>Цена: {item.price}$</p>
          <p>Количество: {item.qty}</p>
        </div>
      ))}
    </div>
  );
}
