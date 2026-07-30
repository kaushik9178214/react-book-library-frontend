import { MDBNavbar } from "mdb-react-ui-kit";
import Button from "./ButtonComponent";

export default function NavbarComponent({ logout }: { logout: () => void }) {
  return (
    <MDBNavbar className="px-3">
      <h2>Library</h2>
      <Button onClick={logout}>Logout</Button>
    </MDBNavbar>
  );
}
