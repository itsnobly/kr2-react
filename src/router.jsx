import { createBrowserRouter } from 'react-router-dom';

import RootLayouts from './layouts/RootLayouts';
import Catalog from './pages/Catalog';
import AboutProduct from './pages/Product/AboutProduct';
import Favorites from './pages/Favorites/Favorites';
import Cart from './pages/Cart/Cart';
import CreateProduct from './pages/CreateProduct/CreateProduct';
import NotFound from './pages/NotFound';
import UpdateProduct from './pages/UpdateProduct/UpdateProduct';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayouts />,
    children: [
      { index: true, element: <Catalog /> },
      { path: 'products/create', element: <CreateProduct /> },
      { path: 'products/:id', element: <AboutProduct /> },
      { path: '/products/:id/edit', element: <UpdateProduct /> },
      { path: 'favorites', element: <Favorites /> },
      { path: 'cart', element: <Cart /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
