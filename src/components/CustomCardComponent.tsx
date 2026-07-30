import {
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBCardTitle,
} from "mdb-react-ui-kit";

export default function CustomcardComponent({
  children,
  title,
  imageSrc,
}: {
  children: React.ReactNode;
  title?: string;
  imageSrc?: string;
}) {
  return (
    <MDBCard>
      <MDBCardImage
        src={imageSrc}
        alt="..."
        style={{
          height: "180px",
          objectFit: "cover",
        }}
      />
      <MDBCardBody>
        <MDBCardTitle>{title}</MDBCardTitle>
        {children}
      </MDBCardBody>
    </MDBCard>
  );
}
