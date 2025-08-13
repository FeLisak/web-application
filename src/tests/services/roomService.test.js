const roomService = require("../../services/roomService");
const fetch = require("node-fetch");

jest.mock("node-fetch");

describe("roomService", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("getRooms retorna lista de ambientes", async () => {
    const mockRooms = [{ id_room: 1, name_room: "Sala A" }];
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockRooms,
    });

    const result = await roomService.getRooms();
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining("/api/v1/rooms"));
    expect(result).toEqual(mockRooms);
  });

  test("getRoomsByPlaceId retorna ambientes filtrados pelo placeId", async () => {
    const mockRelations = [
      { id_place: 2, id_room: 1 },
      { id_place: 2, id_room: 2 },
      { id_place: 3, id_room: 3 },
    ];
    const mockAllRooms = [
      { id_room: 1, name_room: "Sala A" },
      { id_room: 2, name_room: "Sala B" },
      { id_room: 3, name_room: "Sala C" },
    ];

    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRelations,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockAllRooms,
      });

    const result = await roomService.getRoomsByPlaceId(2);
    expect(result).toEqual([
      { id_room: 1, name_room: "Sala A" },
      { id_room: 2, name_room: "Sala B" },
    ]);
  });

  test("getRooms lança erro se fetch falhar", async () => {
    fetch.mockResolvedValueOnce({ ok: false });
    await expect(roomService.getRooms()).rejects.toThrow("Erro ao buscar ambientes!");
  });

  test("getRoomsByPlaceId lança erro se fetch de relações falhar", async () => {
    fetch.mockResolvedValueOnce({ ok: false });
    await expect(roomService.getRoomsByPlaceId(1)).rejects.toThrow("Erro ao buscar relações de ambientes!");
  });

  test("getRoomsByPlaceId lança erro se fetch de rooms falhar", async () => {
    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({ ok: false });
    await expect(roomService.getRoomsByPlaceId(1)).rejects.toThrow("Erro ao buscar ambientes!");
  });
});