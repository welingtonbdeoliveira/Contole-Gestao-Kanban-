import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { checkHealth } from "./health";
import "./style.css";
function Dashboard() {
  const [online, setOnline] = useState<boolean | null>(null);
  const [time, setTime] = useState("");
  async function refresh() {
    setOnline(null);
    setOnline(await checkHealth());
    setTime(new Date().toLocaleTimeString("pt-BR"));
  }
  useEffect(() => {
    void refresh();
  }, []);
  return (
    <>
      <header>
        <strong>
          Gestão<span>Flow</span>
        </strong>{" "}
        <small>NWTECH</small>
      </header>
      <main>
        <small>AMBIENTE LOCAL</small>
        <h1>Diagnóstico do sistema</h1>
        <section>
          <div>
            <b>Interface web</b>
            <span>Disponível</span>
          </div>
          <div>
            <b>API do GestãoFlow</b>
            <span role="status" className={online === false ? "error" : ""}>
              {online === null
                ? "Verificando…"
                : online
                  ? "Conectada"
                  : "Indisponível"}
            </span>
          </div>
          <footer>
            {online === false
              ? "Confira o servidor na porta 3000."
              : time
                ? "Última verificação às " + time
                : "Consultando a API…"}
            <button disabled={online === null} onClick={refresh}>
              Verificar novamente
            </button>
          </footer>
        </section>
        <p>
          Este teste verifica a comunicação entre a interface e a API local.
        </p>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Dashboard />);
