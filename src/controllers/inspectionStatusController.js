const inspectionStatusModel = require("../models/inspectionStatusModel");

const inspectionStatusController = {
  async getAllInspectionStatus(req, res) {
    try {
      const inspectionStatus =
        await inspectionStatusModel.getAllInspectionStatus();
      return res.status(200).json(inspectionStatus);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao obter lista de status de inspeção!" });
    }
  },

  async getInspectionStatusById(req, res) {
    try {
      const inspectionStatus =
        await inspectionStatusModel.getInspectionStatusById(req.params.id);
      if (!inspectionStatus) {
        return res.status(404).json({ error: "Status não encontrado!" });
      }
      return res.status(200).json(inspectionStatus);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter status!" });
    }
  },

  async createInspectionStatus(req, res) {
    try {
      const inspectionStatus =
        await inspectionStatusModel.createInspectionStatus(req.body);
      return res.status(201).json(inspectionStatus);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar status!" });
    }
  },

  async updateInspectionStatus(req, res) {
    try {
      const inspectionStatus =
        await inspectionStatusModel.updateInspectionStatus(
          req.params.id,
          req.body
        );
      return res.status(201).json(inspectionStatus);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar status!" });
    }
  },

  async deleteInspectionStatusById(req, res) {
    try {
      const inspectionStatus =
        await inspectionStatusModel.deleteInspectionStatusById(req.params.id);
      if (!inspectionStatus) {
        return res.status(404).json({ error: "Status não encontrado!" });
      }
      return res.status(200).json({ message: "Status deletado com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar status!" });
    }
  },
};

module.exports = inspectionStatusController;
