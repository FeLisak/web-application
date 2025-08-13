jest.mock("pg", () => {
  const mPool = {
    query: jest.fn(),
    connect: jest.fn(),
  };
  return { Pool: jest.fn(() => mPool) };
});

describe("Database config", () => {
  const OLD_ENV = process.env;
  let database;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...OLD_ENV };
  });

  afterEach(() => {
    process.env = OLD_ENV;
  });

  test("should export query and connect, ssl false", () => {
    process.env.DB_SSL = "false";
    database = require("../../config/database");
    expect(typeof database.query).toBe("function");
    expect(typeof database.connect).toBe("function");
    database.connect();
    database.query("SELECT 1", []);
    const { Pool } = require("pg");
    expect(Pool).toHaveBeenCalled();
    expect(Pool.mock.results[0].value.connect).toHaveBeenCalled();
    expect(Pool.mock.results[0].value.query).toHaveBeenCalledWith("SELECT 1", []);
  });

  test("should export query and connect, ssl true", () => {
    process.env.DB_SSL = "true";
    database = require("../../config/database");
    expect(typeof database.query).toBe("function");
    expect(typeof database.connect).toBe("function");
    database.connect();
    database.query("SELECT 1", []);
    const { Pool } = require("pg");
    expect(Pool).toHaveBeenCalled();
    expect(Pool.mock.results[0].value.connect).toHaveBeenCalled();
    expect(Pool.mock.results[0].value.query).toHaveBeenCalledWith("SELECT 1", []);
  });
});
