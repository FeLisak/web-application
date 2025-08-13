const db = require("../../config/database");
const PlaceInspectionModel = require("../../models/placeInspectionModel");

jest.mock("../../config/database");

describe("PlaceInspectionModel Model", () => {
  test("deve obter todas as inspeções dos lugares de inspeções", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_place_inspection: 5,
          id_inspection: 1,
          id_place: 1,
        },
      ],
    });

    const PlacesInspection =
      await PlaceInspectionModel.getAllPlaceInspection();

    expect(PlacesInspection).toEqual([
      {
        id_place_inspection: 5,
        id_inspection: 1,
        id_place: 1,
      },
    ]);
  });

  test("deve obter um lugar de inspeção pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_place_inspection: 5,
          id_inspection: 1,
          id_place: 1,
        },
      ],
    });

    const PlaceInspection = await PlaceInspectionModel.getPlaceInspectionById(
      1
    );

    expect(PlaceInspection).toEqual([
      {
        id_place_inspection: 5,
        id_inspection: 1,
        id_place: 1,
      },
    ]);
  });

  test("deve criar um novo lugar de inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_place_inspection: 5,
          id_inspection: 1,
          id_place: 1,
        },
      ],
    });

    const newPlaceInspection = await PlaceInspectionModel.createPlaceInspection(
      {
        name: "John Doe",
        email: "john@example.com",
      }
    );

    expect(newPlaceInspection).toEqual({
      id_place_inspection: 5,
      id_inspection: 1,
      id_place: 1,
    });
  });

  test("deve atualizar um lugar de inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_place_inspection: 5,
          id_inspection: 1,
          id_place: 1,
        },
      ],
    });

    const updatedPlaceInspection =
      await PlaceInspectionModel.updatePlaceInspection(1, {
        name: "John Doe",
        email: "john@example.com",
      });

    expect(updatedPlaceInspection).toEqual({
      id_place_inspection: 5,
      id_inspection: 1,
      id_place: 1,
    });
  });

  test("deve deletar um lugar de inspeção", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await PlaceInspectionModel.deletePlaceInspectionById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o lugar de inspeção não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await PlaceInspectionModel.deletePlaceInspectionById(2);

    expect(isDeleted).toBe(false);
  });
});
