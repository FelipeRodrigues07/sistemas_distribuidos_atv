## Trabalho - Sistemas Distribuídos - Ciclo 01

### Integrantes

- **Integrante 1**: (preencher nome)
- **Integrante 2**: (preencher nome)
- **Integrante 3**: (preencher nome)
- **Integrante 4**: (preencher nome)

### Tecnologias utilizadas

- **Backend**: NestJS (Node.js / TypeScript)
- **Frontend**: Next.js (React / TypeScript)

---

### Como executar o backend (NestJS)

1. Abra um terminal na pasta `backend`:
   - `cd backend`
2. Instale as dependências (apenas na primeira vez):
   - `npm install`
3. Inicie o servidor em modo desenvolvimento:
   - `npm run start:dev`
4. O backend ficará disponível em:
   - `http://localhost:3001`

#### Endpoint disponível

- **POST** `http://localhost:3001/login`
  - **Body (JSON)**:
    ```json
    {
      "username": "admin",
      "password": "123456"
    }
    ```
  - **Respostas**:
    - `200 OK`: credenciais corretas
    - `401 Unauthorized`: usuário ou senha inválidos
    - `400 Bad Request`: requisição incorreta (ex: campos ausentes)

---

### Como executar o frontend (Next.js)

1. Abra outro terminal na pasta `frontend`:
   - `cd frontend`
2. Instale as dependências (apenas na primeira vez):
   - `npm install`
3. Inicie o servidor de desenvolvimento:
   - `npm run dev`
4. Acesse o frontend no navegador:
   - `http://localhost:3000`

Na tela inicial será exibida a tela de login com:

- Campo de **usuário**
- Campo de **senha** (password)
- Botão **"Entrar"**

Ao clicar em **"Entrar"**, o frontend envia uma requisição **POST** para o backend em `http://localhost:3001/login`.  
As mensagens de **sucesso** ou **erro** são exibidas na própria tela de login, de acordo com o código de resposta HTTP retornado pelo servidor.

---

### Observações

- Não há banco de dados; as credenciais válidas estão **fixas** no código do backend:
  - Usuário: `admin`
  - Senha: `123456`
- Certifique-se de deixar **backend** e **frontend** rodando ao mesmo tempo para que o login funcione corretamente.
