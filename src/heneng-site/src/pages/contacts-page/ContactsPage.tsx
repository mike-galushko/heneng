import CompanyInfo from "@/services/company-info";
import { Box, Center, Heading, Image } from "@chakra-ui/react";
import { Helmet } from "react-helmet";
import locationImg from "@/assets/misc/company-location.png";
import { Link } from "react-router";

const ContactsPage = () => {
  return (
    <>
      <Helmet>
        <title>Контакты | Хененг</title>
        <meta name="robots" content="index,follow" />
        <meta
          name="description"
          content="Как с нами связаться для запроса комплектующих для автоматизации."
        />
      </Helmet>
      <Box
        marginLeft={{ md: "15px", lg: "15px", xlTo2xl: "15px" }}
        marginRight={{ md: "15px", lg: "15px", xlTo2xl: "15px" }}
        marginTop={{
          base: "30px",
          sm: "30px",
          md: "40px",
          lg: "60px",
          xlTo2xl: "60px",
        }}
      >
        <Center>
          <Box>
            <Heading fontSize="2xl" paddingBottom="30px">
              Контакты
            </Heading>
            <Box paddingBottom="2px">Телефон:{CompanyInfo.Phone} </Box>
            <Box paddingBottom="20px">Email: {CompanyInfo.Email} </Box>
            <Box paddingBottom="2px">Трест "Рога и Копыта"</Box>
            <Box paddingBottom="2px">ОГРН: 0000800000000</Box>
            <Box paddingBottom="20px">ИНН: 0000000000</Box>
            <Box paddingBottom="30px">
              Адрес: Йолупуки, 96930, Северный Полюс, Финляндия
            </Box>

            <Box width={{ md: "520px", lg: "620px", xlTo2xl: "620px" }}>
              <Link
                target="_blank"
                to="https://yandex.ru/map-widget/v1/?ll=30.269197%2C59.878063&mode=routes&rtext=59.880004%2C30.261301~59.881656%2C30.273908&rtt=pd"
              >
                <Image src={locationImg} />
              </Link>
            </Box>
          </Box>
        </Center>
      </Box>
    </>
  );
};

export default ContactsPage;
