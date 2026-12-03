# Como o grupo trabalha junto

## Quem faz o quê
| Pessoa | Parte | Arquivos que só ela mexe |
|---|---|---|
| 1 | **Banco** (Neon) | `db.js`, `banco/` |
| 2 | **API** (servidor) | `server.js`, `rotas/` |
| 3 | **Estilo** (site) | `public/` |

O contrato da API está em `docs/API.md`. Enquanto ele não mudar, cada uma trabalha sem esperar as outras.

## Primeiro dia
1. **Pessoa 1:** cria o projeto no Neon, copia a string de conexão, roda `npm run banco` e manda a string para as outras duas em mensagem privada.
2. **Todas:** `git clone`, `npm install`, copiam `.env.example` para `.env` e colam a string.
3. **Todas:** rodam `npm start` e abrem http://localhost:3000. Para testar a conexão: http://localhost:3000/api/saude

## Git: o passo a passo
1. Quem criou o repositório vai em **Settings → Collaborators** e adiciona as outras duas.
2. Cada pessoa trabalha na sua branch:
   `git checkout -b banco` (ou `api`, ou `estilo`)
3. Antes de começar o dia: `git pull origin main`
4. Ao terminar uma parte:
   `git add .` → `git commit -m "o que fiz"` → `git push origin nome-da-branch`
5. No GitHub, abra um **Pull Request**. Outra pessoa olha e clica em **Merge**.
6. Depois do merge, todas rodam `git pull origin main`.

## Regras
- Cada uma mexe só nos seus arquivos. Se precisar mudar algo de outra pessoa, peça no grupo.
- **Nunca** envie o `.env` ao GitHub. Ele já está no `.gitignore`.
- Commits pequenos e com mensagem clara.
- Use a aba **Issues** do GitHub como lista de tarefas.

## Publicar (Render)
No Render, adicione a variável `DATABASE_URL` com a string do Neon. Build: `npm install`. Start: `npm start`.
A cada merge na `main`, o Render atualiza o site.
