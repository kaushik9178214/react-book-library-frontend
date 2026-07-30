import { MDBBtn } from "mdb-react-ui-kit";

export default function Button({
  children,
  className,
  color,
  floating,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  color?: React.ComponentProps<typeof MDBBtn>["color"];
  floating?: boolean;
  onClick: () => void;
}) {
  return (
    <MDBBtn
      floating={floating ? floating : false}
      onClick={onClick}
      color={color}
      className={className}
    >
      {children}
    </MDBBtn>
  );
}
