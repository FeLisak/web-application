const db = require("../../config/database");
const AppUserInspectionModel = require("../../models/appUserInspectionModel");

jest.mock("../../config/database");

describe("AppUserInspectionModel Model", () => {
  test("deve obter todas as inspeções dos usuários", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user_inspection: 1,
          id_inspection: 1,
          id_app_user: 1,
          id_position: 1,
        },
      ],
    });

    const appUserInspections =
      await AppUserInspectionModel.getAllAppUserInspections();

    expect(appUserInspections).toEqual([
      {
        id_app_user_inspection: 1,
        id_inspection: 1,
        id_app_user: 1,
        id_position: 1,
      },
    ]);
  });

  test("deve obter um usuário pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user_inspection: 1,
          id_inspection: 1,
          id_app_user: 1,
          id_position: 1,
        },
      ],
    });

    const appUserInspection =
      await AppUserInspectionModel.getAppUserInspectionById(1);

    expect(appUserInspection).toEqual([
      {
        id_app_user_inspection: 1,
        id_inspection: 1,
        id_app_user: 1,
        id_position: 1,
      },
    ]);
  });

  test("deve criar um novo usuário", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user_inspection: 1,
          id_inspection: 1,
          id_app_user: 1,
          id_position: 1,
        },
      ],
    });

    const newAppUserInspection =
      await AppUserInspectionModel.createAppUserInspection({
        name: "John Doe",
        email: "john@example.com",
      });

    expect(newAppUserInspection).toEqual({
      id_app_user_inspection: 1,
      id_inspection: 1,
      id_app_user: 1,
      id_position: 1,
    });
  });

  test("deve retornar undefined ao criar usuário se não houver retorno", async () => {
    db.query.mockResolvedValue({ rows: [] });

    const newAppUserInspection =
      await AppUserInspectionModel.createAppUserInspection({
        name: "John Doe",
        email: "john@example.com",
      });

    expect(newAppUserInspection).toBeUndefined();
  });

  test("deve atualizar um usuário", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user_inspection: 1,
          id_inspection: 1,
          id_app_user: 1,
          id_position: 1,
        },
      ],
    });

    const updatedAppUserInspection =
      await AppUserInspectionModel.updateAppUserInspection(1, {
        name: "John Doe",
        email: "john@example.com",
      });

    expect(updatedAppUserInspection).toEqual({
      id_app_user_inspection: 1,
      id_inspection: 1,
      id_app_user: 1,
      id_position: 1,
    });
  });

  test("deve retornar undefined ao atualizar usuário se não houver retorno", async () => {
    db.query.mockResolvedValue({ rows: [] });

    const updatedAppUserInspection =
      await AppUserInspectionModel.updateAppUserInspection(1, {
        name: "John Doe",
        email: "john@example.com",
      });

    expect(updatedAppUserInspection).toBeUndefined();
  });

  test("deve deletar um usuário", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await AppUserInspectionModel.deleteAppUserInspectionById(
      1
    );

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o usuário não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await AppUserInspectionModel.deleteAppUserInspectionById(
      2
    );

    expect(isDeleted).toBe(false);
  });
});
