const RouteLinks = {
  Home: "/",
  About: "/about",
  Contacts: "/contacts",
  Products: "/products",
  ProductDetails(productId: string) {
    return "/details/" + productId;
  },
  ProductSearch(sku: string) {
    return "/products?sku=" + sku;
  },
};

export default RouteLinks;
