const db = require("../../config/database");
const PhotographyModel = require("../../models/photographyModel");

jest.mock("../../config/database");

describe("PhotographyModel Model", () => {
  test("deve obter todas as inspeções dos usuários", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_photography: 1,
          path_photography: "/images/room1.jpg",
        },
      ],
    });

    const Photographies = await PhotographyModel.getAllPhotography();

    expect(Photographies).toEqual([
      {
        id_photography: 1,
        path_photography: "/images/room1.jpg",
      },
    ]);
  });

  test("deve obter um usuário pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_photography: 1,
          path_photography: "/images/room1.jpg",
        },
      ],
    });

    const Photography = await PhotographyModel.getPhotographyById(1);

    expect(Photography).toEqual({
      id_photography: 1,
      path_photography: "/images/room1.jpg",
    });
  });

  test("deve criar um novo usuário", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_photography: 1,
          path_photography: "/images/room1.jpg",
        },
      ],
    });

    const newPhotography = await PhotographyModel.createPhotography({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newPhotography).toEqual({
      id_photography: 1,
      path_photography: "/images/room1.jpg",
    });
  });

  test("deve atualizar um usuário", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_photography: 1,
          path_photography: "/images/room1.jpg",
        },
      ],
    });

    const updatedPhotography = await PhotographyModel.updatePhotography(1, {
      name: "John Doe",
      email: "john@example.com",
    });

    expect(updatedPhotography).toEqual({
      id_photography: 1,
      path_photography: "/images/room1.jpg",
    });
  });

  test("deve deletar um usuário", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await PhotographyModel.deletePhotographyById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o usuário não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await PhotographyModel.deletePhotographyById(2);

    expect(isDeleted).toBe(false);
  });
});
