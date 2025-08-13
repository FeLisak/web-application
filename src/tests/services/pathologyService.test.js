jest.mock("axios");
const axios = require("axios");
const service = require("../../services/pathologyService");

describe("pathologyService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("getPathologiesWithUser returns enriched pathologies", async () => {
    axios.get
      .mockResolvedValueOnce({
        data: [{ id_app_user: 1, id_manifestation: 2 }],
      })
      .mockResolvedValueOnce({
        data: { name_app_user: "A", surname_app_user: "B" },
      })
      .mockResolvedValueOnce({ data: { name_manifestation: "M" } });

    const res = await service.getPathologiesWithUser();
    expect(res[0]).toMatchObject({
      name_app_user: "A",
      surname_app_user: "B",
      name_manifestation: "M",
    });
  });

  test("getPathologiesWithUser handles errors gracefully", async () => {
    axios.get
      .mockResolvedValueOnce({
        data: [{ id_app_user: 1, id_manifestation: 2 }],
      })
      .mockRejectedValueOnce(new Error("fail"))
      .mockRejectedValueOnce(new Error("fail"));

    const res = await service.getPathologiesWithUser();
    expect(res[0]).toMatchObject({
      name_app_user: null,
      surname_app_user: null,
      name_manifestation: null,
    });
  });

  test("getPathologiesByRoomId returns filtered pathologies", async () => {
    axios.get
      .mockResolvedValueOnce({ data: [{ id_room: 1, id_pathology: 2 }] })
      .mockResolvedValueOnce({
        data: [{ id_pathology: 2 }, { id_pathology: 3 }],
      });

    const res = await service.getPathologiesByRoomId(1);
    expect(res).toEqual([{ id_pathology: 2 }]);
  });

  test("getPathologyById returns pathology data", async () => {
    const mockPathology = { id_pathology: 1, name: "Test Pathology" };
    axios.get.mockResolvedValueOnce({ data: mockPathology });

    const res = await service.getPathologyById(1);
    expect(res).toEqual(mockPathology);
    expect(axios.get).toHaveBeenCalledWith(
      expect.stringContaining("/api/v1/pathologies/1")
    );
  });

  test("getPathologiesWithUser handles null id_app_user and id_manifestation", async () => {
    axios.get.mockResolvedValueOnce({
      data: [{ id_app_user: null, id_manifestation: null }],
    });

    const res = await service.getPathologiesWithUser();
    expect(res[0]).toMatchObject({
      name_app_user: null,
      surname_app_user: null,
      name_manifestation: null,
    });
  });

  test("getPathologiesWithUser handles empty user and manifestation data", async () => {
    axios.get
      .mockResolvedValueOnce({
        data: [{ id_app_user: 1, id_manifestation: 2 }],
      })
      .mockResolvedValueOnce({
        data: { name_app_user: "", surname_app_user: "" },
      })
      .mockResolvedValueOnce({ data: { name_manifestation: "" } });

    const res = await service.getPathologiesWithUser();
    expect(res[0]).toMatchObject({
      name_app_user: null,
      surname_app_user: null,
      name_manifestation: null,
    });
  });
});
