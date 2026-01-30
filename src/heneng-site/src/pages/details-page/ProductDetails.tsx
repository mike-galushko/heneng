import {
  BreadcrumbCurrentLink,
  BreadcrumbLink,
  BreadcrumbRoot,
} from "@/components/ui/breadcrumb";
import apiClient from "@/services/api-clients/api-client";
import {
  getProductDetails,
  ProductDetailsModel,
} from "@/services/api-clients/products-api";
import RouteLinks from "@/services/route-links";
import {
  Box,
  Center,
  GridItem,
  Image,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { CiImageOn } from "react-icons/ci";
import { useParams } from "react-router";
import { Helmet } from "react-helmet";

const ProductDetails = () => {
  const emptyProduct: ProductDetailsModel = {
    id: "",
    brand: "",
    sku: "",
    description: "",
    price: 0,
    weight: "",
    imageUrl: null,
  };

  const imageBase = apiClient.getUri() + "/images/cards/";

  const urlParams = useParams();
  const [product, setProduct] = useState<ProductDetailsModel>(emptyProduct);

  const onProductDetails = (model: ProductDetailsModel) => {
    setProduct(model ?? emptyProduct);
  };

  useEffect(() => {
    getProductDetails(urlParams.productId!, onProductDetails);
  }, []);

  return (
    <>
      <Helmet>
        <title>{product.sku + " купить с доставкой по России"}</title>
        <meta name="robots" content="index,follow" />
        <meta
          name="description"
          content={
            "Продажа комплектующих с доставкой по России. Код товара: " +
            product.sku +
            " Цена товара: " +
            product.price +
            " руб."
          }
        />
        <meta
          name="keywords"
          content={product.sku + ", купить, доставка по россии"}
        />
      </Helmet>

      <Box
        minHeight={{
          base: "calc(100vh - 380px)",
          sm: "calc(100vh - 520px)",
          md: "calc(100vh - 400px)",
          lg: "calc(100vh - 600px)",
          xlTo2xl: "calc(100vh - 520px)",
        }}
      >
        {/* Навигация */}
        <Box marginTop="25px" paddingLeft="35px">
          <BreadcrumbRoot size="md" variant="underline">
            <BreadcrumbLink href={RouteLinks.Home}>Главная</BreadcrumbLink>
            <BreadcrumbLink href={RouteLinks.Products}>
              Комплектующие
            </BreadcrumbLink>
            <BreadcrumbCurrentLink>{product.sku}</BreadcrumbCurrentLink>
          </BreadcrumbRoot>
        </Box>

        {/* Описание с картинкой */}
        <Box
          paddingLeft={{ md: 50, lg: 100, xlTo2xl: 150 }}
          paddingRight={{ md: 50, lg: 100, xlTo2xl: 150 }}
          paddingTop={{ base: 10, sm: 10, md: 10, lg: 0, xlTo2xl: 50 }}
        >
          <SimpleGrid columns={{ base: 1, sm: 1, md: 1, lgTo2xl: 3 }}>
            {/* Картинка */}
            <GridItem colSpan={{ base: 1, lgTo2xl: 1 }}>
              <Box height="100%" alignContent="center">
                <Center>
                  {!!product.imageUrl ? (
                    <Image src={imageBase + product.imageUrl} height="300px" />
                  ) : (
                    <Box color="gray.200">
                      <CiImageOn size="150px" />
                    </Box>
                  )}
                </Center>
              </Box>
            </GridItem>

            {/* Описание */}
            <GridItem colSpan={{ base: 1, lgTo2xl: 2 }}>
              <Box marginLeft="40px" marginTop={{ base: 10, sm: 10, md: 10 }}>
                <Text>{product.brand}</Text>
                <Text color="#304A71" fontSize="x-large" as="h1">
                  {product.sku}
                </Text>
                <Text
                  color="gray.500"
                  fontSize="large"
                  paddingTop="10px"
                  //fontWeight="semibold"
                >
                  {product.price} РУБ
                </Text>
                <Text fontSize="sm" paddingTop="10px">
                  {product.description}
                </Text>
                <Text fontSize="md" paddingTop="20px">
                  Наличие товара и сроки доставки уточнятся по запросу.
                </Text>
              </Box>
            </GridItem>
          </SimpleGrid>
        </Box>
      </Box>
    </>
  );
};

export default ProductDetails;
