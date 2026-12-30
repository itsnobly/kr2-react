import { Form, Input, InputNumber, Button, Select } from 'antd';
import { useNavigate } from 'react-router-dom';

export default function UpdateFormProduct({
  product,
  categories,
  isPending,
  onSubmit,
}) {
  const navigate = useNavigate();

  return (
    <div>
      <Button onClick={() => navigate(-1)}>Назад</Button>
      <Form
        layout="vertical"
        initialValues={{
          title: product.title,
          price: Number(product.price),
          description: product.description,
          categoryId: product.category?.id ?? product.categoryId,
          images: product.images?.[0],
        }}
        onFinish={(values) =>
          onSubmit({
            ...values,
            images: [values.images],
          })
        }>
        <Form.Item label="Изображение" name="images">
          <Input />
        </Form.Item>
        <Form.Item label="Название" name="title">
          <Input />
        </Form.Item>
        <Form.Item label="Цена" name="price">
          <InputNumber />
        </Form.Item>
        <Form.Item label="Описание" name="description">
          <Input.TextArea />
        </Form.Item>
        <Form.Item label="Категория" name="categoryId">
          <Select
            options={categories?.map((category) => ({
              value: category.id,
              label: category.name,
            }))}
          />
        </Form.Item>
        <Button htmlType="submit" type="primary" loading={isPending}>
          Сохранить
        </Button>
      </Form>
    </div>
  );
}
