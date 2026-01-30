import {
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from "@/components/ui/select";
import { createListCollection } from "@chakra-ui/react";
import { useState } from "react";

interface Props {
  label: string;
  placeholder: string;
  collection: { label: string; value: string }[];
  onApplyChange: (values: string[]) => void;
}

const PSelector = ({
  label,
  placeholder,
  collection,
  onApplyChange,
}: Props) => {
  const options = createListCollection({ items: collection });
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <SelectRoot
      multiple
      size="sm"
      collection={options}
      width="250px"
      value={selected}
      onValueChange={(x) => setSelected(x.value)}
      onExitComplete={() => onApplyChange(selected)}
    >
      <SelectLabel hideBelow="md" textAlign="left" marginLeft="10px">
        {label}
      </SelectLabel>
      <SelectTrigger>
        <SelectValueText placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.items.map((x) => (
          <SelectItem key={x.value} item={x.value}>
            {x.label}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
  );
};

export default PSelector;
