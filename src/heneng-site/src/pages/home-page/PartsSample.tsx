import RouteLinks from "@/services/route-links";
import {
  Box,
  CardBody,
  CardFooter,
  CardRoot,
  Image,
  Text,
} from "@chakra-ui/react";
import { Link } from "react-router";

interface Props {
  imageSrc: string;
  caption: string;
  onlyDesktop?: boolean;
}

const PartsSample = ({ caption, imageSrc, onlyDesktop = false }: Props) => {
  return (
    <Link to={RouteLinks.Products}>
      <Box hideBelow={onlyDesktop ? "md" : ""}>
        <CardRoot>
          <CardBody padding="0px">
            <Image src={imageSrc} />
          </CardBody>
          <CardFooter padding="0px">
            <Box
              background="#304A71"
              width="100%"
              textAlign="center"
              height="40px"
              alignContent="center"
            >
              <Text as="span" color="white" fontSize="md" height="100%">
                {caption}
              </Text>
            </Box>
          </CardFooter>
        </CardRoot>
      </Box>
    </Link>
  );
};

export default PartsSample;
