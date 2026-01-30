import {
  TagCloseTrigger,
  TagEndElement,
  TagLabel,
  TagRoot,
} from "@chakra-ui/react";

interface Props {
  label: string;
  value: string;
  onRemove: (value: string) => void;
}

const PTag = ({ label, value, onRemove }: Props) => {
  return (
    <>
      <TagRoot size="xl" marginLeft="5px" marginRight="5px" paddingLeft="15px">
        <TagLabel key={value}>{label}</TagLabel>
        <TagEndElement>
          <TagCloseTrigger onClick={() => onRemove(value)} />
        </TagEndElement>
      </TagRoot>
    </>
  );
};

export default PTag;
