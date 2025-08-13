const db = require("../../config/database");
const userModel = require("../../models/userModel");

jest.mock("../../config/database");

describe("userModel Model", () => {
  test("deve obter todos os usuários", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user: 1,
          name_app_user: "Admin",
          surname_app_user: "Dos Santos",
          email_app_user: "admin@admin.com",
          password_app_user: "admin@123",
          admin_app_user: true,
        },
      ],
    });

    const Users = await userModel.getAllUser();

    expect(Users).toEqual([
      {
        id_app_user: 1,
        name_app_user: "Admin",
        surname_app_user: "Dos Santos",
        email_app_user: "admin@admin.com",
        password_app_user: "admin@123",
        admin_app_user: true,
      },
    ]);
  });

  test("deve obter um usuário pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user: 1,
          name_app_user: "Admin",
          surname_app_user: "Dos Santos",
          email_app_user: "admin@admin.com",
          password_app_user: "admin@123",
          admin_app_user: true,
        },
      ],
    });

    const user = await userModel.getUserById(1);

    expect(user).toEqual({
      id_app_user: 1,
      name_app_user: "Admin",
      surname_app_user: "Dos Santos",
      email_app_user: "admin@admin.com",
      password_app_user: "admin@123",
      admin_app_user: true,
    });
  });

  test("deve criar um novo usuário", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user: 1,
          name_app_user: "Admin",
          surname_app_user: "Dos Santos",
          email_app_user: "admin@admin.com",
          password_app_user: "admin@123",
          admin_app_user: true,
        },
      ],
    });

    const newuser = await userModel.createUser({
      name_app_user: "Admin",
      surname_app_user: "Dos Santos",
      email_app_user: "admin@admin.com",
      admin_app_user: true,
    });

    expect(newuser).toEqual({
      id_app_user: 1,
      name_app_user: "Admin",
      surname_app_user: "Dos Santos",
      email_app_user: "admin@admin.com",
      password_app_user: "admin@123",
      admin_app_user: true,
    });
  });

  test("deve atualizar um usuário", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user: 1,
          name_app_user: "Admin",
          surname_app_user: "Dos Santos",
          email_app_user: "admin@admin.com",
          password_app_user: "admin@123",
          admin_app_user: true,
        },
      ],
    });

    const updateduser = await userModel.updateUser(1, {
      name_app_user: "Admin",
      surname_app_user: "Dos Santos",
      email_app_user: "admin@admin.com",
      password_app_user: "admin@123",
      admin_app_user: true,
    });

    expect(updateduser).toEqual({
      id_app_user: 1,
      name_app_user: "Admin",
      surname_app_user: "Dos Santos",
      email_app_user: "admin@admin.com",
      password_app_user: "admin@123",
      admin_app_user: true,
    });
  });

  test("deve deletar um usuário", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await userModel.deleteUserById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o usuário não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await userModel.deleteUserById(2);

    expect(isDeleted).toBe(false);
  });

  test("deve retornar undefined se nenhum usuario for encontrado pelo ID", async () => {
    db.query.mockResolvedValue({ rows: [] });

    const user = await userModel.getUserById(999);

    expect(user).toBeUndefined();
  });

  test("deve retornar undefined ao criar usuario se não houver retorno", async () => {
    db.query.mockResolvedValue({ rows: [] });

    const newuser = await userModel.createUser({
      name: "No One",
      email: "noone@example.com",
    });

    expect(newuser).toBeUndefined();
  });

  test("deve retornar undefined ao atualizar usuario se não houver retorno", async () => {
    db.query.mockResolvedValue({ rows: [] });

    const updateduser = await userModel.updateUser(1, {
      name_user: "Nada",
      observation_user: "Nada",
    });

    expect(updateduser).toBeUndefined();
  });

  test("deve lançar erro se o banco retornar erro em getAllUser", async () => {
    db.query.mockRejectedValue(new Error("DB error"));

    await expect(userModel.getAllUser()).rejects.toThrow("DB error");
  });

  test("deve lançar erro se o banco retornar erro em getUserById", async () => {
    db.query.mockRejectedValue(new Error("DB error"));

    await expect(userModel.getUserById(1)).rejects.toThrow("DB error");
  });

  test("deve lançar erro se o banco retornar erro em createUser", async () => {
    db.query.mockRejectedValue(new Error("DB error"));

    await expect(
      userModel.createUser({ name: "fail", email: "fail" })
    ).rejects.toThrow("DB error");
  });

  test("deve lançar erro se o banco retornar erro em updateUser", async () => {
    db.query.mockRejectedValue(new Error("DB error"));

    await expect(
      userModel.updateUser(1, { name_user: "fail" })
    ).rejects.toThrow("DB error");
  });

  test("deve lançar erro se o banco retornar erro em deleteUserById", async () => {
    db.query.mockRejectedValue(new Error("DB error"));

    await expect(userModel.deleteUserById(1)).rejects.toThrow("DB error");
  });

  test("deve verificar credenciais do usuário e retornar usuário", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user: 1,
          name_app_user: "Admin",
          email_app_user: "admin@admin.com",
        },
      ],
    });

    const user = await userModel.verifyUserCredentials(
      "admin@admin.com",
      "admin@123"
    );
    expect(user).toEqual({
      id_app_user: 1,
      name_app_user: "Admin",
      email_app_user: "admin@admin.com",
    });
  });

  test("deve retornar undefined se as credenciais não corresponderem a nenhum usuário", async () => {
    db.query.mockResolvedValue({ rows: [] });

    const user = await userModel.verifyUserCredentials(
      "fail@fail.com",
      "wrong"
    );
    expect(user).toBeUndefined();
  });

  test("deve lançar erro se o banco retornar erro em verifyUserCredentials", async () => {
    db.query.mockRejectedValue(new Error("DB error"));

    await expect(
      userModel.verifyUserCredentials("admin@admin.com", "admin@123")
    ).rejects.toThrow("DB error");
  });

  test("deve obter usuário por email", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user: 1,
          name_app_user: "Admin",
          email_app_user: "admin@admin.com",
        },
      ],
    });

    const user = await userModel.getUserByEmail({ email: "admin@admin.com" });
    expect(user).toEqual({
      id_app_user: 1,
      name_app_user: "Admin",
      email_app_user: "admin@admin.com",
    });
  });

  test("deve retornar undefined se nenhum usuário for encontrado por email", async () => {
    db.query.mockResolvedValue({ rows: [] });

    const user = await userModel.getUserByEmail({ email: "fail@fail.com" });
    expect(user).toBeUndefined();
  });

  test("deve lançar erro se o banco retornar erro em getUserByEmail", async () => {
    db.query.mockRejectedValue(new Error("DB error"));

    await expect(
      userModel.getUserByEmail({ email: "admin@admin.com" })
    ).rejects.toThrow("DB error");
  });

  test("deve criar uma senha para o usuário", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_app_user: 1,
          password_app_user: "novaSenha",
        },
      ],
    });

    const user = await userModel.createPassword("novaSenha", 1);
    expect(user).toEqual({
      id_app_user: 1,
      password_app_user: "novaSenha",
    });
  });

  test("deve retornar undefined ao criar senha se não houver retorno", async () => {
    db.query.mockResolvedValue({ rows: [] });

    const user = await userModel.createPassword("novaSenha", 1);
    expect(user).toBeUndefined();
  });

  test("deve lançar erro se o banco retornar erro em createPassword", async () => {
    db.query.mockRejectedValue(new Error("DB error"));

    await expect(userModel.createPassword("novaSenha", 1)).rejects.toThrow(
      "DB error"
    );
  });
});
