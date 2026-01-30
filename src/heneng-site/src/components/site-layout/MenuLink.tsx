import { Link } from "@chakra-ui/react";
import { NavLink } from "react-router";

interface Props {
  text: string;
  link: string;
}
const MenuLink = ({ text, link }: Props) => {
  return (
    <Link
      outline="none"
      variant="plain"
      href="#"
      color="white"
      fontWeight="600"
      margin="20px"
      asChild
    >
      <NavLink to={link}>{text}</NavLink>
    </Link>
  );
};

export default MenuLink;
