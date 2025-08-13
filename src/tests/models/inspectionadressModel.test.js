const db = require("../../config/database");
const InspectionAddressModel = require("../../models/inspectionAddressModel");

jest.mock("../../config/database");

describe("InspectionAddressModel Model", () => {
  test("deve obter todos os endereço de inspeções", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_address: 1,
          cep_inspection_address: 5508901,
          state_inspection_address: "SP",
          neighborhood_inspection_address: "Butantã",
          street_inspection_address: "Avenida Professor Almeida Prado",
          number_inspection_address: 532,
        },
      ],
    });

    const InspectionsAddress =
      await InspectionAddressModel.getAllInspectionAddress();

    expect(InspectionsAddress).toEqual([
      {
        id_inspection_address: 1,
        cep_inspection_address: 5508901,
        state_inspection_address: "SP",
        neighborhood_inspection_address: "Butantã",
        street_inspection_address: "Avenida Professor Almeida Prado",
        number_inspection_address: 532,
      },
    ]);
  });

  test("deve obter um endereço de inspeção pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_address: 1,
          cep_inspection_address: 5508901,
          state_inspection_address: "SP",
          neighborhood_inspection_address: "Butantã",
          street_inspection_address: "Avenida Professor Almeida Prado",
          number_inspection_address: 532,
        },
      ],
    });

    const InspectionAddress =
      await InspectionAddressModel.getInspectionAddressById(1);

    expect(InspectionAddress).toEqual({
      id_inspection_address: 1,
      cep_inspection_address: 5508901,
      state_inspection_address: "SP",
      neighborhood_inspection_address: "Butantã",
      street_inspection_address: "Avenida Professor Almeida Prado",
      number_inspection_address: 532,
    });
  });

  test("deve criar um novo endereço de inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_address: 1,
          cep_inspection_address: 5508901,
          state_inspection_address: "SP",
          neighborhood_inspection_address: "Butantã",
          street_inspection_address: "Avenida Professor Almeida Prado",
          number_inspection_address: 532,
        },
      ],
    });

    const newInspectionAddress =
      await InspectionAddressModel.createInspectionAddress({
        name: "John Doe",
        email: "john@example.com",
      });

    expect(newInspectionAddress).toEqual({
      id_inspection_address: 1,
      cep_inspection_address: 5508901,
      state_inspection_address: "SP",
      neighborhood_inspection_address: "Butantã",
      street_inspection_address: "Avenida Professor Almeida Prado",
      number_inspection_address: 532,
    });
  });

  test("deve atualizar um endereço de inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection_address: 1,
          cep_inspection_address: 5508901,
          state_inspection_address: "SP",
          neighborhood_inspection_address: "Butantã",
          street_inspection_address: "Avenida Professor Almeida Prado",
          number_inspection_address: 532,
        },
      ],
    });

    const updatedInspectionAddress =
      await InspectionAddressModel.updateInspectionAddress(1, {
        name: "John Doe",
        email: "john@example.com",
      });

    expect(updatedInspectionAddress).toEqual({
      id_inspection_address: 1,
      cep_inspection_address: 5508901,
      state_inspection_address: "SP",
      neighborhood_inspection_address: "Butantã",
      street_inspection_address: "Avenida Professor Almeida Prado",
      number_inspection_address: 532,
    });
  });

  test("deve deletar um endereço de inspeção", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await InspectionAddressModel.deleteInspectionAddressById(
      1
    );

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o endereço de inspeção não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await InspectionAddressModel.deleteInspectionAddressById(
      2
    );

    expect(isDeleted).toBe(false);
  });
});
