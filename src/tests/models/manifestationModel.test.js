const db = require("../../config/database");
const ManifestationModel = require("../../models/manifestationModel");

jest.mock("../../config/database");

describe("ManifestationModel Model", () => {
  test("deve obter todas as manifestaçãos", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_manifestation: 1,
          name_manifestation: "Fissura",
          description_manifestation: "Fissura visível no chão",
          id_system: 1,
        },
      ],
    });

    const Manifestations = await ManifestationModel.getAllManifestation();

    expect(Manifestations).toEqual([
      {
        id_manifestation: 1,
        name_manifestation: "Fissura",
        description_manifestation: "Fissura visível no chão",
        id_system: 1,
      },
    ]);
  });

  test("deve obter um manifestação pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_manifestation: 1,
          name_manifestation: "Fissura",
          description_manifestation: "Fissura visível no chão",
          id_system: 1,
        },
      ],
    });

    const ManifestationBySystem =
      await ManifestationModel.getManifestationBySystemId(1);
    const Manifestation = await ManifestationModel.getManifestationById(1);

    expect(ManifestationBySystem).toEqual([
      {
        id_manifestation: 1,
        name_manifestation: "Fissura",
        description_manifestation: "Fissura visível no chão",
        id_system: 1,
      },
    ]);
    expect(Manifestation).toEqual({
      id_manifestation: 1,
      name_manifestation: "Fissura",
      description_manifestation: "Fissura visível no chão",
      id_system: 1,
    });
  });

  test("deve criar um novo manifestação", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_manifestation: 1,
          name_manifestation: "Fissura",
          description_manifestation: "Fissura visível no chão",
          id_system: 1,
        },
      ],
    });

    const newManifestation = await ManifestationModel.createManifestation({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newManifestation).toEqual({
      id_manifestation: 1,
      name_manifestation: "Fissura",
      description_manifestation: "Fissura visível no chão",
      id_system: 1,
    });
  });

  test("deve atualizar um manifestação", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_manifestation: 1,
          name_manifestation: "Fissura",
          description_manifestation: "Fissura visível no chão",
          id_system: 1,
        },
      ],
    });

    const updatedManifestation = await ManifestationModel.updateManifestation(
      1,
      {
        name: "John Doe",
        email: "john@example.com",
      }
    );

    expect(updatedManifestation).toEqual({
      id_manifestation: 1,
      name_manifestation: "Fissura",
      description_manifestation: "Fissura visível no chão",
      id_system: 1,
    });
  });

  test("deve deletar um manifestação", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await ManifestationModel.deleteManifestationById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o manifestação não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await ManifestationModel.deleteManifestationById(2);

    expect(isDeleted).toBe(false);
  });
});
