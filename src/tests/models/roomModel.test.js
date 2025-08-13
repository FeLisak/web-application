const db = require("../../config/database");
const roomModel = require("../../models/roomModel");

jest.mock("../../config/database");

describe("roomModel Model", () => {
  test("deve obter todas as salas", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_room: 1,
          name_room: "Sala 101",
          observation_room: "Sala de coleta de amostras",
        },
      ],
    });

    const Photographies = await roomModel.getAllRoom();

    expect(Photographies).toEqual([
      {
        id_room: 1,
        name_room: "Sala 101",
        observation_room: "Sala de coleta de amostras",
      },
    ]);
  });

  test("deve obter um sala pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_room: 1,
          name_room: "Sala 101",
          observation_room: "Sala de coleta de amostras",
        },
      ],
    });

    const room = await roomModel.getRoomById(1);

    expect(room).toEqual({
      id_room: 1,
      name_room: "Sala 101",
      observation_room: "Sala de coleta de amostras",
    });
  });

  test("deve criar uma novo sala", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_room: 1,
          name_room: "Sala 101",
          observation_room: "Sala de coleta de amostras",
        },
      ],
    });

    const newroom = await roomModel.createRoom({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newroom).toEqual({
      id_room: 1,
      name_room: "Sala 101",
      observation_room: "Sala de coleta de amostras",
    });
  });

  test("deve atualizar uma sala", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_room: 1,
          name_room: "Sala 101",
          observation_room: "Sala de coleta de amostras",
        },
      ],
    });

    const updatedroom = await roomModel.updateRoom(1, {
      name_room: "Sala 101",
      observation_room: "Sala de coleta de amostras",
    });

    expect(updatedroom).toEqual({
      id_room: 1,
      name_room: "Sala 101",
      observation_room: "Sala de coleta de amostras",
    });
  });

  test("deve lançar um erro quando dados incompletos são fornecidos para atualização", async () => {
    await expect(
      roomModel.updateRoom(1, { name_room: "Sala Nova" })
    ).rejects.toThrow("Dados incompletos para atualização");
  });

  test("deve deletar uma sala", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await roomModel.deleteRoomById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se a sala não for encontrada para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await roomModel.deleteRoomById(2);

    expect(isDeleted).toBe(false);
  });
});
