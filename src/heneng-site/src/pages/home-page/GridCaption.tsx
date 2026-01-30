import { Box, Heading } from "@chakra-ui/react";

interface Props {
  caption: string;
}

const GridCaption = ({ caption }: Props) => {
  return (
    <Box
      textAlign="center"
      marginTop={{ base: "45px", md: "45px", lg: "45px", xlTo2xl: "60px" }}
    >
      <Heading fontSize="2xl" color="#304A71">
        {caption}
      </Heading>
    </Box>
  );
};

export default GridCaption;
