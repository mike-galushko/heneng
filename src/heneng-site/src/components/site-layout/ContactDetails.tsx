import { Box, HStack, Link, Text, VStack } from "@chakra-ui/react";
import { ReactNode } from "react";

interface Props {
  hiText: string;
  loText: string;
  reference: string;
  children: ReactNode;
}

const ContactDetails = ({ hiText, loText, children, reference }: Props) => {
  return (
    <>
      {/* For Desktop */}
      <Box hideBelow="lg" marginRight="40px">
        <HStack>
          <Box mr="7px" mt="7px">
            <Link rel="nofollow" target="_blank" href={reference}>
              {children}
            </Link>
          </Box>
          <VStack gap="3px">
            <Text textStyle="sm" textAlign="left" width="100%" fontWeight="600">
              {hiText}
            </Text>
            <Text textStyle="sm" textAlign="left" width="100%" fontWeight="400">
              {loText}
            </Text>
          </VStack>
        </HStack>
      </Box>

      {/* For mobile */}
      <Box mr="12px" mt="0px" hideFrom="lg">
        <Link rel="nofollow" target="_blank" href={reference}>
          {children}
        </Link>
      </Box>
    </>
  );
};

export default ContactDetails;
