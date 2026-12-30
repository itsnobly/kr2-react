import { Form as AntForm, Input, InputNumber, Button, Select } from 'antd';
import { useNavigate } from 'react-router-dom';
export default function CreateFormProduct({ onSubmit, categories }) {
  const navigate = useNavigate();

  return (
    <div>
      <Button onClick={() => navigate(-1)}>Назад</Button>
      <AntForm
        layout="vertical"
        onFinish={(values) =>
          onSubmit({
            ...values,
            images: [values.images],
          })
        }>
        <AntForm.Item
          label="Изображение: пример ссылки"
          name="images"
          initialValue="https://i.imgur.com/example.png">
          <Input />
        </AntForm.Item>
        <AntForm.Item label="Название" name="title">
          <Input />
        </AntForm.Item>

        <AntForm.Item label="Цена" name="price">
          <InputNumber />
        </AntForm.Item>

        <AntForm.Item label="Описание" name="description">
          <Input.TextArea />
        </AntForm.Item>

        <AntForm.Item label="Категория" name="categoryId">
          <Select
            options={categories?.map((category) => ({
              value: category.id,
              label: category.name,
            }))}
          />
        </AntForm.Item>

        <Button htmlType="submit" type="primary">
          Создать
        </Button>
      </AntForm>
    </div>
  );
}
