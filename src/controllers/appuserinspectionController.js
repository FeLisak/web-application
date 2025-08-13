const appUserInspectionModel = require("../models/appUserInspectionModel");

const appUserInspectionController = {
  async getAllAppUserInspections(req, res) {
    try {
      const appUserInspection =
        await appUserInspectionModel.getAllAppUserInspections();
      return res.status(200).json(appUserInspection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao listar inspeções dos usuários!" });
    }
  },

  async getAppUserInspectionById(req, res) {
    try {
      const appUserInspection =
        await appUserInspectionModel.getAppUserInspectionById(req.params.id);
      if (!appUserInspection) {
        return res
          .status(404)
          .json({ error: "Inspeção do usuário não encontrada!" });
      }
      return res.status(200).json(appUserInspection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao obter o inspeção do usuário!" });
    }
  },

  async createAppUserInspection(req, res) {
    try {
      const appUserInspection =
        await appUserInspectionModel.createAppUserInspection(req.body);
      return res.status(201).json(appUserInspection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao criar inspeção do usuário!" });
    }
  },

  async updateAppUserInspection(req, res) {
    try {
      const appUserInspection =
        await appUserInspectionModel.updateAppUserInspection(
          req.params.id,
          req.body
        );
      return res.status(201).json(appUserInspection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao editar inspeção do usuário!" });
    }
  },

  async deleteAppUserInspectionById(req, res) {
    try {
      const appUserInspection =
        await appUserInspectionModel.deleteAppUserInspectionById(req.params.id);
      if (!appUserInspection) {
        return res
          .status(404)
          .json({ error: "Inspeção do usuário não encontrada!" });
      }
      return res
        .status(200)
        .json({ message: "Inspeção deletada com sucesso!" });
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao deletar inspeção do usuário!" });
    }
  },
};

module.exports = appUserInspectionController;
