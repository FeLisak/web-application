const inspectionAddressModel = require("../models/inspectionAddressModel");

const inspectionAddressController = {
  async getAllInspectionAddress(req, res) {
    try {
      const inspectionAddress =
        await inspectionAddressModel.getAllInspectionAddress();
      return res.status(200).json(inspectionAddress);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao listar endereços das inspeções!" });
    }
  },

  async getInspectionAddressById(req, res) {
    try {
      const inspectionAddress =
        await inspectionAddressModel.getInspectionAddressById(req.params.id);
      if (!inspectionAddress) {
        return res
          .status(404)
          .json({ error: "Endereço da inspeção não encontrado!" });
      }
      return res.status(200).json(inspectionAddress);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao obter o endereço da inspeção!" });
    }
  },

  async createInspectionAddress(req, res) {
    try {
      const inspectionAddress =
        await inspectionAddressModel.createInspectionAddress(req.body);
      return res.status(201).json(inspectionAddress);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao criar endereço da inspeção!" });
    }
  },

  async updateInspectionAddress(req, res) {
    try {
      const inspectionAddress =
        await inspectionAddressModel.updateInspectionAddress(
          req.params.id,
          req.body
        );
      return res.status(201).json(inspectionAddress);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao atualizar endereço da inspeção!" });
    }
  },

  async deleteInspectionAddressById(req, res) {
    try {
      const inspectionAddress =
        await inspectionAddressModel.deleteInspectionAddressById(req.params.id);
      if (!inspectionAddress) {
        return res
          .status(404)
          .json({ error: "Endereço da inspeção não encontrado!" });
      }
      return res
        .status(200)
        .json({ message: "Endereço da inspeção deletado com sucesso!" });
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao deletar endereço da inspeção!" });
    }
  },
};

module.exports = inspectionAddressController;
