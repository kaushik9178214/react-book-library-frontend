import { MDBBtn, MDBIcon } from "mdb-react-ui-kit";
import Button from "./ButtonComponent";

export default function IconComponent({
  iconName,
  type,
  size,
  bgColor,
  iconColor,
  click,
}: {
  iconName: string;
  type: string;
  size?: React.ComponentProps<typeof MDBIcon>["size"];
  bgColor?: React.ComponentProps<typeof MDBBtn>["color"];
  iconColor?: React.ComponentProps<typeof MDBIcon>["color"];
  click: () => void;
}) {
  return (
    <Button onClick={click} floating={true} color={bgColor ? bgColor : "light"}>
      <MDBIcon
        fas={type === "fas"}
        far={type === "far"}
        fab={type === "fab"}
        icon={iconName}
        color={iconColor ?? "dark"}
        size={size ?? "xl"}
      />
    </Button>
  );
}
