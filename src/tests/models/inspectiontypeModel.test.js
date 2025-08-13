const db = require("../../config/database");
const InspectionTypeModel = require("../../models/inspectionTypeModel");

jest.mock("../../config/database");

describe("InspectionTypeModel Model", () => {
  test("deve obter todas os tipos de inspeções", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_status: 1,
          name_inspection_type: "Inspeção estrutural",
        },
      ],
    });

    const InspectionType = await InspectionTypeModel.getAllInspectionType();

    expect(InspectionType).toEqual([
      {
        id_inspection_status: 1,
        name_inspection_type: "Inspeção estrutural",
      },
    ]);
  });

  test("deve obter um tipo de inspeção pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_status: 1,
          name_inspection_type: "Inspeção estrutural",
        },
      ],
    });

    const InspectionType = await InspectionTypeModel.getInspectionTypeById(1);

    expect(InspectionType).toEqual({
      id_inspection_status: 1,
      name_inspection_type: "Inspeção estrutural",
    });
  });

  test("deve criar um novo tipo de inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_status: 1,
          name_inspection_type: "Inspeção estrutural",
        },
      ],
    });

    const newInspectionType = await InspectionTypeModel.createInspectionType({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newInspectionType).toEqual({
      id_inspection_status: 1,
      name_inspection_type: "Inspeção estrutural",
    });
  });

  test("deve atualizar um tipo de inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_status: 1,
          name_inspection_type: "Inspeção estrutural",
        },
      ],
    });

    const updatedInspectionType =
      await InspectionTypeModel.updateInspectionType(1, {
        name: "John Doe",
        email: "john@example.com",
      });

    expect(updatedInspectionType).toEqual({
      id_inspection_status: 1,
      name_inspection_type: "Inspeção estrutural",
    });
  });

  test("deve deletar um tipo de inspeção", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await InspectionTypeModel.deleteInspectionTypeById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o tipo de inspeção não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await InspectionTypeModel.deleteInspectionTypeById(2);

    expect(isDeleted).toBe(false);
  });
});
