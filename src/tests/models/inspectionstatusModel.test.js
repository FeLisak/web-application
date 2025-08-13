const db = require("../../config/database");
const InspectionStatusModel = require("../../models/inspectionStatusModel");

jest.mock("../../config/database");

describe("InspectionStatusModel Model", () => {
  test("deve obter todas os status de inspeções", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_status: 1,
          name_inspection_status: "A Fazer",
        },
      ],
    });

    const InspectionsStatus =
      await InspectionStatusModel.getAllInspectionStatus();

    expect(InspectionsStatus).toEqual([
      {
        id_inspection_status: 1,
        name_inspection_status: "A Fazer",
      },
    ]);
  });

  test("deve obter um status de inspeção pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_status: 1,
          name_inspection_status: "A Fazer",
        },
      ],
    });

    const InspectionStatus =
      await InspectionStatusModel.getInspectionStatusById(1);

    expect(InspectionStatus).toEqual({
      id_inspection_status: 1,
      name_inspection_status: "A Fazer",
    });
  });

  test("deve criar um novo status de inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_status: 1,
          name_inspection_status: "A Fazer",
        },
      ],
    });

    const newInspectionStatus =
      await InspectionStatusModel.createInspectionStatus({
        name: "John Doe",
        email: "john@example.com",
      });

    expect(newInspectionStatus).toEqual({
      id_inspection_status: 1,
      name_inspection_status: "A Fazer",
    });
  });

  test("deve atualizar um status de inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_status: 1,
          name_inspection_status: "A Fazer",
        },
      ],
    });

    const updatedInspectionStatus =
      await InspectionStatusModel.updateInspectionStatus(1, {
        name: "John Doe",
        email: "john@example.com",
      });

    expect(updatedInspectionStatus).toEqual({
      id_inspection_status: 1,
      name_inspection_status: "A Fazer",
    });
  });

  test("deve deletar um status de inspeção", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await InspectionStatusModel.deleteInspectionStatusById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o status de inspeção não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await InspectionStatusModel.deleteInspectionStatusById(2);

    expect(isDeleted).toBe(false);
  });
});
