import { useQuery } from '@tanstack/react-query';
import { getAllProducts, getFilteredProducts } from '../api/productsApi';
import { Pagination, Input, Select } from 'antd';
import ProductCard from '../components/ProductCard';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const title = searchParams.get('title') || '';
  const [search, setSearch] = useState(title);
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const limit = 12;

  const { data, isError, error } = useQuery({
    queryKey: ['products', page, title],
    queryFn: () =>
      title
        ? getFilteredProducts({ title })
        : getAllProducts((page - 1) * limit, limit),
  });

  if (isError) return <p>{error.message}</p>;

  const items = Array.isArray(data) ? data : (data?.products ?? []);

  const sortedData = [...items].sort((a, b) => {
    if (sort === 'cheap') return a.price - b.price;
    if (sort === 'expensive') return b.price - a.price;
    return 0;
  });

  const total =
    items.length < limit ? (page - 1) * limit + items.length : page * limit + 1;

  return (
    <>
      <div>
        <Input
          placeholder="поиск товаров"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSearchParams({ title: e.target.value });
            setPage(1);
          }}
        />
        <Select
          placeholder="Сортировка"
          onChange={(value) => setSort(value)}
          options={[
            { value: 'all', label: 'Все' },
            { value: 'cheap', label: 'Сначала дешевле' },
            { value: 'expensive', label: 'Сначала дороже' },
          ]}
        />
      </div>
      <div>
        <h1>Каталог товаров</h1>
        {sortedData.map((i) => (
          <ProductCard key={i.id} data={i} />
        ))}
      </div>

      <Pagination
        current={page}
        pageSize={limit}
        total={total}
        onChange={(value) => setPage(value)}
      />
    </>
  );
}
