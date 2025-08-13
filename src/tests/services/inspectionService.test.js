jest.mock("axios");
const axios = require("axios");
const service = require("../../services/inspectionService");

describe("inspectionService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("getInspectionsWithPlacesAndAddress returns enriched inspections", async () => {
    axios.get
      .mockResolvedValueOnce({
        data: [
          {
            id_inspection_type: 1,
            id_inspection_address: 2,
            id_inspection_status: 3,
          },
        ],
      })
      .mockResolvedValueOnce({ data: { name_inspection_type: "Type" } })
      .mockResolvedValueOnce({ data: { cep_inspection_address: "123" } })
      .mockResolvedValueOnce({ data: { name_inspection_status: "Status" } });

    const res = await service.getInspectionsWithPlacesAndAddress();
    expect(res[0]).toMatchObject({
      name_inspection_type: "Type",
      cep_inspection_address: "123",
      name_inspection_status: "Status",
    });
  });

  test("getInspectionsWithPlacesAndAddress handles missing IDs", async () => {
    axios.get.mockResolvedValueOnce({
      data: [{}],
    });

    const res = await service.getInspectionsWithPlacesAndAddress();
    expect(res[0]).toMatchObject({
      name_inspection_type: null,
      cep_inspection_address: null,
      name_inspection_status: null,
    });
  });

  test("getInspectionsWithPlacesAndAddress handles null/undefined data responses", async () => {
    axios.get
      .mockResolvedValueOnce({
        data: [
          {
            id_inspection_type: 1,
            id_inspection_address: 2,
            id_inspection_status: 3,
          },
        ],
      })
      .mockResolvedValueOnce({ data: null })
      .mockResolvedValueOnce({ data: undefined })
      .mockResolvedValueOnce({ data: {} });

    const res = await service.getInspectionsWithPlacesAndAddress();
    expect(res[0]).toMatchObject({
      name_inspection_type: null,
      cep_inspection_address: null,
      name_inspection_status: null,
    });
  });

  test("getInspectionsWithPlacesAndAddress handles responses with missing properties", async () => {
    axios.get
      .mockResolvedValueOnce({
        data: [
          {
            id_inspection_type: 1,
            id_inspection_address: 2,
            id_inspection_status: 3,
          },
        ],
      })
      .mockResolvedValueOnce({ data: { other_property: "value" } })
      .mockResolvedValueOnce({ data: { other_property: "value" } })
      .mockResolvedValueOnce({ data: { other_property: "value" } });

    const res = await service.getInspectionsWithPlacesAndAddress();
    expect(res[0]).toMatchObject({
      name_inspection_type: null,
      cep_inspection_address: null,
      name_inspection_status: null,
    });
  });

  test("getUserInspectionIds returns ids", async () => {
    axios.get.mockResolvedValue({
      data: [{ id_inspection: 1 }, { id_inspection: 2 }],
    });
    const ids = await service.getUserInspectionIds(1);
    expect(ids).toEqual([1, 2]);
  });
});
