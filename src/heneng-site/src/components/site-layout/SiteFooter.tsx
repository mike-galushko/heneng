import CompanyInfo from "@/services/company-info";
import { Box, VStack, Image, Span } from "@chakra-ui/react";
// import logo from "@/assets/logo/heneng-mono-220.png";
import logo from "@/assets/logo/heneng-transparent-220.png"

const SiteFooter = () => {
  return (
    <Box
      marginLeft={{ md: "15px", lg: "15px", xlTo2xl: "15px" }}
      marginRight={{ md: "15px", lg: "15px", xlTo2xl: "15px" }}
      marginTop={{
        base: "50px",
        sm: "60px",
        md: "60px",
        lg: "100px",
        xlTo2xl: "140px",
      }}
      marginBottom={{ base: "15px", sm: "15px", md: "25px", lg: "30px" }}
      background="#e9eef6"
      // background="#c3d2e8"
      // background="#304A71"
      paddingTop={{
        base: "15px",
        sm:"20px",
        md: "20px",
        lgTo2xl: "35px"
      }}
    >
      <VStack>
        <Image
          src={logo}
          height={{
            base: "60px",
            sm: "60px",
            md: "60px",
            lg: "80px",
            xlTo2xl: "100px",
          }}
        />
        <Box color="blackAlpha.700"  paddingTop={{
          base: "0px",
          sm: "5px",
          md: "5px",
          lgTo2xl: "20px"
        }} paddingBottom={3} fontWeight="medium" textAlign="center" fontSize="sm">
          <Box  >Контакты:</Box>
          <Box>
            <Span paddingRight="20px">
              {CompanyInfo.Email}
            </Span>
            <Span>
              {CompanyInfo.Phone}
            </Span>
          </Box>
          <Box paddingTop={{
            base: 1,
            sm: 1,
            md: 1,
            lgTo2xl: 2
          }} >{CompanyInfo.Copyright}</Box>
        </Box>
      </VStack>
    </Box>
  );
};

export default SiteFooter;
