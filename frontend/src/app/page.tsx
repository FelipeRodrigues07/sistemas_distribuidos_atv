'use client';

import { FormEvent, useState } from 'react';
import styles from './page.module.css';

type MessageState = {
  type: 'success' | 'error' | null;
  text: string;
};

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<MessageState>({
    type: null,
    text: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setMessage({ type: null, text: '' });

    if (!username || !password) {
      setMessage({
        type: 'error',
        text: 'Informe usuário e senha.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3001/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.status === 200) {
        setMessage({
          type: 'success',
          text: 'Login realizado com sucesso!',
        });
      } else if (response.status === 401) {
        setMessage({
          type: 'error',
          text: 'Usuário ou senha inválidos.',
        });
      } else if (response.status === 400) {
        setMessage({
          type: 'error',
          text: 'Requisição inválida. Verifique os dados enviados.',
        });
      } else {
        setMessage({
          type: 'error',
          text: `Erro inesperado (${response.status}).`,
        });
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Erro ao conectar com o servidor.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <h1 className={styles.title}>Sistemas Distribuídos</h1>
        <p className={styles.subtitle}>Login do Ciclo 01</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.label}>
            Usuário
            <input
              className={styles.input}
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Digite o usuário"
            />
          </label>

          <label className={styles.label}>
            Senha
            <input
              className={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Digite a senha"
            />
          </label>

          <button
            className={styles.button}
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        {message.type && (
          <p
            className={
              message.type === 'success'
                ? styles.messageSuccess
                : styles.messageError
            }
          >
            {message.text}
          </p>
        )}

        <div className={styles.hint}>
          <p>Use as credenciais:</p>
          <code>usuario: admin | senha: 123456</code>
        </div>
      </section>
    </main>
  );
}
