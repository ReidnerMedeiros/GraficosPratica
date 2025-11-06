# Projeto Único - Gráficos (Express + React) - Arquitetura Limpa
Estrutura em português com camadas: `aplicacao`, `dominio`, `infra` e `frontend` (interface).

## Como rodar 
1. Instale dependências do projeto principal (servidor):
   ```bash
   npm install
   ```
2. Entre na pasta frontend e instale dependências:
   ```bash
   cd frontend
   npm install
   ```
3. Build do frontend (gera `frontend/dist`):
   ```bash
   npm run build
   ```
4. Volte para a raiz e inicie o servidor (serve o build do React e a API):
   ```bash
   cd ..
   npm start
   ```
5. Abra http://localhost:4000
