import apiClient from "@/services/api-clients/api-client";
import { CanceledError } from "axios";

export interface ProductModel {
  id: string;
  title: string;
  brand: string;
  price: number;
  imageUrl: string | null;
}

export interface ProductDetailsModel {
  id: string;
  brand: string;
  sku: string;
  description: string;
  weight: string;
  price: number;
  imageUrl: string | null;
}

const getProducts = (
  from: number,
  limit: number,
  brands: string[],
  categories: string[],
  sku: string | null,
  onResponse: (res: ProductModel[]) => void
) => {
  const controller = new AbortController();

  let query = "/products?from=" + from + "&limit=" + limit;
  if (sku) {
    query = query + "&sku=" + sku;
  }
  if (brands.length > 0) {
    query = query + "&brands=" + brands.join(",");
  }
  if (categories.length > 0) {
    query = query + "&categories=" + categories.join(",");
  }

  apiClient
    .get(query, { signal: controller.signal })
    .then((res) => {
      onResponse(res.data);
    })
    .catch((err) => {
      if (err instanceof CanceledError) return;
    });

  return () => controller.abort;
};

export const getProductDetails = (
  productId: string,
  onResponse: (res: ProductDetailsModel) => void
) => {
  const controller = new AbortController();
  let query = "/products/" + productId;
  apiClient
    .get(query, { signal: controller.signal })
    .then((res) => {
      onResponse(res.data);
    })
    .catch((err) => {
      if (err instanceof CanceledError) return;
    });

  return () => controller.abort;
};

export default getProducts;
