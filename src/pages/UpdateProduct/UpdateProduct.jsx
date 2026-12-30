import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getCategories,
  getProduct,
  updateProduct,
} from '../../api/productsApi';
import UpdateFormProduct from '../../components/UpdateFormProduct';

export default function UpdateProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id),
  });

  const { data: category } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (payload) => updateProduct(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', id] });
      navigate(`/products/${id}`);
    },
  });

  if (isLoading) return <p>Загрузка...</p>;

  return (
    <UpdateFormProduct
      product={data}
      categories={category}
      isPending={isPending}
      onSubmit={mutate}
    />
  );
}
