import { useEffect, useState } from "react";
import "./App.css";
import { useUserStore } from "./features/users/store/userStore";
import UserTableComponent, {
  type Column,
} from "./features/users/ui/UserTableComponent";
import { UserDialog } from "./features/users/ui/UserDialog";

function App() {
  const users = useUserStore((state) => state.users);
  const [open, setOpen] = useState(false);
  const fetchUsers = useUserStore((state) => state.fetch);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const columns: Column[] = ["id", "name", "email", "gender", "status"].map(
    (column) => {
      return {
        key: column,
        header: column.toUpperCase(),
        accessor: column,
      };
    },
  );

  return (
    <>
      <button>Ver Formulario</button>
      <UserTableComponent data={users} columns={columns} />
      <UserDialog>
        <UserForm />
      </UserDialog>
    </>
  );
}

export default App;
