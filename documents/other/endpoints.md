# Documentação de Endpoints da API

Esta documentação descreve os endpoints da nossa API, mostrando operações de CRUD (Criar, Ler, Atualizar, Deletar) para as as tabelas do sistema.

## Entidades do Banco de Dados

* **`inspection`**: Inspeções realizadas.
* **`place`**: Locais ou prédios.
* **`room_inspection`**: Associação de cômodos a inspeções.
* **`room`**: Detalhes de cômodos.
* **`pathology`**: Patologias ou problemas encontrados.
* **`app_user`**: Usuários do aplicativo (inspetores, administradores, etc.).
* **`manifestation`**: Tipos de manifestações de patologias.
* **`system`**: Sistemas relacionados às manifestações.
* **`position`**: Posições dos usuários.
* **`inspection_type`**: Tipos de inspeção.
* **`inspection_status`**: Status das inspeções.
* **`inspection_address`**: Endereços das inspeções.
* **`photography`**: Registros de fotografias.
* **`pathology_photography`**: Associação entre patologias e fotografias.
* **`place_inspection`**: Associação entre locais e inspeções.
* **`app_user_inspection`**: Associação entre usuários e inspeções.
* **`pathology_room`**: Local das patologias (associação entre patologia e cômodo).

---

## 1. Endpoints de Inspeções (`/inspections`)

### 1.1. Listar todas as inspeções

* **Endereço**: `/api/v1/inspections`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todas as inspeções registradas.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional, se houver autenticação)
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_inspection": 1,
            "title_inspection": "Inspeção Predial A",
            "name_building_inspection": "Edifício Central",
            "start_date_inspection": "2024-05-20T09:00:00Z",
            "conclusion_date_inspection": "2024-05-20T17:00:00Z",
            "floor_plan_inspection": "Planta Baixa A.pdf",
            "id_inspection_type": 1,
            "id_inspection_status": 1,
            "id_inspector_address": 1
        }
    ]
    ```

### 1.2. Recuperar uma inspeção específica

* **Endereço**: `/api/v1/inspections/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de uma inspeção específica pelo seu ID.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional)
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_inspection": 1,
        "title_inspection": "Inspeção Predial A",
        "name_building_inspection": "Edifício Central",
        "start_date_inspection": "2024-05-20T09:00:00Z",
        "conclusion_date_inspection": "2024-05-20T17:00:00Z",
        "floor_plan_inspection": "Planta Baixa A.pdf",
        "id_inspection_type": 1,
        "id_inspection_status": 1,
        "id_inspector_address": 1
    }
    ```

### 1.3. Criar uma nova inspeção

* **Endereço**: `/api/v1/inspections`
* **Método**: `POST`
* **Finalidade**: Cria um novo registro de inspeção.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional)
* **Body**:
    ```json
    {
        "title_inspection": "Nova Inspeção C",
        "name_building_inspection": "Condomínio Horizonte",
        "start_date_inspection": "2024-07-01T08:00:00Z",
        "conclusion_date_inspection": "2024-07-01T18:00:00Z",
        "floor_plan_inspection": "Planta Condominio C.png",
        "id_inspection_type": 1,
        "id_inspection_status": 1,
        "id_inspector_address": 3
    }
    ```
* **Formato de Response**: (201 Created)
    ```json
    {
        "message": "Inspeção criada com sucesso!",
        "id_inspection": 3
    }
    ```

### 1.4. Atualizar uma inspeção existente (Completa)

* **Endereço**: `/api/v1/inspections/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de uma inspeção existente.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional)
* **Body**:
    ```json
    {
        "id_inspection": 1,
        "title_inspection": "Inspeção Predial A - Atualizada",
        "name_building_inspection": "Edifício Central",
        "start_date_inspection": "2024-05-20T09:00:00Z",
        "conclusion_date_inspection": "2024-05-21T10:00:00Z",
        "floor_plan_inspection": "Planta Baixa A.pdf",
        "id_inspection_type": 1,
        "id_inspection_status": 2,
        "id_inspector_address": 1
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Inspeção atualizada com sucesso!",
        "id_inspection": 1
    }
    ```

### 1.5. Atualizar parcialmente uma inspeção existente

* **Endereço**: `/api/v1/inspections/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de uma inspeção existente.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional)
* **Body**:
    ```json
    {
        "conclusion_date_inspection": "2024-05-21T10:00:00Z",
        "id_inspection_status": 2
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Inspeção atualizada parcialmente com sucesso!",
        "id_inspection": 1
    }
    ```

### 1.6. Deletar uma inspeção

* **Endereço**: `/api/v1/inspections/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove uma inspeção do sistema.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional)
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Inspeção deletada com sucesso!"
    }
    ```

---

## 2. Endpoints de Locais (`/places`)

### 2.1. Listar todos os locais

* **Endereço**: `/api/v1/places`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todos os locais registrados.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_place": 1,
            "name_place": "Edifício Central",
            "observation_place": "Prédio comercial de 10 andares."
        }
    ]
    ```

### 2.2. Recuperar um local específico

* **Endereço**: `/api/v1/places/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de um local específico pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_place": 1,
        "name_place": "Edifício Central",
        "observation_place": "Prédio comercial de 10 andares."
    }
    ```

### 2.3. Criar um novo local

* **Endereço**: `/api/v1/places`
* **Método**: `POST`
* **Finalidade**: Adiciona um novo local.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_place": "Casa da Rua Flor",
        "observation_place": "Residência unifamiliar com jardim."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Local criado com sucesso!",
        "id_place": 2
    }
    ```

### 2.4. Atualizar um local existente (Completa)

* **Endereço**: `/api/v1/places/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de um local.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_place": 1,
        "name_place": "Edifício Central - Novo Nome",
        "observation_place": "Prédio comercial de 12 andares, reformado."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Local atualizado com sucesso!",
        "id_place": 1
    }
    ```

### 2.5. Atualizar parcialmente um local existente

* **Endereço**: `/api/v1/places/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de um local.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "observation_place": "Prédio comercial de 12 andares, reformado."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Local atualizado parcialmente com sucesso!",
        "id_place": 1
    }
    ```

### 2.6. Deletar um local

* **Endereço**: `/api/v1/places/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove um local do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Local deletado com sucesso!"
    }
    ```

---

## 3. Endpoints de Cômodos da Inspeção (`/room-inspections`)

### 3.1. Listar todas as associações cômodo-inspeção

* **Endereço**: `/api/v1/room-inspections`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todas as associações entre cômodos e inspeções.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_room_inspection": 1,
            "id_room": 1,
            "id_inspection": 1
        }
    ]
    ```

### 3.2. Recuperar uma associação cômodo-inspeção específica

* **Endereço**: `/api/v1/room-inspections/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de uma associação cômodo-inspeção específica pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_room_inspection": 1,
        "id_room": 1,
        "id_inspection": 1
    }
    ```

### 3.3. Criar uma nova associação cômodo-inspeção

* **Endereço**: `/api/v1/room-inspections`
* **Método**: `POST`
* **Finalidade**: Cria uma nova associação entre um cômodo e uma inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_room": 2,
        "id_inspection": 1
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Associação cômodo-inspeção criada com sucesso!",
        "id_room_inspection": 2
    }
    ```

### 3.4. Atualizar uma associação cômodo-inspeção existente (Completa)

* **Endereço**: `/api/v1/room-inspections/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza os detalhes de uma associação cômodo-inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_room_inspection": 1,
        "id_room": 3,
        "id_inspection": 1
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Associação cômodo-inspeção atualizada com sucesso!",
        "id_room_inspection": 1
    }
    ```

### 3.5. Atualizar parcialmente uma associação cômodo-inspeção existente

* **Endereço**: `/api/v1/room-inspections/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de uma associação cômodo-inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_room": 3
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Associação cômodo-inspeção atualizada parcialmente com sucesso!",
        "id_room_inspection": 1
    }
    ```

### 3.6. Deletar uma associação cômodo-inspeção

* **Endereço**: `/api/v1/room-inspections/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove uma associação cômodo-inspeção do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Associação cômodo-inspeção deletada com sucesso!"
    }
    ```

---

## 4. Endpoints de Cômodos (`/rooms`)

### 4.1. Listar todos os cômodos

* **Endereço**: `/api/v1/rooms`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todos os tipos de cômodos.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_room": 1,
            "name_room": "Cozinha",
            "observation_room": "Cozinha principal."
        }
    ]
    ```

### 4.2. Recuperar um cômodo específico

* **Endereço**: `/api/v1/rooms/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de um cômodo específico pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_room": 1,
        "name_room": "Cozinha",
        "observation_room": "Cozinha principal."
    }
    ```

### 4.3. Criar um novo cômodo

* **Endereço**: `/api/v1/rooms`
* **Método**: `POST`
* **Finalidade**: Adiciona um novo tipo de cômodo.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_room": "Banheiro",
        "observation_room": "Banheiro social."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Cômodo criado com sucesso!",
        "id_room": 2
    }
    ```

### 4.4. Atualizar um cômodo existente (Completa)

* **Endereço**: `/api/v1/rooms/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de um cômodo.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_room": 1,
        "name_room": "Cozinha Grande",
        "observation_room": "Cozinha principal, com ilha."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Cômodo atualizado com sucesso!",
        "id_room": 1
    }
    ```

### 4.5. Atualizar parcialmente um cômodo existente

* **Endereço**: `/api/v1/rooms/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de um cômodo.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "observation_room": "Cozinha principal, com ilha e bancada."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Cômodo atualizado parcialmente com sucesso!",
        "id_room": 1
    }
    ```

### 4.6. Deletar um cômodo

* **Endereço**: `/api/v1/rooms/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove um cômodo do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Cômodo deletado com sucesso!"
    }
    ```

---

## 5. Endpoints de Patologias (`/pathologies`)

### 5.1. Listar todas as patologias

* **Endereço**: `/api/v1/pathologies`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todas as patologias registradas.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_pathology": 1,
            "tower_pathology": "Trinca em Parede",
            "description_pathology": "Trinca horizontal na parede da sala.",
            "date_pathology": "2024-05-20T10:30:00Z",
            "id_app_user": 1,
            "id_manifestation": 1
        }
    ]
    ```

### 5.2. Recuperar uma patologia específica

* **Endereço**: `/api/v1/pathologies/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de uma patologia específica pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_pathology": 1,
        "tower_pathology": "Trinca em Parede",
        "description_pathology": "Trinca horizontal na parede da sala.",
        "date_pathology": "2024-05-20T10:30:00Z",
        "id_app_user": 1,
        "id_manifestation": 1
    }
    ```

### 5.3. Criar uma nova patologia

* **Endereço**: `/api/v1/pathologies`
* **Método**: `POST`
* **Finalidade**: Registra uma nova patologia.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "tower_pathology": "Infiltração no Teto",
        "description_pathology": "Mancha úmida e gotejamento no teto do banheiro.",
        "date_pathology": "2024-05-29T14:00:00Z",
        "id_app_user": 2,
        "id_manifestation": 2
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Patologia criada com sucesso!",
        "id_pathology": 2
    }
    ```

### 5.4. Atualizar uma patologia existente (Completa)

* **Endereço**: `/api/v1/pathologies/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de uma patologia.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_pathology": 1,
        "tower_pathology": "Trinca em Parede - Resolvida",
        "description_pathology": "Trinca horizontal na parede da sala. Reparo realizado.",
        "date_pathology": "2024-05-25T11:00:00Z",
        "id_app_user": 1,
        "id_manifestation": 1
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Patologia atualizada com sucesso!",
        "id_pathology": 1
    }
    ```

### 5.5. Atualizar parcialmente uma patologia existente

* **Endereço**: `/api/v1/pathologies/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de uma patologia.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "description_pathology": "Trinca horizontal na parede da sala. Reparo realizado."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Patologia atualizada parcialmente com sucesso!",
        "id_pathology": 1
    }
    ```

### 5.6. Deletar uma patologia

* **Endereço**: `/api/v1/pathologies/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove uma patologia do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Patologia deletada com sucesso!"
    }
    ```

---

## 6. Endpoints de Usuários do Aplicativo (`/app-users`)

### 6.1. Listar todos os usuários

* **Endereço**: `/api/v1/app-users`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todos os usuários do aplicativo.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_app_user": 1,
            "name_app_user": "João Silva",
            "surname_app_user": "Pereira",
            "email_app_user": "joao.silva@example.com",
            "password_app_user": "hashed_password_1",
            "admin_app_user": true,
            "id_position": 1
        }
    ]
    ```

### 6.2. Recuperar um usuário específico

* **Endereço**: `/api/v1/app-users/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de um usuário específico pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_app_user": 1,
        "name_app_user": "João Silva",
        "surname_app_user": "Pereira",
        "email_app_user": "joao.silva@example.com",
        "password_app_user": "hashed_password_1",
        "admin_app_user": true,
        "id_position": 1
    }
    ```

### 6.3. Criar um novo usuário

* **Endereço**: `/api/v1/app-users`
* **Método**: `POST`
* **Finalidade**: Registra um novo usuário no aplicativo.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_app_user": "Maria",
        "surname_app_user": "Souza",
        "email_app_user": "maria.souza@example.com",
        "password_app_user": "senha_segura_aqui",
        "admin_app_user": false,
        "id_position": 2
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Usuário criado com sucesso!",
        "id_app_user": 2
    }
    ```

### 6.4. Atualizar um usuário existente (Completa)

* **Endereço**: `/api/v1/app-users/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de um usuário.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_app_user": 1,
        "name_app_user": "João Silva Atualizado",
        "surname_app_user": "Pereira",
        "email_app_user": "joao.silva.novo@example.com",
        "password_app_user": "new_hashed_password",
        "admin_app_user": true,
        "id_position": 1
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Usuário atualizado com sucesso!",
        "id_app_user": 1
    }
    ```

### 6.5. Atualizar parcialmente um usuário existente

* **Endereço**: `/api/v1/app-users/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de um usuário.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "email_app_user": "joao.silva.novo@example.com"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Usuário atualizado parcialmente com sucesso!",
        "id_app_user": 1
    }
    ```

### 6.6. Deletar um usuário

* **Endereço**: `/api/v1/app-users/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove um usuário do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Usuário deletado com sucesso!"
    }
    ```

---

## 7. Endpoints de Manifestações (`/manifestations`)

### 7.1. Listar todas as manifestações

* **Endereço**: `/api/v1/manifestations`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todos os tipos de manifestações.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_manifestation": 1,
            "name_manifestation": "Trinca",
            "description_manifestation": "Abertura em superfícies de paredes ou tetos.",
            "id_system": 1
        }
    ]
    ```

### 7.2. Recuperar uma manifestação específica

* **Endereço**: `/api/v1/manifestations/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de uma manifestação específica pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_manifestation": 1,
        "name_manifestation": "Trinca",
        "description_manifestation": "Abertura em superfícies de paredes ou tetos.",
        "id_system": 1
    }
    ```

### 7.3. Criar uma nova manifestação

* **Endereço**: `/api/v1/manifestations`
* **Método**: `POST`
* **Finalidade**: Adiciona um novo tipo de manifestação.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_manifestation": "Infiltração",
        "description_manifestation": "Penetração de líquidos em estruturas.",
        "id_system": 2
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Manifestação criada com sucesso!",
        "id_manifestation": 2
    }
    ```

### 7.4. Atualizar uma manifestação existente (Completa)

* **Endereço**: `/api/v1/manifestations/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de uma manifestação.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_manifestation": 1,
        "name_manifestation": "Trinca Superficial",
        "description_manifestation": "Abertura superficial em superfícies de paredes ou tetos.",
        "id_system": 1
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Manifestação atualizada com sucesso!",
        "id_manifestation": 1
    }
    ```

### 7.5. Atualizar parcialmente uma manifestação existente

* **Endereço**: `/api/v1/manifestations/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de uma manifestação.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "description_manifestation": "Abertura superficial em superfícies de paredes ou tetos, de fácil reparo."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Manifestação atualizada parcialmente com sucesso!",
        "id_manifestation": 1
    }
    ```

### 7.6. Deletar uma manifestação

* **Endereço**: `/api/v1/manifestations/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove uma manifestação do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Manifestação deletada com sucesso!"
    }
    ```

---

## 8. Endpoints de Sistemas (`/systems`)

### 8.1. Listar todos os sistemas

* **Endereço**: `/api/v1/systems`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todos os sistemas.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_system": 1,
            "name_system": "Estrutural"
        }
    ]
    ```

### 8.2. Recuperar um sistema específico

* **Endereço**: `/api/v1/systems/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de um sistema específico pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_system": 1,
        "name_system": "Estrutural"
    }
    ```

### 8.3. Criar um novo sistema

* **Endereço**: `/api/v1/systems`
* **Método**: `POST`
* **Finalidade**: Adiciona um novo sistema.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_system": "Hidráulico"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Sistema criado com sucesso!",
        "id_system": 2
    }
    ```

### 8.4. Atualizar um sistema existente (Completa)

* **Endereço**: `/api/v1/systems/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de um sistema.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_system": 1,
        "name_system": "Estrutural Reforçado"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Sistema atualizado com sucesso!",
        "id_system": 1
    }
    ```

### 8.5. Atualizar parcialmente um sistema existente

* **Endereço**: `/api/v1/systems/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de um sistema.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_system": "Estrutural Principal"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Sistema atualizado parcialmente com sucesso!",
        "id_system": 1
    }
    ```

### 8.6. Deletar um sistema

* **Endereço**: `/api/v1/systems/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove um sistema do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Sistema deletado com sucesso!"
    }
    ```

---

## 9. Endpoints de Posições (`/positions`)

### 9.1. Listar todas as posições

* **Endereço**: `/api/v1/positions`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todas as posições de usuários.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_position": 1,
            "name_position": "Administrador",
            "observation_position": "Acesso total ao sistema."
        }
    ]
    ```

### 9.2. Recuperar uma posição específica

* **Endereço**: `/api/v1/positions/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de uma posição específica pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_position": 1,
        "name_position": "Administrador",
        "observation_position": "Acesso total ao sistema."
    }
    ```

### 9.3. Criar uma nova posição

* **Endereço**: `/api/v1/positions`
* **Método**: `POST`
* **Finalidade**: Adiciona uma nova posição.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_position": "Inspetor",
        "observation_position": "Acesso para realizar e documentar inspeções."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Posição criada com sucesso!",
        "id_position": 2
    }
    ```

### 9.4. Atualizar uma posição existente (Completa)

* **Endereço**: `/api/v1/positions/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de uma posição.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_position": 1,
        "name_position": "Administrador Chefe",
        "observation_position": "Acesso total e gerenciamento de usuários."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Posição atualizada com sucesso!",
        "id_position": 1
    }
    ```

### 9.5. Atualizar parcialmente uma posição existente

* **Endereço**: `/api/v1/positions/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de uma posição.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "observation_position": "Acesso total e gerenciamento avançado de usuários."
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Posição atualizada parcialmente com sucesso!",
        "id_position": 1
    }
    ```

### 9.6. Deletar uma posição

* **Endereço**: `/api/v1/positions/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove uma posição do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Posição deletada com sucesso!"
    }
    ```

---

## 10. Endpoints de Tipos de Inspeção (`/inspection-types`)

### 10.1. Listar todos os tipos de inspeção

* **Endereço**: `/api/v1/inspection-types`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todos os tipos de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_inspection_type": 1,
            "name_inspection_type": "Inspeção Predial Geral"
        }
    ]
    ```

### 10.2. Recuperar um tipo de inspeção específico

* **Endereço**: `/api/v1/inspection-types/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de um tipo de inspeção específico pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_inspection_type": 1,
        "name_inspection_type": "Inspeção Predial Geral"
    }
    ```

### 10.3. Criar um novo tipo de inspeção

* **Endereço**: `/api/v1/inspection-types`
* **Método**: `POST`
* **Finalidade**: Adiciona um novo tipo de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_inspection_type": "Vistoria de Entrega de Obra"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Tipo de inspeção criada com sucesso!",
        "id_inspection_type": 2
    }
    ```

### 10.4. Atualizar um tipo de inspeção existente (Completa)

* **Endereço**: `/api/v1/inspection-types/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de um tipo de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_inspection_type": 1,
        "name_inspection_type": "Inspeção Predial Detalhada"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Tipo de inspeção atualizado com sucesso!",
        "id_inspection_type": 1
    }
    ```

### 10.5. Atualizar parcialmente um tipo de inspeção existente

* **Endereço**: `/api/v1/inspection-types/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de um tipo de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_inspection_type": "Inspeção Predial Simplificada"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Tipo de inspeção atualizado parcialmente com sucesso!",
        "id_inspection_type": 1
    }
    ```

### 10.6. Deletar um tipo de inspeção

* **Endereço**: `/api/v1/inspection-types/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove um tipo de inspeção do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Tipo de inspeção deletado com sucesso!"
    }
    ```

---

## 11. Endpoints de Status de Inspeção (`/inspection-statuses`)

### 11.1. Listar todos os status de inspeção

* **Endereço**: `/api/v1/inspection-statuses`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todos os status possíveis para uma inspeção.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_inspection_status": 1,
            "name_inspection_status": "Pendente"
        }
    ]
    ```

### 11.2. Recuperar um status de inspeção específico

* **Endereço**: `/api/v1/inspection-statuses/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de um status de inspeção específico pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_inspection_status": 1,
        "name_inspection_status": "Pendente"
    }
    ```

### 11.3. Criar um novo status de inspeção

* **Endereço**: `/api/v1/inspection-statuses`
* **Método**: `POST`
* **Finalidade**: Adiciona um novo status de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_inspection_status": "Concluída"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Status de inspeção criado com sucesso!",
        "id_inspection_status": 2
    }
    ```

### 11.4. Atualizar um status de inspeção existente (Completa)

* **Endereço**: `/api/v1/inspection-statuses/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de um status de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_inspection_status": 1,
        "name_inspection_status": "Em Andamento"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Status de inspeção atualizado com sucesso!",
        "id_inspection_status": 1
    }
    ```

### 11.5. Atualizar parcialmente um status de inspeção existente

* **Endereço**: `/api/v1/inspection-statuses/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de um status de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "name_inspection_status": "Revisão"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Status de inspeção atualizado parcialmente com sucesso!",
        "id_inspection_status": 1
    }
    ```

### 11.6. Deletar um status de inspeção

* **Endereço**: `/api/v1/inspection-statuses/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove um status de inspeção do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Status de inspeção deletado com sucesso!"
    }
    ```

---

## 12. Endpoints de Endereços de Inspeção (`/inspection-addresses`)

### 12.1. Listar todos os endereços de inspeção

* **Endereço**: `/api/v1/inspection-addresses`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todos os endereços de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_inspection_address": 1,
            "cep_inspection_address": "01000-000",
            "state_inspection_address": "SP",
            "neighborhood_inspection_address": "Centro",
            "street_inspection_address": "Rua Exemplo",
            "number_inspection_address": "123"
        }
    ]
    ```

### 12.2. Recuperar um endereço de inspeção específico

* **Endereço**: `/api/v1/inspection-addresses/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de um endereço de inspeção específico pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_inspection_address": 1,
        "cep_inspection_address": "01000-000",
        "state_inspection_address": "SP",
        "neighborhood_inspection_address": "Centro",
        "street_inspection_address": "Rua Exemplo",
        "number_inspection_address": "123"
    }
    ```

### 12.3. Criar um novo endereço de inspeção

* **Endereço**: `/api/v1/inspection-addresses`
* **Método**: `POST`
* **Finalidade**: Adiciona um novo endereço de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "cep_inspection_address": "02000-000",
        "state_inspection_address": "RJ",
        "neighborhood_inspection_address": "Copacabana",
        "street_inspection_address": "Avenida Atlântica",
        "number_inspection_address": "456"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Endereço de inspeção criado com sucesso!",
        "id_inspection_address": 2
    }
    ```

### 12.4. Atualizar um endereço de inspeção existente (Completa)

* **Endereço**: `/api/v1/inspection-addresses/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza todos os detalhes de um endereço de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_inspection_address": 1,
        "cep_inspection_address": "01001-001",
        "state_inspection_address": "SP",
        "neighborhood_inspection_address": "Centro",
        "street_inspection_address": "Rua Exemplo Nova",
        "number_inspection_address": "123B"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Endereço de inspeção atualizado com sucesso!",
        "id_inspection_address": 1
    }
    ```

### 12.5. Atualizar parcialmente um endereço de inspeção existente

* **Endereço**: `/api/v1/inspection-addresses/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de um endereço de inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "number_inspection_address": "123C"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Endereço de inspeção atualizado parcialmente com sucesso!",
        "id_inspection_address": 1
    }
    ```

### 12.6. Deletar um endereço de inspeção

* **Endereço**: `/api/v1/inspection-addresses/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove um endereço de inspeção do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Endereço de inspeção deletado com sucesso!"
    }
    ```

---

## 13. Endpoints de Fotografias (`/photographies`)

### 13.1. Listar todas as fotografias

* **Endereço**: `/api/v1/photographies`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todas as fotografias registradas.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_photography": 1,
            "path_photography": "/uploads/images/foto_trinca_1.jpg"
        }
    ]
    ```

### 13.2. Recuperar uma fotografia específica

* **Endereço**: `/api/v1/photographies/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de uma fotografia específica pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_photography": 1,
        "path_photography": "/uploads/images/foto_trinca_1.jpg"
    }
    ```

### 13.3. Criar uma nova fotografia

* **Endereço**: `/api/v1/photographies`
* **Método**: `POST`
* **Finalidade**: Envia e registra uma nova fotografia.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "path_photography": "/uploads/images/nova_foto_2.png"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Fotografia registrada com sucesso!",
        "id_photography": 2
    }
    ```

### 13.4. Atualizar uma fotografia existente (Completa)

* **Endereço**: `/api/v1/photographies/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza o caminho de uma fotografia.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_photography": 1,
        "path_photography": "/uploads/images/foto_trinca_1_atualizada.jpg"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Fotografia atualizada com sucesso!",
        "id_photography": 1
    }
    ```

### 13.5. Atualizar parcialmente uma fotografia existente

* **Endereço**: `/api/v1/photographies/:id`
* **Método**: `PATCH`
* **Finalidade**: Atualiza parte dos detalhes de uma fotografia.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "path_photography": "/uploads/images/foto_trinca_1_revisada.jpg"
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Fotografia atualizada parcialmente com sucesso!",
        "id_photography": 1
    }
    ```

### 13.6. Deletar uma fotografia

* **Endereço**: `/api/v1/photographies/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove uma fotografia do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Fotografia deletada com sucesso!"
    }
    ```

---

## 14. Endpoints de Associação Patologia-Fotografia (`/pathology-photographies`)

### 14.1. Listar todas as associações patologia-fotografia

* **Endereço**: `/api/v1/pathology-photographies`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todas as associações entre patologias e fotografias.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_pathology_photography": 1,
            "id_pathology": 1,
            "id_photography": 1
        }
    ]
    ```

### 14.2. Recuperar uma associação patologia-fotografia específica

* **Endereço**: `/api/v1/pathology-photographies/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de uma associação patologia-fotografia específica pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_pathology_photography": 1,
        "id_pathology": 1,
        "id_photography": 1
    }
    ```

### 14.3. Criar uma nova associação patologia-fotografia

* **Endereço**: `/api/v1/pathology-photographies`
* **Método**: `POST`
* **Finalidade**: Associa uma fotografia a uma patologia.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_pathology": 1,
        "id_photography": 2
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Associação patologia-fotografia criada com sucesso!",
        "id_pathology_photography": 2
    }
    ```

### 14.4. Atualizar uma associação patologia-fotografia existente (Completa)

* **Endereço**: `/api/v1/pathology-photographies/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza os detalhes de uma associação patologia-fotografia.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_pathology_photography": 1,
        "id_pathology": 2,
        "id_photography": 1
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Associação patologia-fotografia atualizada com sucesso!",
        "id_pathology_photography": 1
    }
    ```

### 14.5. Deletar uma associação patologia-fotografia

* **Endereço**: `/api/v1/pathology-photographies/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove uma associação patologia-fotografia do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Associação patologia-fotografia deletada com sucesso!"
    }
    ```

---

## 15. Endpoints de Associação Local-Inspeção (`/place-inspections`)

### 15.1. Listar todas as associações local-inspeção

* **Endereço**: `/api/v1/place-inspections`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todas as associações entre locais e inspeções.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_place_inspection": 1,
            "id_place": 1,
            "id_inspection": 1
        }
    ]
    ```

### 15.2. Recuperar uma associação local-inspeção específica

* **Endereço**: `/api/v1/place-inspections/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de uma associação local-inspeção específica pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_place_inspection": 1,
        "id_place": 1,
        "id_inspection": 1
    }
    ```

### 15.3. Criar uma nova associação local-inspeção

* **Endereço**: `/api/v1/place-inspections`
* **Método**: `POST`
* **Finalidade**: Associa um local a uma inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_place": 2,
        "id_inspection": 1
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Associação local-inspeção criada com sucesso!",
        "id_place_inspection": 2
    }
    ```

### 15.4. Atualizar uma associação local-inspeção existente (Completa)

* **Endereço**: `/api/v1/place-inspections/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza os detalhes de uma associação local-inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_place_inspection": 1,
        "id_place": 3,
        "id_inspection": 1
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Associação local-inspeção atualizada com sucesso!",
        "id_place_inspection": 1
    }
    ```

### 15.5. Deletar uma associação local-inspeção

* **Endereço**: `/api/v1/place-inspections/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove uma associação local-inspeção do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Associação local-inspeção deletada com sucesso!"
    }
    ```

---

## 16. Endpoints de Associação Usuário-Inspeção (`/app-user-inspections`)

### 16.1. Listar todas as associações usuário-inspeção

* **Endereço**: `/api/v1/app-user-inspections`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todas as associações entre usuários e inspeções.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_app_user_inspection": 1,
            "id_app_user": 1,
            "id_inspection": 1
        }
    ]
    ```

### 16.2. Recuperar uma associação usuário-inspeção específica

* **Endereço**: `/api/v1/app-user-inspections/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de uma associação usuário-inspeção específica pelo seu ID.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_app_user_inspection": 1,
        "id_app_user": 1,
        "id_inspection": 1
    }
    ```

### 16.3. Criar uma nova associação usuário-inspeção

* **Endereço**: `/api/v1/app-user-inspections`
* **Método**: `POST`
* **Finalidade**: Associa um usuário a uma inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_app_user": 1,
        "id_inspection": 2
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Associação usuário-inspeção criada com sucesso!",
        "id_app_user_inspection": 2
    }
    ```

### 16.4. Atualizar uma associação usuário-inspeção existente (Completa)

* **Endereço**: `/api/v1/app-user-inspections/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza os detalhes de uma associação usuário-inspeção.
* **Header**: `Content-Type: application/json`
* **Body**:
    ```json
    {
        "id_app_user_inspection": 1,
        "id_app_user": 2,
        "id_inspection": 1
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Associação usuário-inspeção atualizada com sucesso!",
        "id_app_user_inspection": 1
    }
    ```

### 16.5. Deletar uma associação usuário-inspeção

* **Endereço**: `/api/v1/app-user-inspections/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove uma associação usuário-inspeção do sistema.
* **Header**: `Content-Type: application/json`
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Associação usuário-inspeção deletada com sucesso!"
    }
    ```

---

## 17. Endpoints de Associação Patologia-Cômodo (`/pathology-rooms`)

### 17.1. Listar todas as associações patologia-cômodo

* **Endereço**: `/api/v1/pathology-rooms`
* **Método**: `GET`
* **Finalidade**: Recupera uma lista de todas as associações entre patologias e cômodos.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional, se houver autenticação)
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    [
        {
            "id_pathology_room": 1,
            "id_pathology": 1,
            "id_room": 1
        },
        {
            "id_pathology_room": 2,
            "id_pathology": 2,
            "id_room": 3
        }
    ]
    ```

### 17.2. Recuperar uma associação patologia-cômodo específica

* **Endereço**: `/api/v1/pathology-rooms/:id`
* **Método**: `GET`
* **Finalidade**: Recupera os detalhes de uma associação patologia-cômodo específica pelo seu ID.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional)
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "id_pathology_room": 1,
        "id_pathology": 1,
        "id_room": 1
    }
    ```

### 17.3. Criar uma nova associação patologia-cômodo

* **Endereço**: `/api/v1/pathology-rooms`
* **Método**: `POST`
* **Finalidade**: Cria uma nova associação entre uma patologia e um cômodo.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional)
* **Body**:
    ```json
    {
        "id_pathology": 3,
        "id_room": 2
    }
    ```
* **Formato de Response**: (201 Created)
    ```json
    {
        "message": "Associação patologia-cômodo criada com sucesso!",
        "id_pathology_room": 3
    }
    ```

### 17.4. Atualizar uma associação patologia-cômodo existente (Completa)

* **Endereço**: `/api/v1/pathology-rooms/:id`
* **Método**: `PUT`
* **Finalidade**: Atualiza os detalhes de uma associação patologia-cômodo existente.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional)
* **Body**:
    ```json
    {
        "id_pathology_room": 1,
        "id_pathology": 1,
        "id_room": 4
    }
    ```
* **Formato de Response**:
    ```json
    {
        "message": "Associação patologia-cômodo atualizada com sucesso!",
        "id_pathology_room": 1
    }
    ```

### 17.5. Deletar uma associação patologia-cômodo

* **Endereço**: `/api/v1/pathology-rooms/:id`
* **Método**: `DELETE`
* **Finalidade**: Remove uma associação patologia-cômodo do sistema.
* **Header**:
    * `Content-Type`: `application/json`
    * `Authorization`: `Bearer <token_de_autenticacao>` (Opcional)
* **Body**: (Nenhum)
* **Formato de Response**:
    ```json
    {
        "message": "Associação patologia-cômodo deletada com sucesso!"
    }
    ```