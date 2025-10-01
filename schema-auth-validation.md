```mermaid
sequenceDiagram
    participant U as Usuário
    participant A as Aplicação Angular
    participant B as Backend (API)

    U->>A: Acessa uma rota
    A->>A: Verifica se há token armazenado
    alt Token inexistente ou inválido
        A-->>U: Redireciona para /login
    else Token presente
        A->>B: Requisição ao endpoint /protected
        B-->>A: 200 OK (token válido)
        A-->>U: Acesso à rota desejada
    else Token inválido
        A->>B: Requisição ao endpoint /protected
        B-->>A: 401 Unauthorized
        A-->>U: Redireciona para /login
    end
```
