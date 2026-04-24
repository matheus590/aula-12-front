import { useState, useEffect } from 'react';
import styles from './Desafio.module.css';

export function Desafio() {
  const [senha, setSenha] = useState("");
  const [tentativas, setTentativas] = useState(0);
  const [bloqueado, setBloqueado] = useState(false);

  // 1. Efeito de Inicialização
  useEffect(() => {
    console.log("Sistema iniciado.");
  }, []);

  // 2. Efeito de Validação em Tempo Real
  useEffect(() => {
    if (senha === "ADMIN123") {
      alert("Acesso concedido!");
      setTentativas(0);
      setSenha("");
    }
  }, [senha]);

  // 3. Efeito de Bloqueio
  useEffect(() => {
    if (tentativas >= 3) {
      setBloqueado(true);
    }
  }, [tentativas]);

  // 4. Função para o clique do botão
  const validarAcesso = () => {
    // Como o useEffect já lida com o acerto (ADMIN123), 
    // o botão servirá principalmente para registrar os erros.
    if (senha !== "ADMIN123") {
      setTentativas(prev => prev + 1);
      setSenha(""); // Limpa o input para a próxima tentativa
    }
  };

  return (
    <div className={styles.corpo}>
      <div className={styles.terminal}>
        <h1 className={styles.titulo}>SECURITY LOGIN</h1>
        
        <p className={styles.status}>
          Tentativas de erro: <span className={styles.erro}>{tentativas} / 3</span>
        </p>

        <input 
          type="password" 
          placeholder="Digite a senha de acesso..."
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          disabled={bloqueado}
          className={styles.inputSenha}
        />

        <button 
          onClick={validarAcesso} 
          disabled={bloqueado || senha.length === 0} // Evita clique com input vazio
          className={styles.botao}
        >
          {bloqueado ? "SISTEMA TRAVADO" : "TENTAR ACESSO"}
        </button>

        {bloqueado && (
          <p className={styles.aviso}>Contate o administrador do sistema.</p>
        )}
      </div>
    </div>
  );
}