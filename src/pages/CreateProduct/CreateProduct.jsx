import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { createProduct, getCategories } from '../../api/productsApi';
import { useNavigate } from 'react-router-dom';

import Form from '../../components/CreateFormProduct';
import { Spin } from 'antd';

export default function CreateProduct() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });
  const { mutate, isPending } = useMutation({
    mutationFn: createProduct,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      navigate(`/products/${data.id}`);
    },
  });

  return (
    <div>
      {isPending && <Spin />}
      <Form onSubmit={mutate} categories={categories} />
    </div>
  );
}
