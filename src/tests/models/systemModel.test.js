const db = require("../../config/database");
const roomModel = require("../../models/roomModel");

jest.mock("../../config/database");

describe("roomModel Model", () => {
  test("deve obter todas os sistemas", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_system: 1,
          name_system: "kjwrbnekrhregegr",
        },
      ],
    });

    const Photographies = await roomModel.getAllRoom();

    expect(Photographies).toEqual([
      {
        id_system: 1,
        name_system: "kjwrbnekrhregegr",
      },
    ]);
  });

  test("deve obter um sistema pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_system: 1,
          name_system: "kjwrbnekrhregegr",
        },
      ],
    });

    const room = await roomModel.getRoomById(1);

    expect(room).toEqual({
      id_system: 1,
      name_system: "kjwrbnekrhregegr",
    });
  });

  test("deve criar um novo sistema", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_system: 1,
          name_system: "kjwrbnekrhregegr",
        },
      ],
    });

    const newroom = await roomModel.createRoom({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newroom).toEqual({
      id_system: 1,
      name_system: "kjwrbnekrhregegr",
    });
  });

  test("deve atualizar um sistema", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_system: 1,
          name_system: "kjwrbnekrhregegr",
        },
      ],
    });

    const updatedroom = await roomModel.updateRoom(1, {
      name_room: "Sala A",
      observation_room: "Nova observação",
    });

    expect(updatedroom).toEqual({
      id_system: 1,
      name_system: "kjwrbnekrhregegr",
    });
  });

  test("deve deletar um sistema", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await roomModel.deleteRoomById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o sistema não for encontrada para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await roomModel.deleteRoomById(2);

    expect(isDeleted).toBe(false);
  });
});
