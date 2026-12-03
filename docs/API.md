# Contrato da API (o que o site espera receber)

Se mudar algo aqui, avise as outras duas pessoas.

| Rota | Resposta |
|---|---|
| GET /api/projeto | `{ nome, subtitulo, proposta }` |
| GET /api/conteudos | `[{ id, titulo, texto }]` |
| GET /api/experimentos | `[{ id, nome, descricao, objetivo, materiais: [] }]` |
| GET /api/experimentos/:id | um experimento (mesmos campos) |
| GET /api/experimentos/osmose/pesar?sal=5&momento=final | `{ sal, momento, massa }` |
| GET /api/quiz/inicial ou /final | `[{ pergunta, opcoes: [] }]` (sem a resposta certa) |
| POST /api/quiz/:tipo/corrigir | recebe `{ respostas: [0,2,1] }` e devolve `{ acertos, total, detalhes: [{ pergunta, acertou, correta, explicacao }] }` |
| GET /api/saude | `{ banco: "ok" }` (testa a conexão com o Neon) |
