import {
  Box,
  Button,
  Center,
  Heading,
  HStack,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import ProductCard from "./ProductCard";
import getProducts, { ProductModel } from "@/services/api-clients/products-api";
import { useEffect, useState } from "react";
import PTag from "./PTag";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import RouteLinks from "@/services/route-links";
import { Helmet } from "react-helmet";

const ProductsPage = () => {
  // Tools
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  // const brandOptions = getBrands();
  // const categoryOptions = getCategories();

  // States
  const [sku, setSku] = useState<string | null>(null);

  const [brands] = useState<string[]>([]);
  const [categories] = useState<string[]>([]);
  const [products, setProducts] = useState<ProductModel[]>([]);
  const [hasMore, setHasMore] = useState(true);

  const pageSize = 30;
  const [currentPage, setCurrentPage] = useState<number>(0);

  useEffect(() => {
    const from = currentPage * pageSize;
    const limit = pageSize;
    getProducts(from, limit, brands, categories, sku, (res) => {
      const newProducts = currentPage === 0 ? res : products.concat(res);

      setProducts(newProducts);
      const newMore = res.length == pageSize;
      setHasMore(newMore);
    });
  }, [currentPage, brands, categories, sku]);

  useEffect(() => {
    const newSku = searchParams.get("sku");
    setSku(newSku);
    setCurrentPage(0);
  }, [location]);

  const removeSku = () => {
    setCurrentPage(0);
    navigate(RouteLinks.Products);
  };

  // const onApplyBrands = (values: string[]) => {
  //   const left = brands.filter((x) => !values.includes(x));
  //   const right = values.filter((x) => !brands.includes(x));
  //   if (left.length !== 0 || right.length !== 0) {
  //     setCurrentPage(0);
  //     setBrands(values);
  //   }
  // };

  // const onApplyCategory = (values: string[]) => {
  //   const left = categories.filter((x) => !values.includes(x));
  //   const right = values.filter((x) => !categories.includes(x));
  //   if (left.length !== 0 || right.length !== 0) {
  //     setCurrentPage(0);
  //     setCategories(values);
  //   }
  // };

  return (
    <>
      <Helmet>
        <title>Поиск комплектующих | Хененг</title>
        <meta name="robots" content="noindex,follow" />
        <meta
          name="description"
          content="Найти комплектующие для автоматизации по номеру."
        />
      </Helmet>
      <Box
        marginLeft={{ md: "15px", lg: "15px", xlTo2xl: "15px" }}
        marginRight={{ md: "15px", lg: "15px", xlTo2xl: "15px" }}
      >
        {/* Заголовок */}
        <Box textAlign="center" color="#304A71">
          {/* Надпись */}
          <Box
            marginTop={{ base: "45px", md: "10px", lg: "25px" }}
            hideBelow="md"
            paddingTop={{
              base: "10px",
              sm: "10px",
              md: "10px",
              lg: "10px",
            }}
            textAlign="left"
            paddingBottom={{
              base: "10px",
              sm: "10px",
              md: "4px",
              lg: "10px",
            }}
            paddingLeft="25px"
          >
            <Heading size="lg" as="h1">
              Каталог комплектующих
            </Heading>
            <Text paddingTop="20px">
              Наличие товара и сроки доставки уточняются по запросу. Если вам
              нужны комплектующие, которых нет на сайте, то их наличие также
              можно уточнить. На сайте загружена только часть доступного к
              заказу ассортимента.
            </Text>
          </Box>

          {/* Фильтр */}
          <HStack padding="15px" paddingBottom="0px" wrap="wrap">
            {/* Производитель */}
            {/* <Box>
              <PSelector
                label="Производитель"
                placeholder="Выберите производителя"
                collection={brandOptions}
                onApplyChange={(values) => onApplyBrands(values)}
              />
            </Box> */}

            {/* Категории */}
            {/* <Box
              paddingLeft={{
                base: "0",
                sm: "20px",
                md: "20px",
                lg: "20px",
              }}
              paddingRight={{
                base: "5px",
                sm: "5px",
                md: "5px",
                lg: "20px",
              }}
            >
              <PSelector
                label="Категория"
                placeholder="Выберите категорию"
                collection={categoryOptions}
                onApplyChange={(values) => onApplyCategory(values)}
              />
            </Box> */}

            {/* Новая строка */}
            {/* <Box hideFrom="lg" height="0" width="0" flexBasis="100%" /> */}

            {/* Теги */}
            <Box
              flexWrap="wrap"
              alignContent="flex-end"
              paddingTop={{
                base: "5px",
                sm: "5px",
                md: "5px",
                lg: "27px",
              }}
              paddingBottom={{
                base: "0px",
                sm: "0px",
                md: "0px",
                lg: "0px",
              }}
            >
              {sku && <PTag label={sku} value={sku} onRemove={removeSku} />}
            </Box>
          </HStack>
          {/* <Separator margin="25px" borderColor="#304A71" /> */}
        </Box>
        {/* Список продуктов */}
        <SimpleGrid
          columns={{ base: 2, sm: 2, md: 3, lg: 4, xlTo2xl: 5 }}
          gap={{
            base: "15px",
            sm: "15px",
            md: "25px",
            lg: "25px",
            xlTo2xl: "25px",
          }}
          padding={{ base: 0, sm: 0, md: 0, lg: 15, xlTo2xl: 15 }}
          paddingBottom={0}
          paddingTop={{
            base: 3,
            sm: 3,
            md: "0px",
            lg: "30px",
            xlTo2xl: "25px",
          }}
        >
          {products.map((x) => (
            <ProductCard key={x.id} product={x} />
          ))}
        </SimpleGrid>

        {/* Показать еще */}
        {hasMore && (
          <Center marginTop="40px">
            <Button
              color="#304A71"
              variant="outline"
              paddingLeft="40px"
              paddingRight="40px"
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Показать еще
            </Button>
          </Center>
        )}
      </Box>
    </>
  );
};

export default ProductsPage;
