const placeService = require("../../services/placeService");
const fetch = require("node-fetch");

jest.mock("node-fetch");

describe("placeService", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("getPlaces retorna lista de edifícios", async () => {
    const mockPlaces = [{ id_place: 1, name: "Edifício A" }];
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockPlaces,
    });

    const result = await placeService.getPlaces();
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining("/api/v1/places")
    );
    expect(result).toEqual(mockPlaces);
  });

  test("getPlaceIdByInspectionId retorna place_id", async () => {
    const mockPlaceId = { id_place: 2 };
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockPlaceId,
    });

    const result = await placeService.getPlaceIdByInspectionId(123);
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining("inspection_id=123")
    );
    expect(result).toEqual(mockPlaceId);
  });

  test("getPlaceByInspectionId retorna place pelo inspectionId", async () => {
    const mockPlaceIdRes = { id_place: 3 };
    const mockPlace = { id_place: 3, name: "Edifício B" };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockPlaceIdRes,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockPlace,
      });

    const result = await placeService.getPlaceByInspectionId(456);
    expect(result).toEqual(mockPlace);
  });

  test("getPlaceByInspectionId retorna place pelo inspectionId com array response", async () => {
    const mockPlaceIdRes = [{ id_place: 4 }];
    const mockPlace = { id_place: 4, name: "Edifício D" };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockPlaceIdRes,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockPlace,
      });

    const result = await placeService.getPlaceByInspectionId(789);
    expect(result).toEqual(mockPlace);
  });

  test("getPlacesByInspectionId retorna lista de edifícios filtrados", async () => {
    const mockRelations = [{ id_place: 1 }, { id_place: 2 }];
    const mockAllPlaces = [
      { id_place: 1, name: "Edifício A" },
      { id_place: 2, name: "Edifício B" },
      { id_place: 3, name: "Edifício C" },
    ];

    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRelations,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockAllPlaces,
      });

    const result = await placeService.getPlacesByInspectionId(789);
    expect(result).toEqual([
      { id_place: 1, name: "Edifício A" },
      { id_place: 2, name: "Edifício B" },
    ]);
  });

  test("getPlaces lança erro se fetch falhar", async () => {
    fetch.mockResolvedValueOnce({ ok: false });
    await expect(placeService.getPlaces()).rejects.toThrow(
      "Erro ao buscar edifícios!"
    );
  });

  test("getPlaceIdByInspectionId lança erro se fetch falhar", async () => {
    fetch.mockResolvedValueOnce({ ok: false });
    await expect(placeService.getPlaceIdByInspectionId(1)).rejects.toThrow(
      "Erro ao buscar place_id para a inspeção!"
    );
  });

  test("getPlaceByInspectionId lança erro se id_place não encontrado", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({}),
    });
    await expect(placeService.getPlaceByInspectionId(1)).rejects.toThrow(
      "id_place não encontrado para a inspeção!"
    );
  });

  test("getPlaceByInspectionId lança erro se fetch de place falhar", async () => {
    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id_place: 99 }),
      })
      .mockResolvedValueOnce({ ok: false });
    await expect(placeService.getPlaceByInspectionId(1)).rejects.toThrow(
      "Erro ao buscar informações do edifício!"
    );
  });

  test("getPlacesByInspectionId lança erro se fetch de relações falhar", async () => {
    fetch.mockResolvedValueOnce({ ok: false });
    await expect(placeService.getPlacesByInspectionId(1)).rejects.toThrow(
      "Erro ao buscar edifícios da inspeção!"
    );
  });

  test("getPlacesByInspectionId lança erro se fetch de places falhar", async () => {
    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({ ok: false });
    await expect(placeService.getPlacesByInspectionId(1)).rejects.toThrow(
      "Erro ao buscar edifícios!"
    );
  });

  test("getPlaceByInspectionId lança erro quando array response está vazio", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });
    await expect(placeService.getPlaceByInspectionId(1)).rejects.toThrow(
      "id_place não encontrado para a inspeção!"
    );
  });
});
