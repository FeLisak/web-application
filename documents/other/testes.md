# Documentação de testes unitários dos endpoints 

Esta documentação descreve os testes unitários dos endpoints criados no nosso banco de dados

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

# MODELS


## userModel

| Método             | Teste                                             | Etapas                                                                 | Resultado Esperado                                 |
|--------------------|---------------------------------------------------|------------------------------------------------------------------------|----------------------------------------------------|
| `getAllUser()`     | Deve obter todas os usuários                      | Chamar `userModel.getAllUser()` e verificar a lista retornada          | Todos os usuários são exibidos                     |
| `getUserById(id)`  | Deve obter um usuário pelo ID                     | Chamar `userModel.getUserById(id)` e verificar o usuário retornado     | O usuário correto é exibido                        |
| `createUser(data)` | Deve criar um novo usuário                        | Chamar `userModel.createUser(data)` e verificar o usuário criado       | O usuário é criado e retornado corretamente        |
| `updateUser(id, data)` | Deve atualizar um usuário                     | Chamar `userModel.updateUser(id, data)` e verificar a atualização      | O usuário é atualizado e retornado corretamente    |
| `deleteUserById(id)` | Deve deletar um usuário                         | Chamar `userModel.deleteUserById(id)` e verificar se a deleção foi bem-sucedida| O usuário é removido (retorna `true`)              |


## systemModel

| Método             | Teste                                             | Etapas                                                                 | Resultado Esperado                                 |
|--------------------|---------------------------------------------------|------------------------------------------------------------------------|----------------------------------------------------|
| `getAllSystem()`   | Deve obter todos os sistemas                      | Chamar `systemModel.getAllSystem()` e verificar a lista retornada      | Todos os sistemas são exibidos                     |
| `getSystemById(id)`| Deve obter um sistema pelo ID                     | Chamar `systemModel.getSystemById(id)` e verificar o sistema retornado | O sistema correto é exibido                        |
| `createSystem(data)`| Deve criar um novo sistema                       | Chamar `systemModel.createSystem(data)` e verificar o sistema criado   | O sistema é criado e retornado corretamente        |
| `updateSystem(id, data)`| Deve atualizar um sistema                     | Chamar `systemModel.updateSystem(id, data)` e verificar a atualização  | O sistema é atualizado e retornado corretamente    |
| `deleteSystemById(id)`| Deve deletar um sistema                         | Chamar `systemModel.deleteSystemById(id)` e verificar se a deleção foi bem-sucedida| O sistema é removido (retorna `true`)              |


## roomInspectionModel

| Método                    | Teste                                                     | Etapas                                                                 | Resultado Esperado                                                 |
|---------------------------|-----------------------------------------------------------|------------------------------------------------------------------------|--------------------------------------------------------------------|
| `getAllRoomInspections()` | Deve obter todas as inspeções de sala                     | Chamar `roomInspectionModel.getAllRoomInspections()` e verificar a lista retornada| Todas as inspeções de sala são exibidas                            |
| `getRoomInspectionById(id)`| Deve obter uma inspeção de sala pelo ID                 | Chamar `roomInspectionModel.getRoomInspectionById(id)` e verificar a inspeção de sala retornada| A inspeção de sala correta é exibida                               |
| `createRoomInspection(data)`| Deve criar uma nova inspeção de sala                   | Chamar `roomInspectionModel.createRoomInspection(data)` e verificar a inspeção de sala criada| A inspeção de sala é criada e retornada corretamente               |
| `updateRoomInspection(id, data)`| Deve atualizar uma inspeção de sala                 | Chamar `roomInspectionModel.updateRoomInspection(id, data)` e verificar a atualização| A inspeção de sala é atualizada e retornada corretamente           |
| `deleteRoomInspectionById(id)`| Deve deletar uma inspeção de sala                   | Chamar `roomInspectionModel.deleteRoomInspectionById(id)` e verificar se a deleção foi bem-sucedida| A inspeção de sala é removida (retorna `true`)                     |

## roomModel

| Método             | Teste                                     | Etapas                                                                 | Resultado Esperado                            |
|--------------------|-------------------------------------------|------------------------------------------------------------------------|-----------------------------------------------|
| `getAllRooms()`    | Deve obter todas as salas                 | Chamar `roomModel.getAllRooms()` e verificar a lista retornada         | Todas as salas são exibidas                   |
| `getRoomById(id)`  | Deve obter uma sala pelo ID               | Chamar `roomModel.getRoomById(id)` e verificar a sala retornada        | A sala correta é exibida                      |
| `createRoom(data)` | Deve criar uma nova sala                  | Chamar `roomModel.createRoom(data)` e verificar a sala criada          | A sala é criada e retornada corretamente      |
| `updateRoom(id, data)` | Deve atualizar uma sala               | Chamar `roomModel.updateRoom(id, data)` e verificar a atualização      | A sala é atualizada e retornada corretamente  |
| `deleteRoomById(id)` | Deve deletar uma sala                   | Chamar `roomModel.deleteRoomById(id)` e verificar se a deleção foi bem-sucedida| A sala é removida (retorna `true`)            |



## positionModel

| Método                 | Teste                                       | Etapas                                                                 | Resultado Esperado                            |
|------------------------|---------------------------------------------|------------------------------------------------------------------------|-----------------------------------------------|
| `getAllPositions()`    | Deve obter todas as posições                | Chamar `positionModel.getAllPositions()` e verificar a lista retornada | Todas as posições são exibidas                |
| `getPositionById(id)`  | Deve obter uma posição pelo ID              | Chamar `positionModel.getPositionById(id)` e verificar a posição retornada| A posição correta é exibida                   |
| `createPosition(data)` | Deve criar uma nova posição                 | Chamar `positionModel.createPosition(data)` e verificar a posição criada| A posição é criada e retornada corretamente   |
| `updatePosition(id, data)` | Deve atualizar uma posição              | Chamar `positionModel.updatePosition(id, data)` e verificar a atualização| A posição é atualizada e retornada corretamente|
| `deletePositionById(id)` | Deve deletar uma posição                  | Chamar `positionModel.deletePositionById(id)` e verificar se a deleção foi bem-sucedida| A posição é removida (retorna `true`)         |


## placeInspectionModel

| Método                      | Teste                                                     | Etapas                                                                 | Resultado Esperado                                         |
|-----------------------------|-----------------------------------------------------------|------------------------------------------------------------------------|------------------------------------------------------------|
| `getAllPlaceInspections()`  | Deve obter todos os lugares de inspeção                   | Chamar `placeInspectionModel.getAllPlaceInspections()` e verificar a lista retornada| Todos os lugares de inspeção são exibidos                  |
| `getPlaceInspectionById(id)`| Deve obter um lugar de inspeção pelo ID                 | Chamar `placeInspectionModel.getPlaceInspectionById(id)` e verificar o lugar de inspeção retornado| O lugar de inspeção correto é exibido                      |
| `createPlaceInspection(data)`| Deve criar um novo lugar de inspeção                   | Chamar `placeInspectionModel.createPlaceInspection(data)` e verificar o lugar de inspeção criado| O lugar de inspeção é criado e retornado corretamente      |
| `updatePlaceInspection(id, data)`| Deve atualizar um lugar de inspeção                | Chamar `placeInspectionModel.updatePlaceInspection(id, data)` e verificar a atualização| O lugar de inspeção é atualizado e retornado corretamente  |
| `deletePlaceInspectionById(id)`| Deve deletar um lugar de inspeção                   | Chamar `placeInspectionModel.deletePlaceInspectionById(id)` e verificar se a deleção foi bem-sucedida| O lugar de inspeção é removido (retorna `true`)            |


## placeModel

| Método             | Teste                                       | Etapas                                                                 | Resultado Esperado                            |
|--------------------|---------------------------------------------|------------------------------------------------------------------------|-----------------------------------------------|
| `getAllPlaces()`   | Deve obter todos os lugares                 | Chamar `placeModel.getAllPlaces()` e verificar a lista retornada       | Todos os lugares são exibidos                 |
| `getPlaceById(id)` | Deve obter um lugar pelo ID                 | Chamar `placeModel.getPlaceById(id)` e verificar o lugar retornado     | O lugar correto foi exibido                   |
| `createPlace(data)`| Deve criar um novo lugar                    | Chamar `placeModel.createPlace(data)` e verificar o lugar criado       | O lugar é criado e retornado corretamente     |
| `updatePlace(id, data)`| Deve atualizar um lugar                 | Chamar `placeModel.updatePlace(id, data)` e verificar a atualização    | O lugar é atualizado e retornado corretamente |
| `deletePlaceById(id)`| Deve deletar um lugar                     | Chamar `placeModel.deletePlaceById(id)` e verificar se a deleção foi bem-sucedida| O lugar é removido (retorna `true`)           |


## photographyPathologyModel

| Método                         | Teste                                                     | Etapas                                                                 | Resultado Esperado                                                 |
|--------------------------------|-----------------------------------------------------------|------------------------------------------------------------------------|--------------------------------------------------------------------|
| `getAllPhotographyPathologies()` | Deve obter todas as patologias de fotografia            | Chamar `photographyPathologyModel.getAllPhotographyPathologies()` e verificar a lista retornada| Todas as patologias de fotografia são exibidas                     |
| `getPhotographyPathologyById(id)`| Deve obter uma patologia de fotografia pelo ID          | Chamar `photographyPathologyModel.getPhotographyPathologyById(id)` e verificar a patologia de fotografia retornada| A patologia de fotografia correta é exibida                        |
| `createPhotographyPathology(data)`| Deve criar uma nova patologia de fotografia            | Chamar `photographyPathologyModel.createPhotographyPathology(data)` e verificar a patologia de fotografia criada| A patologia de fotografia é criada e retornada corretamente        |
| `updatePhotographyPathology(id, data)`| Deve atualizar uma patologia de fotografia           | Chamar `photographyPathologyModel.updatePhotographyPathology(id, data)` e verificar a atualização| A patologia de fotografia é atualizada e retornada corretamente    |
| `deletePhotographyPathologyById(id)`| Deve deletar uma patologia de fotografia             | Chamar `photographyPathologyModel.deletePhotographyPathologyById(id)` e verificar se a deleção foi bem-sucedida| A patologia de fotografia é removida (retorna `true`)              |

## pathologyRoomModel

| Método                      | Teste                                                     | Etapas                                                                 | Resultado Esperado                                                 |
|-----------------------------|-----------------------------------------------------------|------------------------------------------------------------------------|--------------------------------------------------------------------|
| `getAllPathologyRooms()`    | Deve obter todas as salas de patologia                    | Chamar `pathologyRoomModel.getAllPathologyRooms()` e verificar a lista retornada| Todas as salas de patologia são exibidas                           |
| `getPathologyRoomById(id)`  | Deve obter uma sala de patologia pelo ID                  | Chamar `pathologyRoomModel.getPathologyRoomById(id)` e verificar a sala de patologia retornada| A sala de patologia correta é exibida                              |
| `createPathologyRoom(data)` | Deve criar uma nova sala de patologia                     | Chamar `pathologyRoomModel.createPathologyRoom(data)` e verificar a sala de patologia criada| A sala de patologia é criada e retornada corretamente              |
| `updatePathologyRoom(id, data)`| Deve atualizar uma sala de patologia                   | Chamar `pathologyRoomModel.updatePathologyRoom(id, data)` e verificar a atualização| A sala de patologia é atualizada e retornada corretamente          |
| `deletePathologyRoomById(id)`| Deve deletar uma sala de patologia                     | Chamar `pathologyRoomModel.deletePathologyRoomById(id)` e verificar se a deleção foi bem-sucedida| A sala de patologia é removida (retorna `true`)                    |


## pathologyModel

| Método                 | Teste                                       | Etapas                                                                 | Resultado Esperado                            |
|------------------------|---------------------------------------------|------------------------------------------------------------------------|-----------------------------------------------|
| `getAllPathologies()`  | Deve obter todas as patologias              | Chamar `pathologyModel.getAllPathologies()` e verificar a lista retornada| Todas as patologias são exibidas              |
| `getPathologyById(id)` | Deve obter uma patologia pelo ID            | Chamar `pathologyModel.getPathologyById(id)` e verificar a patologia retornada| A patologia correta é exibida                 |
| `createPathology(data)`| Deve criar uma nova patologia               | Chamar `pathologyModel.createPathology(data)` e verificar a patologia criada| A patologia é criada e retornada corretamente |
| `updatePathology(id, data)`| Deve atualizar uma patologia            | Chamar `pathologyModel.updatePathology(id, data)` e verificar a atualização| A patologia é atualizada e retornada corretamente|
| `deletePathologyById(id)`| Deve deletar uma patologia                | Chamar `pathologyModel.deletePathologyById(id)` e verificar se a deleção foi bem-sucedida| A patologia é removida (retorna `true`)         |


## manifestationModel

| Método                    | Teste                                             | Etapas                                                                 | Resultado Esperado                                 |
|---------------------------|---------------------------------------------------|------------------------------------------------------------------------|----------------------------------------------------|
| `getAllManifestations()`  | Deve obter todas as manifestações                 | Chamar `manifestationModel.getAllManifestations()` e verificar a lista retornada| Todas as manifestações são exibidas                |
| `getManifestationBySystemId(id)`| Deve obter uma manifestação pelo ID               | Chamar `manifestationModel.getManifestationBySystemId(id)` e verificar a manifestação retornada| A manifestação correta é exibida                   |
| `createManifestation(data)`| Deve criar uma nova manifestação                 | Chamar `manifestationModel.createManifestation(data)` e verificar a manifestação criada| A manifestação é criada e retornada corretamente   |
| `updateManifestation(id, data)`| Deve atualizar uma manifestação             | Chamar `manifestationModel.updateManifestation(id, data)` e verificar a atualização| A manifestação é atualizada e retornada corretamente|
| `deleteManifestationById(id)`| Deve deletar uma manifestação                | Chamar `manifestationModel.deleteManifestationById(id)` e verificar se a deleção foi bem-sucedida| A manifestação é removida (retorna `true`)         |


## inspectionTypeModel

| Método                      | Teste                                             | Etapas                                                                 | Resultado Esperado                                     |
|-----------------------------|---------------------------------------------------|------------------------------------------------------------------------|--------------------------------------------------------|
| `getAllInspectionTypes()`   | Deve obter todos os tipos de inspeção             | Chamar `inspectionTypeModel.getAllInspectionTypes()` e verificar a lista retornada| Todos os tipos de inspeção são exibidos                |
| `getInspectionTypeById(id)` | Deve obter um tipo de inspeção pelo ID            | Chamar `inspectionTypeModel.getInspectionTypeById(id)` e verificar o tipo de inspeção retornado| O tipo de inspeção correto é exibido                   |
| `createInspectionType(data)`| Deve criar um novo tipo de inspeção               | Chamar `inspectionTypeModel.createInspectionType(data)` e verificar o tipo de inspeção criado| O tipo de inspeção é criado e retornado corretamente |
| `updateInspectionType(id, data)`| Deve atualizar um tipo de inspeção            | Chamar `inspectionTypeModel.updateInspectionType(id, data)` e verificar a atualização| O tipo de inspeção é atualizado e retornado corretamente|
| `deleteInspectionTypeById(id)`| Deve deletar um tipo de inspeção              | Chamar `inspectionTypeModel.deleteInspectionTypeById(id)` e verificar se a deleção foi bem-sucedida| O tipo de inspeção é removido (retorna `true`)         |


## inspectionStatusModel

| Método                      | Teste                                             | Etapas                                                                 | Resultado Esperado                                     |
|-----------------------------|---------------------------------------------------|------------------------------------------------------------------------|--------------------------------------------------------|
| `getAllInspectionStatuses()`| Deve obter todos os status de inspeção            | Chamar `inspectionStatusModel.getAllInspectionStatuses()` e verificar a lista retornada| Todos os status de inspeção são exibidos               |
| `getInspectionStatusById(id)`| Deve obter um status de inspeção pelo ID         | Chamar `inspectionStatusModel.getInspectionStatusById(id)` e verificar o status de inspeção retornado| O status de inspeção correto é exibido                 |
| `createInspectionStatus(data)`| Deve criar um novo status de inspeção           | Chamar `inspectionStatusModel.createInspectionStatus(data)` e verificar o status de inspeção criado| O status de inspeção foi criado e listado corretamente|
| `updateInspectionStatus(id, data)`| Deve atualizar um status de inspeção         | Chamar `inspectionStatusModel.updateInspectionStatus(id, data)` e verificar a alteração| O status de inspeção foi atualizado corretamente       |
| `deleteInspectionStatusById(id)`| Deve deletar um status de inspeção           | Chamar `inspectionStatusModel.deleteInspectionStatusById(id)` e verificar se a deleção foi bem-sucedida| O status de inspeção foi removido (retorna `true`)       |


## inspectionModel

| Método                 | Teste                                       | Etapas                                                                 | Resultado Esperado                            |
|------------------------|---------------------------------------------|------------------------------------------------------------------------|-----------------------------------------------|
| `getAllInspections()`  | Deve obter todas as inspeções               | Chamar `inspectionModel.getAllInspections()` e verificar a lista retornada| Todas as inspeções são exibidas               |
| `getInspectionById(id)`| Deve obter uma inspeção pelo ID             | Chamar `inspectionModel.getInspectionById(id)` e verificar a inspeção retornada| A inspeção correta é exibida                  |
| `createInspection(data)`| Deve criar uma nova inspeção               | Chamar `inspectionModel.createInspection(data)` e verificar a inspeção criada| A inspeção é criada e retornada corretamente  |
| `updateInspection(id, data)`| Deve atualizar uma inspeção            | Chamar `inspectionModel.updateInspection(id, data)` e verificar a atualização| A inspeção é atualizada e retornada corretamente|
| `deleteInspectionById(id)`| Deve deletar uma inspeção                | Chamar `inspectionModel.deleteInspectionById(id)` e verificar se a deleção foi bem-sucedida| A inspeção é removida (retorna `true`)        |

## inspectionAddressModel

| Método                      | Teste                                                 | Etapas                                                                     | Resultado Esperado                                         |
|-----------------------------|-------------------------------------------------------|----------------------------------------------------------------------------|------------------------------------------------------------|
| `getAllInspectionAddresses()` | Deve obter todos os endereços de inspeção            | Chamar `inspectionAddressModel.getAllInspectionAddresses()` e verificar a lista retornada| Todos os endereços de inspeção são exibidos                |
| `getInspectionAddressById(id)`| Deve obter um endereço de inspeção pelo ID          | Chamar `inspectionAddressModel.getInspectionAddressById(id)` e verificar o endereço de inspeção retornado| O endereço de inspeção correto foi exibido                   |
| `createInspectionAddress(data)`| Deve criar um novo endereço de inspeção            | Chamar `inspectionAddressModel.createInspectionAddress(data)` e verificar o endereço de inspeção criado| O endereço de inspeção foi criado e retornado corretamente   |
| `updateInspectionAddress(id, data)`| Deve atualizar um endereço de inspeção           | Chamar `inspectionAddressModel.updateInspectionAddress(id, data)` e verificar a alteração| O endereço de inspeção foi atualizado corretamente          |
| `deleteInspectionAddressById(id)`| Deve deletar um endereço de inspeção             | Chamar `inspectionAddressModel.deleteInspectionAddressById(id)` e verificar se a deleção foi bem-sucedida| O endereço de inspeção foi removido (retorna `true`)         |

## userInspectionModel

| Método                      | Teste                                                 | Etapas                                                                 | Resultado Esperado                                         |
|-----------------------------|-------------------------------------------------------|------------------------------------------------------------------------|------------------------------------------------------------|
| `getAllUserInspections()`   | Deve obter todas as inspeções de usuário              | Chamar `userInspectionModel.getAllUserInspections()` e verificar a lista retornada| Todas as inspeções de usuário são exibidas               |
| `getUserInspectionById(id)` | Deve obter uma inspeção de usuário pelo ID            | Chamar `userInspectionModel.getUserInspectionById(id)` e verificar a inspeção de usuário retornada| A inspeção de usuário correta foi exibida                  |
| `createUserInspection(data)`| Deve criar uma nova inspeção de usuário               | Chamar `userInspectionModel.createUserInspection(data)` e verificar a inspeção de usuário criada| A inspeção de usuário foi criada e retornada corretamente   |
| `updateUserInspection(id, data)`| Deve atualizar uma inspeção de usuário            | Chamar `userInspectionModel.updateUserInspection(id, data)` e verificar a atualização| A inspeção de usuário foi atualizada e retornada corretamente|
| `deleteUserInspectionById(id)`| Deve deletar uma inspeção de usuário              | Chamar `userInspectionModel.deleteUserInspectionById(id)` e verificar se a deleção foi bem-sucedida| A inspeção de usuário é removida (retorna `true`)        |


---

# SERVICES

## inspectionAddressServices

| Função                   | Teste                                              | Etapas                                                                 | Resultado Esperado                                 |
|--------------------------|----------------------------------------------------|------------------------------------------------------------------------|----------------------------------------------------|
| prepareInspectionData    | Deve formatar os dados corretamente                | Chamar a função com dados completos                                    | Retorna dados formatados (CEP sem máscara, número como string) |
| prepareInspectionData    | Deve lançar erro se faltar campos obrigatórios     | Chamar a função com dados incompletos                                  | Lança erro "Endereço incompleto."                  |
| isInspectionTitleUnique  | Deve retornar true se o título não existir         | Mockar findByTitle para retornar undefined e chamar a função            | Retorna true                                       |
| isInspectionTitleUnique  | Deve retornar false se o título existir            | Mockar findByTitle para retornar um objeto e chamar a função            | Retorna false                                      |

## inspectionService

| Função                              | Teste                                                        | Etapas                                                                 | Resultado Esperado                                 |
|-------------------------------------|--------------------------------------------------------------|------------------------------------------------------------------------|----------------------------------------------------|
| getInspectionsWithPlacesAndAddress  | Deve retornar inspeções enriquecidas                         | Mockar axios.get para retornar dados e chamar a função                  | Retorna inspeções com dados de tipo, endereço e status |
| getInspectionsWithPlacesAndAddress  | Deve retornar [] se não houver dados                         | Mockar axios.get para retornar data vazio ou undefined                  | Retorna []                                         |
| getInspectionsWithPlacesAndAddress  | Deve retornar [] se axios lançar erro                        | Mockar axios.get para lançar erro                                      | Retorna []                                         |
| getUserInspectionIds                | Deve retornar IDs das inspeções                              | Mockar axios.get para retornar lista de inspeções                      | Retorna array de IDs                               |
| getUserInspectionIds                | Deve retornar [] se axios lançar erro                        | Mockar axios.get para lançar erro                                      | Retorna []                                         |
| getUserInspectionIds                | Deve retornar [] se não houver dados                         | Mockar axios.get para retornar data vazio ou undefined                  | Retorna []                                         |

## pathologyService

| Função                   | Teste                                              | Etapas                                                                 | Resultado Esperado                                 |
|--------------------------|----------------------------------------------------|------------------------------------------------------------------------|----------------------------------------------------|
| getPathologiesWithUser   | Deve retornar patologias enriquecidas              | Mockar axios.get para retornar dados e chamar a função                  | Retorna patologias com dados de usuário e manifestação |
| getPathologiesWithUser   | Deve tratar erros ao buscar usuário/manifestação   | Mockar axios.get para lançar erro nas buscas relacionadas               | Retorna patologias com campos nulos                |
| getPathologiesWithUser   | Deve retornar [] se não houver dados               | Mockar axios.get para retornar data vazio ou undefined                  | Retorna []                                         |
| getPathologiesWithUser   | Deve retornar [] se axios lançar erro              | Mockar axios.get para lançar erro                                      | Retorna []                                         |
| getPathologiesByRoomId   | Deve retornar patologias filtradas pelo cômodo     | Mockar axios.get para retornar relações e lista de patologias           | Retorna array filtrado                             |
| getPathologiesByRoomId   | Deve retornar [] se axios lançar erro              | Mockar axios.get para lançar erro                                      | Retorna []                                         |
| getPathologiesByRoomId   | Deve retornar [] se não houver dados               | Mockar axios.get para retornar data vazio ou undefined                  | Retorna []                                         |
| getPathologiesByRoomId   | Deve retornar [] se segunda busca lançar erro      | Mockar segunda chamada axios.get para lançar erro                      | Retorna []                                         |

## placeService

| Função                        | Teste                                                        | Etapas                                                                 | Resultado Esperado                                 |
|-------------------------------|--------------------------------------------------------------|------------------------------------------------------------------------|----------------------------------------------------|
| getPlaces                     | Deve retornar lista de edifícios                             | Mockar fetch para retornar lista                                       | Retorna lista de edifícios                         |
| getPlaces                     | Deve lançar erro se fetch falhar                             | Mockar fetch para retornar ok: false                                   | Lança erro                                         |
| getPlaceIdByInspectionId      | Deve retornar place_id                                       | Mockar fetch para retornar objeto com id_place                         | Retorna objeto com id_place                        |
| getPlaceIdByInspectionId      | Deve lançar erro se fetch falhar                             | Mockar fetch para retornar ok: false                                   | Lança erro                                         |
| getPlaceByInspectionId        | Deve retornar place pelo inspectionId                        | Mockar fetch para retornar id_place e depois o place                   | Retorna objeto place                               |
| getPlaceByInspectionId        | Deve lançar erro se id_place não encontrado                  | Mockar fetch para retornar objeto vazio                                | Lança erro                                         |
| getPlaceByInspectionId        | Deve lançar erro se fetch de place falhar                    | Mockar primeira fetch para retornar id_place, segunda para ok: false   | Lança erro                                         |
| getPlacesByInspectionId       | Deve retornar lista de edifícios filtrados                   | Mockar fetch para retornar relações e lista de places                  | Retorna lista filtrada                             |
| getPlacesByInspectionId       | Deve lançar erro se fetch de relações falhar                 | Mockar fetch para retornar ok: false                                   | Lança erro                                         |
| getPlacesByInspectionId       | Deve lançar erro se fetch de places falhar                   | Mockar primeira fetch para retornar relações, segunda para ok: false   | Lança erro                                         |

## roomService

| Função                        | Teste                                                        | Etapas                                                                 | Resultado Esperado                                 |
|-------------------------------|--------------------------------------------------------------|------------------------------------------------------------------------|----------------------------------------------------|
| getRooms                      | Deve retornar lista de ambientes                             | Mockar fetch para retornar lista                                       | Retorna lista de ambientes                         |
| getRooms                      | Deve lançar erro se fetch falhar                             | Mockar fetch para retornar ok: false                                   | Lança erro                                         |
| getRoomsByPlaceId             | Deve retornar ambientes filtrados pelo placeId               | Mockar fetch para retornar relações e lista de ambientes               | Retorna lista filtrada                             |
| getRoomsByPlaceId             | Deve lançar erro se fetch de relações falhar                 | Mockar fetch para retornar ok: false                                   | Lança erro                                         |
| getRoomsByPlaceId             | Deve lançar erro se fetch de rooms falhar                    | Mockar primeira fetch para retornar relações, segunda para ok: false   | Lança erro                                         |

## userService

| Função                        | Teste                                                        | Etapas                                                                 | Resultado Esperado                                 |
|-------------------------------|--------------------------------------------------------------|------------------------------------------------------------------------|----------------------------------------------------|
| getUsers                      | Deve retornar lista de usuários                              | Mockar fetch para retornar lista                                       | Retorna lista de usuários                          |
| getUsers                      | Deve lançar erro se fetch falhar                             | Mockar fetch para retornar ok: false                                   | Lança erro                                         |
| validatePasswordMatch         | Deve retornar válido para senhas iguais                      | Chamar função com senhas iguais                                        | Retorna { valid: true }                            |
| validatePasswordMatch         | Deve retornar erro para senhas diferentes                    | Chamar função com senhas diferentes                                    | Retorna { valid: false, error: "As senhas não coincidem!" } |
| validatePasswordMatch         | Deve retornar erro para campos vazios                        | Chamar função com campos vazios                                        | Retorna { valid: false, error: "Senha e confirmação são obrigatórias!" } |