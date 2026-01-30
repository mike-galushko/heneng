import { AspectRatio, Box, GridItem, SimpleGrid } from "@chakra-ui/react";
import { Helmet } from "react-helmet";

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>О компании | Хененг</title>
        <meta name="robots" content="noindex,follow" />
        <meta
          name="description"
          content="Комплектующие для автоматизации с доставкой по России"
        />
      </Helmet>
      <Box
        marginLeft={{ md: "15px", lg: "15px", xlTo2xl: "15px" }}
        marginRight={{ md: "15px", lg: "15px", xlTo2xl: "15px" }}
        marginTop={{
          base: "30px",
          sm: "30px",
          md: "40px",
          lg: "70px",
          xlTo2xl: "70px",
        }}
        minHeight={{
          base: "calc(100vh - 380px)",
          sm: "calc(100vh - 520px)",
          md: "calc(100vh - 400px)",
          lg: "calc(100vh - 600px)",
          xlTo2xl: "calc(100vh - 520px)",
        }}
      >
        <SimpleGrid columns={{ lg: 5, xlTo2xl: 4 }}>
          <GridItem colSpan={1}></GridItem>
          <GridItem colSpan={3}>
            <AspectRatio
              maxW="725px"
              ratio={720 / 405}
              border="solid"
              borderColor="gray"
              borderWidth="1px"
            >
              <iframe
                width="725"
                height="405"
                src="https://rutube.ru/play/embed/0b3a0ad59cc4378cfc8266eb52827d5b"
                allow="clipboard-write; autoplay"
                allowFullScreen
              ></iframe>
            </AspectRatio>
          </GridItem>
        </SimpleGrid>
      </Box>
    </>
  );
};
export default AboutPage;
