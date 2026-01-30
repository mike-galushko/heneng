import { Box, Button, Input } from "@chakra-ui/react";
import { InputGroup } from "../ui/input-group";
import { AiOutlineSearch } from "react-icons/ai";
import { DrawerContent, DrawerRoot, DrawerTrigger } from "../ui/drawer";
import { useState } from "react";
import RouteLinks from "@/services/route-links";
import { useNavigate } from "react-router";

const SiteSearch = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string>("");

  const onSearch = () => {
    if (value.length === 0) return;

    const oldValue = value;
    setOpen(false);
    setValue("");
    navigate(RouteLinks.ProductSearch(oldValue));
  };

  const onKeyDown = (key: string) => {
    if (key === "Enter") {
      onSearch();
    }
  };

  return (
    <>
      {/* For desktop */}
      <Box
        margin="15px"
        marginLeft="auto"
        marginRight={{
          lg: "30px",
          xlTo2xl: "50px",
        }}
      >
        <InputGroup
          hideBelow="lg"
          endElement={
            <Button
              borderRadius="100%"
              width="30px"
              height="40px"
              background="#304A71"
              borderWidth="2px"
              borderColor="white"
              onClick={onSearch}
            >
              <AiOutlineSearch />
            </Button>
          }
        >
          <Input
            fontSize="lg"
            placeholder="Введите номер комплектующих"
            variant="subtle"
            width={{
              lg: "300px",
              xlTo2xl: "500px",
            }}
            background="white"
            borderRadius="5px"
            borderWidth="0"
            borderColor="white"
            value={value}
            onChange={(x) => {
              setValue(x.target.value);
            }}
            onKeyDown={(x) => onKeyDown(x.key)}
          />
        </InputGroup>
      </Box>

      {/* For mobile */}
      <Box
        hideFrom="lg"
        borderRadius="100%"
        paddingTop={{
          base: "5px",
          sm: "5px",
          md: "15px",
        }}
        paddingRight={{
          base: "10px",
          sm: "10px",
          md: "35px",
        }}
      >
        <DrawerRoot
          placement="top"
          closeOnEscape={true}
          immediate={false}
          open={open}
          onOpenChange={(e) => setOpen(e.open)}
        >
          {/* <DrawerBackdrop  /> */}
          <DrawerTrigger>
            <Box
              color="white"
              background="#304A71"
              borderRadius="100%"
              borderWidth="0px"
              padding="4px"
            >
              <AiOutlineSearch size="27px" />
            </Box>
          </DrawerTrigger>
          <DrawerContent
            offsetPosition="top"
            marginTop={{
              base: "125px",
              sm: "125px",
              md: "143px",
            }}
            marginLeft={{
              base: "17px",
              sm: "17px",
              md: "40px",
            }}
            marginRight={{
              base: "17px",
              sm: "17px",
              md: "40px",
            }}
            animation="ease-in"
          >
            <Box borderWidth="2px" shadow="md">
              <Box
                marginLeft={{
                  base: "15px",
                  sm: "15px",
                  md: "25px",
                }}
                marginRight={{
                  base: "15px",
                  sm: "15px",
                  md: "25px",
                }}
                marginTop={{
                  base: "15px",
                  sm: "15px",
                  md: "25px",
                }}
                marginBottom={{
                  base: "20px",
                  sm: "20px",
                  md: "25px",
                }}
              >
                <Input
                  placeholder="Введите номер комплектующих"
                  variant="subtle"
                  borderRadius="5px"
                  borderWidth="2px"
                  borderColor="#304A71"
                  marginLeft="2px"
                  marginRight="2px"
                  value={value}
                  onChange={(x) => {
                    setValue(x.target.value);
                  }}
                  onKeyDown={(x) => onKeyDown(x.key)}
                />
                <Button
                  background="#304A71"
                  marginTop={{
                    base: "15px",
                    sm: "15px",
                    md: "15px",
                  }}
                  onClick={onSearch}
                >
                  Search
                </Button>
              </Box>
            </Box>
          </DrawerContent>
        </DrawerRoot>
      </Box>
    </>
  );
};

export default SiteSearch;
