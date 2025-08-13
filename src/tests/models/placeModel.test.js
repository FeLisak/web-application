const db = require("../../config/database");
const PlaceModel = require("../../models/placeModel");

jest.mock("../../config/database");

describe("PlaceModel Model", () => {
  test("deve obter todas os lugares", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_place: 1,
          name_place: "/images/room1.jpg",
          observation_place: "predio2",
        },
      ],
    });

    const Places = await PlaceModel.getAllPlace();

    expect(Places).toEqual([
      {
        id_place: 1,
        name_place: "/images/room1.jpg",
        observation_place: "predio2",
      },
    ]);
  });

  test("deve obter um lugar pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_place: 1,
          name_place: "/images/room1.jpg",
          observation_place: "predio2",
        },
      ],
    });

    const Place = await PlaceModel.getPlaceById(1);

    expect(Place).toEqual({
      id_place: 1,
      name_place: "/images/room1.jpg",
      observation_place: "predio2",
    });
  });

  test("deve criar um novo lugar", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_place: 1,
          name_place: "/images/room1.jpg",
          observation_place: "predio2",
        },
      ],
    });

    const newPlace = await PlaceModel.createPlace({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newPlace).toEqual({
      id_place: 1,
      name_place: "/images/room1.jpg",
      observation_place: "predio2",
    });
  });

  test("deve atualizar um lugar", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_place: 1,
          name_place: "/images/room1.jpg",
          observation_place: "predio2",
        },
      ],
    });

    const updatedPlace = await PlaceModel.updatePlace(1, {
      name: "John Doe",
      email: "john@example.com",
    });

    expect(updatedPlace).toEqual({
      id_place: 1,
      name_place: "/images/room1.jpg",
      observation_place: "predio2",
    });
  });

  test("deve deletar um lugar", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await PlaceModel.deletePlaceById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o lugar não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await PlaceModel.deletePlaceById(2);

    expect(isDeleted).toBe(false);
  });
});
