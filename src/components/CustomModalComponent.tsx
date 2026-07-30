import {
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalFooter,
} from "mdb-react-ui-kit";
import Button from "./ButtonComponent";

export default function CustomModalComponent({
  controller,
  children,
  title,
  toggleModal,
  saveAction,
  disableFooter = false,
}: {
  controller: boolean;
  children: React.ReactNode;
  title: string;
  disableFooter?: boolean;
  toggleModal: () => void;
  saveAction: () => void;
}) {
  return (
    <MDBModal open={controller} onClose={toggleModal}>
      <MDBModalDialog centered>
        <MDBModalContent>
          <MDBModalBody>
            {!disableFooter && <h2 className="mb-4">{title}</h2>}
            {children}
          </MDBModalBody>
          {!disableFooter && (
            <MDBModalFooter>
              <Button onClick={toggleModal}>Close</Button>
              <Button onClick={saveAction}>Save</Button>
            </MDBModalFooter>
          )}
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
}
