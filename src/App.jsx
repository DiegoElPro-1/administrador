import { useState } from "react";
import AdminPanel from "./admin/AdminPanel";

function generateCode() {
  return "RP-" + Math.random().toString(36).substring(2, 10).toUpperCase();
}

export default function App() {
  const [view, setView] = useState("user"); // user | admin

  const [reward, setReward] = useState("");
  const [points, setPoints] = useState("");
  const [history, setHistory] = useState([]);
  const [current, setCurrent] = useState(null);
  const [message, setMessage] = useState("");

  const handleRedeem = () => {
    if (!reward || !points) {
      setMessage("⚠️ Debes completar todos los campos");
      return;
    }

    const transaction = {
      reward,
      points,
      code: generateCode(),
      date: new Date().toLocaleString(),
      expires: new Date(Date.now() + 7 * 86400000).toLocaleDateString(),
      conditions: "Uso único. No transferible."
    };

    setCurrent(transaction);
    setHistory([transaction, ...history]);
    setMessage("✅ Canje realizado con éxito");
  };

  // 🔹 SI ESTÁ EN ADMIN → muestra panel admin
  if (view === "admin") {
    return (
      <div>
        <div className="text-center mt-3">
          <button
            className="btn btn-secondary mb-3"
            onClick={() => setView("user")}
          >
            Volver a Usuario
          </button>
        </div>

        <AdminPanel />
      </div>
    );
  }

  // 🔹 VISTA USUARIO (tu app actual)
  return (
    <div className="container mt-4">

      {/* BOTÓN PARA IR A ADMIN */}
      <div className="text-end">
        <button
          className="btn btn-dark mb-3"
          onClick={() => setView("admin")}
        >
          Ir a Admin ⚙️
        </button>
      </div>

      <h1 className="text-center mb-4">ReciclyngPoints ♻️</h1>

      {/* NOTIFICACIÓN */}
      {message && (
        <div className="alert alert-info">
          {message}
        </div>
      )}

      {/* FORMULARIO */}
      <div className="card p-3 mb-4 shadow">
        <h4>Canjear Recompensa</h4>

        <input
          className="form-control mb-2"
          placeholder="Nombre de la recompensa"
          value={reward}
          onChange={(e) => setReward(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Puntos a usar"
          type="number"
          value={points}
          onChange={(e) => setPoints(e.target.value)}
        />

        <button className="btn btn-success" onClick={handleRedeem}>
          Generar Canje
        </button>
      </div>

      {/* CERTIFICADO DIGITAL */}
      {current && (
        <div className="card p-3 mb-4 shadow border-success">
          <h4 className="text-success">Certificado Digital</h4>

          <p><b>Código único:</b> {current.code}</p>
          <p><b>Recompensa:</b> {current.reward}</p>
          <p><b>Puntos utilizados:</b> {current.points}</p>
          <p><b>Fecha:</b> {current.date}</p>
          <p><b>Fecha de expiración:</b> {current.expires}</p>
          <p><b>Condiciones:</b> {current.conditions}</p>

          <div className="mt-2">
            <button
              className="btn btn-primary me-2"
              onClick={() => alert("📄 Descargando certificado en PDF...")}
            >
              Descargar PDF
            </button>

            <button
              className="btn btn-outline-secondary"
              onClick={() => alert("💾 Código guardado en la app")}
            >
              Guardar en la App
            </button>
          </div>
        </div>
      )}

      {/* HISTORIAL */}
      <div className="card p-3 shadow">
        <h4>Historial de Canjes</h4>

        {history.length === 0 && <p>No hay canjes aún</p>}

        {history.map((item, i) => (
          <div key={i} className="border rounded p-2 mb-2">
            <p><b>{item.reward}</b> - {item.points} pts</p>
            <p>Código: {item.code}</p>
            <p>Fecha: {item.date}</p>
          </div>
        ))}
      </div>

    </div>
  );
}