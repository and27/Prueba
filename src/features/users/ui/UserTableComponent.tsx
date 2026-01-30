import type { User } from "../domain/user.types";
import styles from "./UserTable.module.css";

export type Column = {
  key: string;
  header: string;
  accessor: string;
};

interface iTableComponentProps {
  columns: Column[];
  data: User[];
}

const UserTableComponent = ({ columns, data }: iTableComponentProps) => {
  return (
    <table className={`${styles.userTable}`}>
      <thead className={`${styles.userTableHead}`}>
        <tr>
          {columns.map((column) => (
            <th key={column.key} className={`${styles.th}`}>
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((column) => (
              <td key={column.key}>{row[column.accessor]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTableComponent;
