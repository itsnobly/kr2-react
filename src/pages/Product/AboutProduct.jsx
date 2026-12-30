import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteProduct, getProduct } from '../../api/productsApi';
import { Button } from 'antd';

export default function AboutProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id),
  });

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.removeQueries({ queryKey: ['product', id] });
      navigate('/');
    },
  });

  if (isLoading) return <p>Загрузка...</p>;
  if (isError) return <p>{error.message}</p>;

  return (
    <>
      <Button onClick={() => navigate('/')}>Назад в каталог</Button>

      <div>
        <img src={data.images?.[0]} alt={data.title} />
        <div>
          <h1>{data.title}</h1>
          <p>{data.description}</p>
        </div>
        <p>{data.category.name}</p>
        <span>{data.price}$</span>
      </div>
      <Button danger loading={isPending} onClick={() => mutate(id)}>
        Удалить
      </Button>
      <Link to={`/products/${data.id}/edit`}>Изменить</Link>
    </>
  );
}
