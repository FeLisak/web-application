jest.mock("../../models/inspectionModel", () => ({
  findByTitle: jest.fn(),
}));
const inspectionModel = require("../../models/inspectionModel");
const service = require("../../services/inspectionAddressServices");

describe("inspectionAddressServices", () => {
  test("prepareInspectionData formats data", async () => {
    const data = {
      street_inspection_address: "Rua",
      number_inspection_address: 123,
      neighborhood_inspection_address: "Bairro",
      city_inspection_address: "Cidade",
      state_inspection_address: "SP",
      cep_inspection_address: "12.345-678",
    };
    const result = await service.prepareInspectionData({ ...data });
    expect(result.cep_inspection_address).toBe("12345678");
    expect(result.number_inspection_address).toBe("123");
  });

  test("prepareInspectionData throws if missing fields", async () => {
    await expect(service.prepareInspectionData({})).rejects.toThrow(
      "Endereço incompleto."
    );
  });

  test("isInspectionTitleUnique returns true if not exists", async () => {
    inspectionModel.findByTitle.mockResolvedValue(undefined);
    const result = await service.isInspectionTitleUnique("title");
    expect(result).toBe(true);
  });

  test("isInspectionTitleUnique returns false if exists", async () => {
    inspectionModel.findByTitle.mockResolvedValue({ id: 1 });
    const result = await service.isInspectionTitleUnique("title");
    expect(result).toBe(false);
  });
});
