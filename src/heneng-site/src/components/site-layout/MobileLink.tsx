import { Box, Button } from "@chakra-ui/react";
import { NavLink } from "react-router";
import { DrawerActionTrigger } from "../ui/drawer";

interface Props {
  text: string;
  link: string;
}
const MobileLink = ({ text, link }: Props) => {
  return (
    <DrawerActionTrigger asChild>
      <Button
        outline="none"
        variant="plain"
        // color="#304A71"
        fontWeight="600"
        marginTop="20px"
        marginBottom="20px"
        width="100%"
        justifyContent="left"
        asChild
      >
        <NavLink to={link}>
          <Box paddingLeft="20px">{text}</Box>
        </NavLink>
      </Button>
    </DrawerActionTrigger>
  );
};

export default MobileLink;
