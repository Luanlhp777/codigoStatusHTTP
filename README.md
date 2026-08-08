# Códigos de Status HTTP com Node.js e Express

Repositório criado para registrar os estudos sobre códigos de status HTTP aplicados em uma API desenvolvida com Node.js e Express.

Nesta aula, foram praticados diferentes códigos de resposta HTTP, entendendo quando utilizar cada status e como retornar respostas apropriadas para o cliente.

---

## Sobre o projeto

O projeto implementa um servidor Express com diferentes rotas utilizadas para demonstrar códigos de status HTTP.

Entre os principais conceitos trabalhados estão:

- respostas de sucesso
- criação de recursos
- erros de validação
- autenticação
- autorização
- recursos não encontrados
- erros internos
- dados não processáveis

---

## Tecnologias utilizadas

- JavaScript
- Node.js
- Express
- npm
- Nodemon
- Git
- GitHub

---

## Conceitos praticados

- Servidor HTTP com Express
- Rotas
- Métodos `GET` e `POST`
- Request e Response
- `req.body`
- `req.headers`
- JSON
- Validação de dados
- Headers HTTP
- Códigos de status HTTP
- Respostas de sucesso
- Erros do cliente
- Autenticação e autorização
- Estrutura inicial de uma API REST

---

## Estrutura do projeto

```text
codigoStatusHTTP/
├── .gitignore
├── CODIGO DE STATUS HTTP.pdf
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

# Códigos HTTP estudados

## 200 — OK

O status `200` indica que a requisição foi processada com sucesso.

Exemplo:

```javascript
app.get('/usuarios', (req, res) => {
    res.status(200).json({
        mensagem: 'Lista de usuários retornada com sucesso'
    });
});
```

Neste caso, a rota representa uma consulta de usuários.

```text
GET /usuarios
```

Resposta:

```json
{
  "mensagem": "Lista de usuários retornada com sucesso"
}
```

---

## 201 — Created

O status `201` indica que um novo recurso foi criado com sucesso.

Exemplo:

```javascript
app.post('/usuarios', (req, res) => {
    const usuario = req.body;

    res.status(201).json({
        mensagem: 'Usuário criado com sucesso',
        usuario
    });
});
```

Exemplo de requisição:

```json
{
  "nome": "Luan",
  "email": "luan@email.com"
}
```

O servidor recebe os dados através de:

```javascript
req.body
```

---

## 400 — Bad Request

O status `400` indica que existe algum problema na requisição enviada pelo cliente.

No projeto, ele é utilizado para validar os campos de login.

```javascript
app.post('/login', (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({
            erro: "E-mail e senha são obrigatórios."
        });
    }

    res.status(200).json({
        mensagem: 'Login realizado'
    });
});
```

Caso o usuário envie:

```json
{
  "email": ""
}
```

o servidor responde:

```json
{
  "erro": "E-mail e senha são obrigatórios."
}
```

---

## Uso do `return`

Na validação foi utilizado:

```javascript
return res.status(400).json(...)
```

O `return` encerra a execução da função.

Isso impede que o código continue e envie posteriormente uma resposta `200`.

---

## 401 — Unauthorized

O status `401` é utilizado quando uma requisição exige autenticação e o cliente não fornece as credenciais necessárias.

No projeto, a rota `/perfil` verifica um token no header:

```javascript
app.get('/perfil', (req, res) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            erro: 'Token não informado.'
        });
    }

    res.status(200).json({
        mensagem: 'Perfil acessado.'
    });
});
```

O token é obtido através de:

```javascript
req.headers.authorization
```

---

# Headers HTTP

Headers carregam informações adicionais sobre uma requisição.

Exemplo:

```text
Authorization: token-exemplo
```

No Express:

```javascript
const token = req.headers.authorization;
```

Essa estrutura será importante posteriormente para autenticação.

---

## 403 — Forbidden

A rota foi preparada para trabalhar o status `403`:

```javascript
app.get('/admin', (req, res) => {

});
```

O status `403` geralmente representa uma situação em que o cliente está identificado, mas não possui permissão para acessar determinado recurso.

Exemplo futuro:

```text
Usuário autenticado
        ↓
tenta acessar /admin
        ↓
não possui permissão
        ↓
403 Forbidden
```

---

## 404 — Not Found

Também foi preparada uma rota com parâmetro:

```javascript
app.get('/produto/:id', (req, res) => {

});
```

O status `404` é utilizado quando um recurso solicitado não é encontrado.

O trecho:

```text
:id
```

representa um parâmetro de rota.

Posteriormente ele poderá ser obtido utilizando:

```javascript
req.params.id
```

---

## 500 — Internal Server Error

Foi criada uma rota para estudar erros internos:

```javascript
app.get('/erro', (req, res) => {

});
```

O status `500` indica que ocorreu um erro inesperado no servidor.

Exemplo:

```text
Cliente
   ↓
Servidor recebe requisição
   ↓
Erro interno
   ↓
500 Internal Server Error
```

---

## 422 — Unprocessable Entity

Também foi preparada uma rota:

```javascript
app.post('/cadastro', (req, res) => {

});
```

O status `422` pode ser utilizado quando a requisição possui uma estrutura válida, mas os dados não podem ser processados conforme as regras da aplicação.

Exemplo:

```text
email informado corretamente
senha informada corretamente
idade inválida para determinada regra
        ↓
422
```

---

# Resumo dos códigos estudados

| Código | Nome | Uso |
|---|---|---|
| `200` | OK | Requisição realizada com sucesso |
| `201` | Created | Recurso criado com sucesso |
| `400` | Bad Request | Requisição inválida |
| `401` | Unauthorized | Falta autenticação |
| `403` | Forbidden | Sem permissão |
| `404` | Not Found | Recurso não encontrado |
| `422` | Unprocessable Entity | Dados não podem ser processados |
| `500` | Internal Server Error | Erro interno do servidor |

---

# Fluxo de uma requisição

```text
Cliente
   ↓
Requisição HTTP
   ↓
Express
   ↓
Rota
   ↓
Validação / processamento
   ↓
Código HTTP
   ↓
Resposta JSON
```

---

# Estrutura básica de uma resposta

Exemplo:

```javascript
res.status(200).json({
    mensagem: "Operação realizada com sucesso"
});
```

Aqui temos:

```text
res
↓
status HTTP
↓
JSON
```

---

## Inicialização do servidor

O projeto utiliza:

```javascript
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
```

O servidor é executado localmente na porta:

```text
3000
```

Endereço:

```text
http://localhost:3000
```

---

## Como executar

Clone o repositório:

```bash
git clone https://github.com/Luanlhp777/codigoStatusHTTP.git
```

Entre na pasta:

```bash
cd codigoStatusHTTP
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

Para parar o servidor:

```text
Ctrl + C
```

---

## Objetivos da aula

- Compreender os principais códigos HTTP
- Diferenciar respostas de sucesso e erro
- Trabalhar com `res.status()`
- Retornar respostas JSON
- Validar dados recebidos
- Utilizar `req.body`
- Ler headers da requisição
- Entender autenticação e autorização
- Preparar rotas para diferentes cenários de uma API

---

## Evolução do projeto

Nesta etapa foram implementados:

- `200 OK`
- `201 Created`
- `400 Bad Request`
- `401 Unauthorized`

Também foram preparadas rotas para continuar os estudos com:

- `403 Forbidden`
- `404 Not Found`
- `422 Unprocessable Entity`
- `500 Internal Server Error`

---

## Próximos estudos

O projeto poderá evoluir com:

- conclusão das rotas restantes
- `req.params`
- `req.query`
- autenticação real
- tokens
- middleware
- CRUD completo
- banco de dados
- tratamento global de erros
- organização em controllers e routes

---

## Autor

**Luan Araujo**

Estudante de Desenvolvimento de Sistemas

- GitHub: https://github.com/Luanlhp777


---

Projeto acadêmico desenvolvido para prática de códigos de status HTTP, Node.js, Express e fundamentos de APIs REST.