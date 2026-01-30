import { Container } from "@chakra-ui/react";
import { Outlet } from "react-router";
import SiteMenu from "./SiteMenu";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

{
  /* #304A71 */
  /* #2B499D */
}
const SiteLayout = () => {
  return (
    <Container maxW="1440px">
      {/* Заголовок с контактами компании */}
      <SiteHeader />
      {/* Вторая строка заголовка с меню */}
      <SiteMenu />
      {/* Содержание страницы */}
      <Outlet />
      {/* Футер */}
      <SiteFooter />
    </Container>
  );
};

export default SiteLayout;
