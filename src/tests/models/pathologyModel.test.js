const db = require("../../config/database");
const PathologyModel = require("../../models/pathologyModel");

jest.mock("../../config/database");

describe("PathologyModel Model", () => {
  test("deve obter todas as patologias", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_pathology: 2,
          tower_pathology: "ge er",
          description_pathology: "r r",
          date_pathology: "2014-01-01 02:00:00",
          id_app_user: 2,
          id_manifestation: 1,
        },
      ],
    });

    const Pathologies = await PathologyModel.getAllPathology();

    expect(Pathologies).toEqual([
      {
        id_pathology: 2,
        tower_pathology: "ge er",
        description_pathology: "r r",
        date_pathology: "2014-01-01 02:00:00",
        id_app_user: 2,
        id_manifestation: 1,
      },
    ]);
  });

  test("deve obter um patologia pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_pathology: 2,
          tower_pathology: "ge er",
          description_pathology: "r r",
          date_pathology: "2014-01-01 02:00:00",
          id_app_user: 2,
          id_manifestation: 1,
        },
      ],
    });

    const Pathology = await PathologyModel.getPathologyById(1);

    expect(Pathology).toEqual({
      id_pathology: 2,
      tower_pathology: "ge er",
      description_pathology: "r r",
      date_pathology: "2014-01-01 02:00:00",
      id_app_user: 2,
      id_manifestation: 1,
    });
  });

  test("deve criar um novo patologia", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_pathology: 2,
          tower_pathology: "ge er",
          description_pathology: "r r",
          date_pathology: "2014-01-01 02:00:00",
          id_app_user: 2,
          id_manifestation: 1,
        },
      ],
    });

    const newPathology = await PathologyModel.createPathology({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newPathology).toEqual({
      id_pathology: 2,
      tower_pathology: "ge er",
      description_pathology: "r r",
      date_pathology: "2014-01-01 02:00:00",
      id_app_user: 2,
      id_manifestation: 1,
    });
  });

  test("deve atualizar um patologia", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_pathology: 2,
          tower_pathology: "ge er",
          description_pathology: "r r",
          date_pathology: "2014-01-01 02:00:00",
          id_app_user: 2,
          id_manifestation: 1,
        },
      ],
    });

    const updatedPathology = await PathologyModel.updatePathology(1, {
      name: "John Doe",
      email: "john@example.com",
    });

    expect(updatedPathology).toEqual({
      id_pathology: 2,
      tower_pathology: "ge er",
      description_pathology: "r r",
      date_pathology: "2014-01-01 02:00:00",
      id_app_user: 2,
      id_manifestation: 1,
    });
  });

  test("deve deletar um patologia", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await PathologyModel.deletePathologyById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o patologia não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await PathologyModel.deletePathologyById(2);

    expect(isDeleted).toBe(false);
  });
});
