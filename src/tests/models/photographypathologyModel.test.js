const db = require("../../config/database");
const PhotographyPathologyModel = require("../../models/photographyPathologyModel");

jest.mock("../../config/database");

describe("PhotographyPathologyModel Model", () => {
  test("deve obter todas as patologias de fotografias", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_photography_pathology: 1,
          id_pathology: "/images/room1.jpg",
          id_photography: 1,
        },
      ],
    });

    const PhotographiesRoom =
      await PhotographyPathologyModel.getAllPhotographyPathology();

    expect(PhotographiesRoom).toEqual([
      {
        id_photography_pathology: 1,
        id_pathology: "/images/room1.jpg",
        id_photography: 1,
      },
    ]);
  });

  test("deve obter um patologia de fotografia pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_photography_pathology: 1,
          id_pathology: "/images/room1.jpg",
          id_photography: 1,
        },
      ],
    });

    const PhotographyPathology =
      await PhotographyPathologyModel.getPhotographyPathologyById(1);

    expect(PhotographyPathology).toEqual([
      {
        id_photography_pathology: 1,
        id_pathology: "/images/room1.jpg",
        id_photography: 1,
      },
    ]);
  });

  test("deve criar um novo patologia de fotografia", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_photography_pathology: 1,
          id_pathology: "/images/room1.jpg",
          id_photography: 1,
        },
      ],
    });

    const newPhotographyPathology =
      await PhotographyPathologyModel.createPhotographyPathology({
        name: "John Doe",
        email: "john@example.com",
      });

    expect(newPhotographyPathology).toEqual({
      id_photography_pathology: 1,
      id_pathology: "/images/room1.jpg",
      id_photography: 1,
    });
  });

  test("deve atualizar um patologia de fotografia", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_photography_pathology: 1,
          id_pathology: "/images/room1.jpg",
          id_photography: 1,
        },
      ],
    });

    const updatedPhotographyPathology =
      await PhotographyPathologyModel.updatePhotographyPathology(1, {
        name: "John Doe",
        email: "john@example.com",
      });

    expect(updatedPhotographyPathology).toEqual({
      id_photography_pathology: 1,
      id_pathology: "/images/room1.jpg",
      id_photography: 1,
    });
  });

  test("deve deletar um patologia de fotografia", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted =
      await PhotographyPathologyModel.deletePhotographyPathologyById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o patologia de fotografia não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted =
      await PhotographyPathologyModel.deletePhotographyPathologyById(2);

    expect(isDeleted).toBe(false);
  });
});
