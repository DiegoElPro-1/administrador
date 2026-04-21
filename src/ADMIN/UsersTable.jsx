import { useState } from "react";

export default function UsersTable() {

  const [users, setUsers] = useState([
    { id: 1, name: "Juan", status: true },
    { id: 2, name: "Maria", status: false },
    { id: 3, name: "Carlos", status: true }
  ]);

  const toggleUser = (id) => {
    setUsers(users.map(u =>
      u.id === id ? { ...u, status: !u.status } : u
    ));
  };

  const deleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="card p-3 mb-4 shadow">
      <h4>Gestión de Usuarios</h4>

      <table className="table table-bordered mt-2">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>

              <td>
                {user.status ? (
                  <span className="badge bg-success">Activo</span>
                ) : (
                  <span className="badge bg-danger">Inactivo</span>
                )}
              </td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => toggleUser(user.id)}
                >
                  {user.status ? "Desactivar" : "Activar"}
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteUser(user.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}