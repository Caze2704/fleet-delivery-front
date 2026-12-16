# 🚚 Fleet Delivery — Front-end

Interface web do sistema **Fleet Delivery**, desenvolvida para centralizar a gestão logística de entregas e veículos. A aplicação permite acompanhar indicadores operacionais em tempo real, cadastrar cargas e frota, alocar veículos disponíveis para transporte, atualizar coordenadas geográficas e controlar todo o ciclo de vida das entregas.

Este projeto consome a API REST desenvolvida em [`fleet-delivery-API`](https://github.com/Caze2704/fleet-delivery-API).

---

## ✨ Funcionalidades

- **Dashboard Inicial (`/`):** Apresentação do sistema com métricas atualizadas automaticamente a partir da API (entregas cadastradas, aguardando coleta, em rota e concluídas).
- **Gestão de Entregas (`/deliveries`):**
  - Listagem de todas as entregas registradas com destino e status atual.
  - Cadastro de novas cargas (`/delivery/create`) com descrição, peso (kg) e coordenadas de destino (latitude e longitude).
  - Tela de detalhes (`/delivery/:id`) para iniciar a rota alocando um veículo disponível, concluir a entrega ou cancelar a operação.
- **Gestão de Veículos (`/vehicles`):**
  - Visualização da frota em cards com placa, modelo, capacidade de carga (kg), coordenadas atuais e status.
  - Cadastro de novos veículos (`/vehicle/create`).
  - Atualização rápida das coordenadas do veículo por meio de modal dedicado.
- **Experiência de Navegação:** Feedback visual de carregamento (`Loading`) durante chamadas assíncronas e página personalizada de erro `404` para rotas inválidas.

---

## 🛠️ Tecnologias Utilizadas

- **[React](https://react.dev/)** — Biblioteca para construção da interface de usuário
- **[TypeScript](https://www.typescriptlang.org/)** — Tipagem estática para componentes, DTOs e respostas da API
- **[Vite](https://vitejs.dev/)** — Bundler e servidor de desenvolvimento
- **[React Router DOM](https://reactrouter.com/)** — Roteamento dinâmico entre páginas
- **[Axios](https://axios-http.com/)** — Comunicação HTTP com o back-end
- **CSS3** — Estilização responsiva e animações modularizadas por componente e página

---

## 📁 Estrutura do Projeto

```text
fleet-delivery-front/
├── public/
├── src/
│   ├── components/       # Cabeçalho (Header), rodapé (Footer) e spinner (Loading)
│   ├── pages/
│   │   ├── Delivery/     # Listagem, formulário de criação e detalhes da entrega
│   │   ├── Vehicle/      # Listagem, formulário de veículo e modal de localização
│   │   ├── Home.tsx      # Dashboard com apresentação e indicadores
│   │   └── NotFound.tsx  # Página 404 para rotas não encontradas
│   ├── service/          # Configuração da instância do Axios (api.ts)
│   ├── types/            # Interfaces e DTOs (Delivery, Vehicle, Coordinate, Props)
│   ├── main.tsx          # Ponto de entrada da aplicação
│   └── routes.tsx        # Definição das rotas do React Router
├── index.html
├── package.json
└── tsconfig.json
```

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior recomendada)
- O back-end **[fleet-delivery-API](https://github.com/Caze2704/fleet-delivery-API)** rodando localmente

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/Caze2704/fleet-delivery-front.git](https://github.com/Caze2704/fleet-delivery-front.git)
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd fleet-delivery-front
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Verifique a URL da API:**
   Confira em `src/service/api.ts` se o `baseURL` aponta para a porta onde a `fleet-delivery-API` está em execução.

5. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

6. **Acesse no navegador:**
   Abra `http://localhost:5173`.

---

## 🔗 Repositório Relacionado

- **Back-end:** [Caze2704/fleet-delivery-API](https://github.com/Caze2704/fleet-delivery-API)

---

## 👨‍💻 Autor

Desenvolvido por **Eduardo Henrique Duarte Galvão** — [@Caze2704](https://github.com/Caze2704)