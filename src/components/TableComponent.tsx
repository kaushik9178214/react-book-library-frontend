import { MDBTable, MDBTableBody, MDBTableHead } from "mdb-react-ui-kit";
import type { Column } from "../types";

export default function TableComponent<T>({
  columns,
  data,
}: {
  columns: Column<T>[];
  data: T[];
}) {
  return (
    <MDBTable className="">
      <MDBTableHead>
        <tr>
          {columns.map((col) => (
            <th key={String(col.key)}>{col.label}</th>
          ))}
        </tr>
      </MDBTableHead>
      <MDBTableBody>
        {data.map((row, i) => (
          <tr key={i}>
            {columns.map((col) => (
              <td key={String(col.key)}>
                {col.render
                  ? col.render(row)
                  : col.key
                    ? (row[col.key] as React.ReactNode)
                    : null}
              </td>
            ))}
          </tr>
        ))}
      </MDBTableBody>
    </MDBTable>
  );
}
