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

---

## 🛠️ Tecnologias Utilizadas

- **[React](https://react.dev/)** — Biblioteca para construção da interface de usuário
- **[TypeScript](https://www.typescriptlang.org/)** — Tipagem estática para componentes, DTOs e respostas da API
- **[Vite](https://vitejs.dev/)** — Bundler e servidor de desenvolvimento
- **[React Router DOM](https://reactrouter.com/)** — Roteamento dinâmico entre páginas
- **[Axios](https://axios-http.com/)** — Comunicação HTTP com o back-end
- **CSS3** — Estilização responsiva modularizada por componente e página

---

## 📁 Estrutura do Projeto

```text
fleet-delivery-front/
├── public/
├── src/
│   ├── components/       # Cabeçalho (Header) e rodapé (Footer)
│   ├── pages/
│   │   ├── Delivery/     # Listagem, formulário de criação e detalhes da entrega
│   │   ├── Vehicle/      # Listagem, formulário de veículo e modal de localização
│   │   └── Home.tsx      # Dashboard com apresentação e indicadores
│   ├── service/          # Configuração da instância do Axios (api.ts)
│   ├── types/            # Interfaces e DTOs (Delivery, Vehicle, Coordinate, Props)
│   ├── main.tsx          # Ponto de entrada da aplicação
│   └── routes.tsx        # Definição das rotas do React Router
├── index.html
├── package.json
└── tsconfig.json