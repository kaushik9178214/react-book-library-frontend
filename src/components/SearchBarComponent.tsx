import { MDBInputGroup } from "mdb-react-ui-kit";
import InputComponent from "./InputComponent";

export default function SearchBarComponent() {
  return (
    <MDBInputGroup className=" w-50">
      <span className="input-group-text">🔍</span>
      <InputComponent />
    </MDBInputGroup>
  );
}
