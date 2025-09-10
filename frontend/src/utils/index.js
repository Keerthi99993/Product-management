const routes = {
  Home: '/',
  Products: '/products',
  AddProduct: '/add-product',
  EditProduct: '/edit-product',
};

export function createPageUrl(name) {
  return routes[name] || '/';
}


