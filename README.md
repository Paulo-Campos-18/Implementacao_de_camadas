# Implementação de Camadas

Agenda de compromissos em linha de comando, em TypeScript, organizada em camadas (UI, serviços, repositório e banco de dados PostgreSQL).

## Instalação e preparação do ambiente

1. Clone o repositório e entre na pasta do projeto:

   ```bash
   git clone https://github.com/Paulo-Campos-18/Implementacao_de_camadas.git
   cd Implementacao_de_camadas
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Tenha o **PostgreSQL** instalado e crie um banco de dados chamado `Compromissos` com a tabela:

   ```sql
   CREATE TABLE compromissos (
       id SERIAL PRIMARY KEY,
       inicio TIMESTAMP NOT NULL,
       fim TIMESTAMP NOT NULL,
       descricao TEXT NOT NULL,
       UNIQUE (inicio, fim)
   );
   ```

4. Configure as credenciais por **variáveis de ambiente** (nunca edite senha no código): copie `.env.example` para `.env` e preencha com os dados da sua máquina:

   ```bash
   cp .env.example .env
   ```

   O arquivo `.env` já está no `.gitignore` e não deve ser versionado.

## Execução (no terminal)

- Adicionar um compromisso (data no formato `dd/mm/yyyy`, horários em `hh:mm`):

  ```bash
  npx ts-node main.ts add 'descrição' 'data' 'hora_inicio' 'hora_fim'
  ```

- Listar os compromissos:

  ```bash
  npx ts-node main.ts list
  ```

- Ver mais exemplos:

  ```bash
  npx ts-node main.ts help
  ```
