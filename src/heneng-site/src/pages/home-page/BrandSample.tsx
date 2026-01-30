import { Box, Image } from "@chakra-ui/react";

interface Props {
  imageSrc: string;
  onlyDesktop?: boolean;
}

const BrandSample = ({ imageSrc, onlyDesktop = false }: Props) => {
  return (
    <Box hideBelow={onlyDesktop ? "md" : ""}>
      <Image src={imageSrc} />
    </Box>
  );
};

export default BrandSample;
