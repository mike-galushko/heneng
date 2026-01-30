import apiClient from "@/services/api-clients/api-client";
import { ProductModel } from "@/services/api-clients/products-api";
import RouteLinks from "@/services/route-links";
import { Box, Center, Image } from "@chakra-ui/react";
import { CiImageOn } from "react-icons/ci";
import { Link } from "react-router";

interface Props {
  product: ProductModel;
}

const ProductCard = ({ product }: Props) => {
  const imageBase = apiClient.getUri() + "/images/cards/";

  return (
    <Link to={RouteLinks.ProductDetails(product.id)}>
      <Box
        key={product.id}
        borderRadius="10px"
        borderWidth={2}
        _hover={{ shadow: "lg" }}
      >
        <Box height="170px">
          {!!product.imageUrl ? (
            <Center height="100%" paddingTop="10px">
              <Image src={imageBase + product.imageUrl} height="100%" />
            </Center>
          ) : (
            <Center paddingTop="40px" color="gray.200">
              <CiImageOn size="100px" />
            </Center>
          )}
        </Box>
        <Box
          paddingLeft="20px"
          paddingRight="20px"
          paddingBottom="20px"
          fontFamily="sans-serif"
        >
          <Box color="gray.300" fontSize="sm" paddingBottom="5px">
            {product.brand}
          </Box>
          <Box fontSize="sm" paddingBottom="3px">
            {product.title}
          </Box>
          <Box
            color="cyan.500"
            fontSize="sm"
            textAlign="right"
            fontWeight="bold"
          >
            {product.price} РУБ
          </Box>
        </Box>
      </Box>
    </Link>
  );
};

export default ProductCard;
