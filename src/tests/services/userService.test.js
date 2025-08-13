const userService = require("../../services/userService");
const fetch = require("node-fetch");
const userModel = require("../../models/userModel");

jest.mock("node-fetch");
jest.mock("../../models/userModel");

describe("userService", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("getUsers retorna lista de usuários", async () => {
    const mockUsers = [{ id_app_user: 1, name_app_user: "Admin" }];
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUsers,
    });

    const result = await userService.getUsers();
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining("/api/v1/users")
    );
    expect(result).toEqual(mockUsers);
  });

  test("getUsers lança erro se fetch falhar", async () => {
    fetch.mockResolvedValueOnce({ ok: false });
    await expect(userService.getUsers()).rejects.toThrow(
      "Erro ao buscar usuários!"
    );
  });

  test("validatePasswordMatch retorna válido para senhas iguais", async () => {
    const result = await userService.validatePasswordMatch("abc123", "abc123");
    expect(result).toEqual({ valid: true, error: null });
  });

  test("validatePasswordMatch retorna erro para senhas diferentes", async () => {
    const result = await userService.validatePasswordMatch("abc", "def");
    expect(result).toEqual({ valid: false, error: "As senhas não coincidem!" });
  });

  test("validatePasswordMatch retorna erro para campos vazios", async () => {
    const result = await userService.validatePasswordMatch("", "");
    expect(result).toEqual({
      valid: false,
      error: "Senha e confirmação são obrigatórias!",
    });
  });

  test("validatePasswordMatch retorna erro para senha inválida (menos de 6 caracteres)", async () => {
    const result = await userService.validatePasswordMatch("abc12", "abc12");
    expect(result).toEqual({
      valid: false,
      error: "A senha deve conter ao menos 6 caracteres, números e letras",
    });
  });

  test("validatePasswordMatch retorna erro para senha sem números", async () => {
    const result = await userService.validatePasswordMatch("abcdef", "abcdef");
    expect(result).toEqual({
      valid: false,
      error: "A senha deve conter ao menos 6 caracteres, números e letras",
    });
  });

  test("validatePasswordMatch retorna erro para senha sem letras", async () => {
    const result = await userService.validatePasswordMatch("123456", "123456");
    expect(result).toEqual({
      valid: false,
      error: "A senha deve conter ao menos 6 caracteres, números e letras",
    });
  });

  test("validatePasswordMatch retorna válido para senha com letras e números", async () => {
    const result = await userService.validatePasswordMatch("abc123", "abc123");
    expect(result).toEqual({ valid: true, error: null });
  });

  test("prepareUserData processa dados válidos corretamente", async () => {
    userModel.getUserByEmail.mockResolvedValueOnce(null);

    const inputData = {
      name: "  John  ",
      surname: "  Doe  ",
      email: "john@example.com",
      admin: "on",
    };

    const result = await userService.prepareUserData(inputData);

    expect(result).toEqual({
      name: "John",
      surname: "Doe",
      email: "john@example.com",
      admin: true,
    });
  });

  test("prepareUserData define admin como false quando não é 'on' ou 'true'", async () => {
    userModel.getUserByEmail.mockResolvedValueOnce(null);

    const inputData = {
      name: "  John  ",
      surname: "  Doe  ",
      email: "john@example.com",
      admin: "off",
    };

    const result = await userService.prepareUserData(inputData);
    expect(result.admin).toBe(false);
    expect(result.name).toBe("John");
    expect(result.surname).toBe("Doe");
  });

  test("prepareUserData define admin como true quando é 'true'", async () => {
    userModel.getUserByEmail.mockResolvedValueOnce(null);

    const inputData = {
      name: "John",
      surname: "Doe",
      email: "john@example.com",
      admin: "true",
    };

    const result = await userService.prepareUserData(inputData);
    expect(result.admin).toBe(true);
  });

  test("prepareUserData lança erro para campos obrigatórios vazios", async () => {
    await expect(userService.prepareUserData({})).rejects.toThrow(
      "Nome, e-mail e senha são obrigatórios."
    );

    await expect(userService.prepareUserData({ name: "John" })).rejects.toThrow(
      "Nome, e-mail e senha são obrigatórios."
    );

    await expect(
      userService.prepareUserData({ name: "John", surname: "Doe" })
    ).rejects.toThrow("Nome, e-mail e senha são obrigatórios.");
  });

  test("prepareUserData lança erro para e-mail inválido", async () => {
    const inputData = {
      name: "John",
      surname: "Doe",
      email: "invalid-email",
    };

    await expect(userService.prepareUserData(inputData)).rejects.toThrow(
      "E-mail inválido."
    );
  });

  test("prepareUserData processa dados mesmo com e-mail já cadastrado", async () => {
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();
    userModel.getUserByEmail.mockResolvedValueOnce({ id: 1 });

    const inputData = {
      name: "John",
      surname: "Doe",
      email: "john@example.com",
      admin: "on",
    };

    const result = await userService.prepareUserData(inputData);

    expect(consoleSpy).toHaveBeenCalledWith("E-mail já cadastrado.");
    expect(result).toEqual({
      name: "John",
      surname: "Doe",
      email: "john@example.com",
      admin: true,
    });

    consoleSpy.mockRestore();
  });
});
