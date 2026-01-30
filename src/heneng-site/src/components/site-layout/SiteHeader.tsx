import { Box, Flex, HStack, Image } from "@chakra-ui/react";
import ContactDetails from "./ContactDetails";
import { AiOutlineMail, AiOutlinePhone } from "react-icons/ai";
import logo from "@/assets/logo/heneng-logo-160.png";
import CompanyInfo from "@/services/company-info";

const SiteHeader = () => {
  return (
    <Box
      marginTop={{
        base: "10px",
        sm: "10px",
        md: "10px",
        lg: "15px",
        xlTo2xl: "10px",
      }}
    >
      <Flex justifyContent="space-between">
        {/* Logo */}
        <Image
          src={logo}
          height={{
            base: "60px",
            sm: "60px",
            md: "60px",
            lg: "70px",
            xlTo2xl: "90px",
          }}
          marginLeft={{
            base: "30px",
            sm: "40px",
            md: "60px",
            lg: "70px",
            xlTo2xl: "120px",
          }}
        />
        <HStack
          marginRight={{
            base: "30px",
            sm: "30px",
            md: "50px",
            lg: "30px",
            xl: "100px",
          }}
          alignContent="center"
          marginTop="10px"
        >
          {/* Phone */}
          <ContactDetails
            hiText={CompanyInfo.Phone}
            loText="пн-пт 9:00-18:00"
            reference={"tel:" + CompanyInfo.PhoneRaw}
          >
            <AiOutlinePhone size="35px" color="#304A71" />
          </ContactDetails>
          {/* Email */}
          <ContactDetails
            hiText={CompanyInfo.Email}
            loText="запрос комплектующих"
            reference={"mailto:" + CompanyInfo.Email}
          >
            <AiOutlineMail size="35px" color="#304A71" />
          </ContactDetails>
        </HStack>
      </Flex>
    </Box>
  );
};

export default SiteHeader;
