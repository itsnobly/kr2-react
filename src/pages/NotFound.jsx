import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigation = useNavigate();
  return (
    <div>
      <h2>404</h2>
      <Button onClick={() => navigation(-1)}>Назад</Button>
    </div>
  );
}
