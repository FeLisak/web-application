const db = require("../../config/database");
const positionModel = require("../../models/positionModel");

jest.mock("../../config/database");

describe("positionModel Model", () => {
  test("deve obter todas as inspeções dos lugares", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_room_inspection: 1,
          id_place: 1,
          id_room: 1,
        },
      ],
    });

    const positions = await positionModel.getAllPosition();

    expect(positions).toEqual([
      {
        id_room_inspection: 1,
        id_place: 1,
        id_room: 1,
      },
    ]);
  });

  test("deve obter uma inspeção pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_room_inspection: 1,
          id_place: 1,
          id_room: 1,
        },
      ],
    });

    const position = await positionModel.getPositionById(1);

    expect(position).toEqual({
      id_room_inspection: 1,
      id_place: 1,
      id_room: 1,
    });
  });

  test("deve criar uma nova inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_room_inspection: 1,
          id_place: 1,
          id_room: 1,
        },
      ],
    });

    const newposition = await positionModel.createPosition({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newposition).toEqual({
      id_room_inspection: 1,
      id_place: 1,
      id_room: 1,
    });
  });

  test("deve atualizar uma inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_room_inspection: 1,
          id_place: 1,
          id_room: 1,
        },
      ],
    });

    const updatedposition = await positionModel.updatePosition(1, {
      name: "John Doe",
      email: "john@example.com",
    });

    expect(updatedposition).toEqual({
      id_room_inspection: 1,
      id_place: 1,
      id_room: 1,
    });
  });

  test("deve deletar uma inspeção", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await positionModel.deletePositionById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se a inspeção não for encontrada para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await positionModel.deletePositionById(2);

    expect(isDeleted).toBe(false);
  });
});
