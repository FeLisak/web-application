const db = require("../../config/database");
const positionModel = require("../../models/positionModel");

jest.mock("../../config/database");

describe("positionModel Model", () => {
  test("deve obter todas as posições dos lugares", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_position: 1,
          name_position: "Inspetor",
        },
      ],
    });

    const positions = await positionModel.getAllPosition();

    expect(positions).toEqual([
      {
        id_position: 1,
        name_position: "Inspetor",
      },
    ]);
  });

  test("deve obter uma posição pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_position: 1,
          name_position: "Inspetor",
        },
      ],
    });

    const position = await positionModel.getPositionById(1);

    expect(position).toEqual({
      id_position: 1,
      name_position: "Inspetor",
    });
  });

  test("deve criar uma nova posição", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_position: 1,
          name_position: "Inspetor",
        },
      ],
    });

    const newposition = await positionModel.createPosition({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newposition).toEqual({
      id_position: 1,
      name_position: "Inspetor",
    });
  });

  test("deve atualizar uma posição", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_position: 1,
          name_position: "Inspetor",
        },
      ],
    });

    const updatedposition = await positionModel.updatePosition(1, {
      name: "John Doe",
      email: "john@example.com",
    });

    expect(updatedposition).toEqual({
      id_position: 1,
      name_position: "Inspetor",
    });
  });

  test("deve deletar uma posição", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await positionModel.deletePositionById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se a posição não for encontrada para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await positionModel.deletePositionById(2);

    expect(isDeleted).toBe(false);
  });
});
