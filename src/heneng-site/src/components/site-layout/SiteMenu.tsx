import { Box, Flex, Separator } from "@chakra-ui/react";
import MenuLink from "./MenuLink";
import { AiOutlineMenu } from "react-icons/ai";
import RouteLinks from "@/services/route-links";
import {
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerRoot,
  DrawerTrigger,
} from "../ui/drawer";
import MobileLink from "./MobileLink";
import SiteSearch from "./SiteSearch";

const SiteMenu = () => {
  return (
    <>
      {/* For desktop */}
      <Box hideBelow="md">
        <Flex
          marginTop="10px"
          marginLeft="15px"
          marginRight="15px"
          background="#304A71"
          paddingLeft={{ md: "30px", lg: "40px", xlTo2xl: "50px" }}
        >
          <MenuLink text="Главная" link={RouteLinks.Home} />
          <MenuLink text="Комплектующие" link={RouteLinks.Products} />
          <MenuLink text="О компании" link={RouteLinks.About} />
          <MenuLink text="Контакты" link={RouteLinks.Contacts} />
          <SiteSearch />
        </Flex>
      </Box>
      {/* For mobile */}

      <Box hideFrom="md" background="#304A71" marginTop="10px">
        <Flex justifyContent="end">
          <SiteSearch />
          <DrawerRoot placement="top" size="lg" contained={true}>
            <DrawerBackdrop />
            <DrawerTrigger asChild>
              <Box padding="7px" paddingRight="15px">
                <AiOutlineMenu size="30px" color="white" />
              </Box>
            </DrawerTrigger>
            <DrawerContent roundedBottom="13">
              <DrawerBody padding="0px">
                <MobileLink text="Главная" link={RouteLinks.Home} />
                <Separator />
                <MobileLink text="Комплектующие" link={RouteLinks.Products} />
                <Separator />
                <MobileLink text="О компании" link={RouteLinks.About} />
                <Separator />
                <MobileLink text="Контакты" link={RouteLinks.Contacts} />
              </DrawerBody>
            </DrawerContent>
          </DrawerRoot>
        </Flex>
      </Box>
    </>
  );
};

export default SiteMenu;
