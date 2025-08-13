const db = require("../../config/database");
const InspectionModel = require("../../models/inspectionModel");

jest.mock("../../config/database");

describe("InspectionModel Model", () => {
  test("deve obter todas as inspeções", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection: 1,
          title_inspection: "Rachadura no chão",
          name_building_inspection: "Prédio Central",
          start_date_inspection: "2018-01-01 00:00:00",
          conclusion_date_inspection: "2021-01-01 00:00:00",
          floor_plan_inspection: "Sem planta definida",
          id_inspection_type: 1,
          id_inspection_status: 3,
          id_inspection_address: 1,
        },
      ],
    });

    const Inspections = await InspectionModel.getAllInspections();

    expect(Inspections).toEqual([
      {
        id_inspection: 1,
        title_inspection: "Rachadura no chão",
        name_building_inspection: "Prédio Central",
        start_date_inspection: "2018-01-01 00:00:00",
        conclusion_date_inspection: "2021-01-01 00:00:00",
        floor_plan_inspection: "Sem planta definida",
        id_inspection_type: 1,
        id_inspection_status: 3,
        id_inspection_address: 1,
      },
    ]);
  });

  test("deve obter todos os projetos", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_project: 1,
          name_project: "Projeto Central",
          description_project: "Projeto de teste",
          start_date_project: "2018-01-01 00:00:00",
          end_date_project: "2021-01-01 00:00:00",
        },
      ],
    });

    const Projects = await InspectionModel.getAllProjects();

    expect(Projects).toEqual([
      {
        id_project: 1,
        name_project: "Projeto Central",
        description_project: "Projeto de teste",
        start_date_project: "2018-01-01 00:00:00",
        end_date_project: "2021-01-01 00:00:00",
      },
    ]);
  });

  test("deve obter um inspeção pelo ID", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection: 1,
          title_inspection: "Rachadura no chão",
          name_building_inspection: "Prédio Central",
          start_date_inspection: "2018-01-01 00:00:00",
          conclusion_date_inspection: "2021-01-01 00:00:00",
          floor_plan_inspection: "Sem planta definida",
          id_inspection_type: 1,
          id_inspection_status: 3,
          id_inspection_address: 1,
        },
      ],
    });

    const Inspection = await InspectionModel.getInspectionById(1);

    expect(Inspection).toEqual({
      id_inspection: 1,
      title_inspection: "Rachadura no chão",
      name_building_inspection: "Prédio Central",
      start_date_inspection: "2018-01-01 00:00:00",
      conclusion_date_inspection: "2021-01-01 00:00:00",
      floor_plan_inspection: "Sem planta definida",
      id_inspection_type: 1,
      id_inspection_status: 3,
      id_inspection_address: 1,
    });
  });

  test("deve criar um novo inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection: 1,
          title_inspection: "Rachadura no chão",
          name_building_inspection: "Prédio Central",
          start_date_inspection: "2018-01-01 00:00:00",
          conclusion_date_inspection: "2021-01-01 00:00:00",
          floor_plan_inspection: "Sem planta definida",
          id_inspection_type: 1,
          id_inspection_status: 3,
          id_inspection_address: 1,
        },
      ],
    });

    const newInspection = await InspectionModel.createInspection({
      name: "John Doe",
      email: "john@example.com",
    });

    expect(newInspection).toEqual({
      id_inspection: 1,
      title_inspection: "Rachadura no chão",
      name_building_inspection: "Prédio Central",
      start_date_inspection: "2018-01-01 00:00:00",
      conclusion_date_inspection: "2021-01-01 00:00:00",
      floor_plan_inspection: "Sem planta definida",
      id_inspection_type: 1,
      id_inspection_status: 3,
      id_inspection_address: 1,
    });
  });

  test("deve atualizar um inspeção", async () => {
    db.query.mockResolvedValue({
      rows: [
        {
          id_inspection: 1,
          title_inspection: "Rachadura no chão",
          name_building_inspection: "Prédio Central",
          start_date_inspection: "2018-01-01 00:00:00",
          conclusion_date_inspection: "2021-01-01 00:00:00",
          floor_plan_inspection: "Sem planta definida",
          id_inspection_type: 1,
          id_inspection_status: 3,
          id_inspection_address: 1,
        },
      ],
    });

    const updatedInspection = await InspectionModel.updateInspection(1, {
      name: "John Doe",
      email: "john@example.com",
    });

    expect(updatedInspection).toEqual({
      id_inspection: 1,
      title_inspection: "Rachadura no chão",
      name_building_inspection: "Prédio Central",
      start_date_inspection: "2018-01-01 00:00:00",
      conclusion_date_inspection: "2021-01-01 00:00:00",
      floor_plan_inspection: "Sem planta definida",
      id_inspection_type: 1,
      id_inspection_status: 3,
      id_inspection_address: 1,
    });
  });

  test("deve deletar um inspeção", async () => {
    db.query.mockResolvedValue({ rowCount: 1 });

    const isDeleted = await InspectionModel.deleteInspectionById(1);

    expect(isDeleted).toBe(true);
  });

  test("deve retornar false se o inspeção não for encontrado para deleção", async () => {
    db.query.mockResolvedValue({ rowCount: 0 });

    const isDeleted = await InspectionModel.deleteInspectionById(2);

    expect(isDeleted).toBe(false);
  });
});
