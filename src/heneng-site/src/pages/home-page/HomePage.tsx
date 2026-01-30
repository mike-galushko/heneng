import { Box, Heading, Image, SimpleGrid, Text } from "@chakra-ui/react";
import wallpaper from "@/assets/automation-parts-1.webp";
import partsCircuitBreaker from "@/assets/parts/parts-circuit-breaker.jpg";
import partsHMI from "@/assets/parts/parts-hmi.jpg";
import partsInvertor from "@/assets/parts/parts-invertor.jpg";
import partsMotor from "@/assets/parts/parts-motor.jpg";
import partsRelay from "@/assets/parts/parts-relay.jpg";
import partsPLC from "@/assets/parts/parts-plc.jpg";
import partsSensor from "@/assets/parts/parts-sensor.jpg";
import PartsSample from "./PartsSample";
import GridCaption from "./GridCaption";
import BrandSample from "./BrandSample";
import brandAbb from "@/assets/brands/brand-abb.jpg";
import brandAlen from "@/assets/brands/brand-allen.jpg";
import brandDelta from "@/assets/brands/brand-delta.jpg";
import brandFuji from "@/assets/brands/brand-fuji.jpg";
import brandGe from "@/assets/brands/brand-ge.jpg";
import brandHoneywell from "@/assets/brands/brand-honeywell.jpg";
import brandKcfa from "@/assets/brands/brand-kcfa.jpg";
import brandMitsubishi from "@/assets/brands/brand-mitsubishi.jpg";
import brandOmron from "@/assets/brands/brand-omron.jpg";
import brandPanasonic from "@/assets/brands/brand-panasonic.jpg";
import brandSchnider from "@/assets/brands/brand-schnider.jpg";
import brandSick from "@/assets/brands/brand-sick.jpg";
import brandSimens from "@/assets/brands/brand-simens.jpg";
import brandYakogawa from "@/assets/brands/brand-yakogawa.jpg";
import brandYaskawa from "@/assets/brands/brand-yaskawa.jpg";
import { Helmet } from "react-helmet";

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Хененг</title>
        <meta name="robots" content="index,follow" />
        <meta
          name="description"
          content="Запросить наличие комплектующих для автоматизации и сроки доставки по России."
        />
      </Helmet>
      <Box
        marginLeft={{ md: "15px", lg: "15px", xlTo2xl: "15px" }}
        marginRight={{ md: "15px", lg: "15px", xlTo2xl: "15px" }}
      >
        {/* Картинка */}
        <Image src={wallpaper} />

        {/* Направление работы */}
        <Box textAlign="center" paddingTop="20px">
          <Heading paddingBottom="10px" fontSize="2xl" color="#304A71">
            Комплектующие
          </Heading>
          <Text fontSize="md" width="70%" margin="auto">
            У нас можно найти тысячи комплектующих для автоматизации и
            управления от ведущих производителей. Прямая работа с
            производителями по всему миру позволяет предоставлять комплектующие
            по самой выгодной цене.
          </Text>
        </Box>

        {/* Пример комплектующих */}
        <GridCaption caption="Наши продукты" />
        <SimpleGrid
          columns={{ base: 2, sm: 2, md: 3, lg: 3, xlTo2xl: 4 }}
          gap="30px"
          margin={{
            base: 10,
            sm: 10,
            md: "60px",
            lg: "60px",
            xlTo2xl: "100px",
          }}
          marginBottom="0px"
          marginTop={{
            base: 5,
            sm: 5,
            md: "20px",
            lg: "30px",
            xlTo2xl: "40px",
          }}
        >
          <PartsSample
            caption="Прерыватели цепи"
            imageSrc={partsCircuitBreaker}
            onlyDesktop
          />
          <PartsSample caption="Контроллеры" imageSrc={partsPLC} />
          <PartsSample caption="HMI" imageSrc={partsHMI} />
          <PartsSample caption="Инверторы" imageSrc={partsInvertor} />
          <PartsSample caption="Реле" imageSrc={partsRelay} />
          <PartsSample caption="Сенсоры" imageSrc={partsSensor} />
          <PartsSample caption="Моторы" imageSrc={partsMotor} />
        </SimpleGrid>

        {/* Пример брэндов */}
        <GridCaption caption="Наши брэнды" />
        <SimpleGrid
          columns={{ base: 2, sm: 2, md: 5, lg: 5, xlTo2xl: 5 }}
          gap="30px"
          margin={{
            base: 10,
            sm: 10,
            md: "60px",
            lg: "60px",
            xlTo2xl: "100px",
          }}
          marginTop={{
            base: 4,
            sm: 4,
            md: "20px",
            lg: "30px",
            xlTo2xl: "40px",
          }}
        >
          <BrandSample imageSrc={brandAbb} onlyDesktop />
          <BrandSample imageSrc={brandAlen} />
          <BrandSample imageSrc={brandFuji} />
          <BrandSample imageSrc={brandGe} onlyDesktop />
          <BrandSample imageSrc={brandHoneywell} onlyDesktop />
          <BrandSample imageSrc={brandKcfa} onlyDesktop />
          <BrandSample imageSrc={brandMitsubishi} />
          <BrandSample imageSrc={brandOmron} />
          <BrandSample imageSrc={brandPanasonic} />
          <BrandSample imageSrc={brandSchnider} />
          <BrandSample imageSrc={brandSick} onlyDesktop />
          <BrandSample imageSrc={brandSimens} />
          <BrandSample imageSrc={brandYakogawa} />
          <BrandSample imageSrc={brandYaskawa} onlyDesktop />
          <BrandSample imageSrc={brandDelta} onlyDesktop />
        </SimpleGrid>
      </Box>
    </>
  );
};

export default HomePage;
