const inspectionTypeModel = require("../models/inspectionTypeModel");

const inspectionTypeController = {
  async getAllInspectionType(req, res) {
    try {
      const inspectionType = await inspectionTypeModel.getAllInspectionType();
      return res.status(200).json(inspectionType);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter tipo de inspeção!" });
    }
  },

  async getInspectionTypeById(req, res) {
    try {
      const inspectionType = await inspectionTypeModel.getInspectionTypeById(
        req.params.id
      );
      if (!inspectionType) {
        return res
          .status(404)
          .json({ error: "Tipo de inspeção não encontrado!" });
      }
      return res.status(200).json(inspectionType);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter tipo de inspeção!" });
    }
  },

  async createInspectionType(req, res) {
    try {
      const inspectionType = await inspectionTypeModel.createInspectionType(
        req.body
      );
      return res.status(201).json(inspectionType);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar tipo de inspeção!" });
    }
  },

  async updateInspectionType(req, res) {
    try {
      const inspectionType = await inspectionTypeModel.updateInspectionType(
        req.params.id,
        req.body
      );
      return res.status(201).json(inspectionType);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao editar tipo de inspeção!" });
    }
  },

  async deleteInspectionTypeById(req, res) {
    try {
      const inspectionType = await inspectionTypeModel.deleteInspectionTypeById(
        req.params.id
      );
      if (!inspectionType) {
        return res
          .status(404)
          .json({ error: "Tipo de inspeção não encontrado!" });
      }
      return res
        .status(200)
        .json({ message: "Tipo de inspeção deletada com sucesso!" });
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao deletar tipo de inspeção!" });
    }
  },
};

module.exports = inspectionTypeController;
