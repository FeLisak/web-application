const db = require("../../config/database");
const PathologyRoomModel = require("../../models/pathologyRoomModel");

jest.mock("../../config/database");

describe("PathologyRoomModel Model", () => {
  test("deve obter todas as patologias de salas", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_pathology_room: 1,
          id_pathology: 1,
          id_room: 1,
        },
      ],
    });

    const PathologiesRoom = await PathologyRoomModel.getAllPathologyRoom();

    expect(PathologiesRoom).toEqual([
      {
        id_pathology_room: 1,
        id_pathology: 1,
        id_room: 1,
      },
    ]);
  });

  test("deve obter um patologia de sala pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_pathology_room: 1,
          id_pathology: 1,
          id_room: 1,
        },
      ],
    });

    const PathologyRoom = await PathologyRoomModel.getPathologyRoomById(1);

    expect(PathologyRoom).toEqual([
      {
        id_pathology_room: 1,
        id_pathology: 1,
        id_room: 1,
      },
    ]);
  });

  test("deve criar um novo patologia de sala", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_pathology_room: 1,
          id_pathology: 1,
          id_room: 1,
        },
      ],
    });

    const newPathologyRoom = await PathologyRoomModel.createPathologyRoom({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newPathologyRoom).toEqual({
      id_pathology_room: 1,
      id_pathology: 1,
      id_room: 1,
    });
  });

  test("deve atualizar um patologia de sala", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_pathology_room: 1,
          id_pathology: 1,
          id_room: 1,
        },
      ],
    });

    const updatedPathologyRoom = await PathologyRoomModel.updatePathologyRoom(
      1,
      {
        name: "John Doe",
        email: "john@example.com",
      }
    );

    expect(updatedPathologyRoom).toEqual({
      id_pathology_room: 1,
      id_pathology: 1,
      id_room: 1,
    });
  });

  test("deve deletar um patologia de sala", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await PathologyRoomModel.deletePathologyRoomById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o patologia de sala não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await PathologyRoomModel.deletePathologyRoomById(2);

    expect(isDeleted).toBe(false);
  });
});
