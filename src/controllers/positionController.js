const PositionModel = require("../models/positionModel");

const PositionController = {
  async getAllPosition(req, res) {
    try {
      const position = await PositionModel.getAllPosition();
      return res.status(200).json(position);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar cargo!" });
    }
  },

  async getPositionById(req, res) {
    try {
      const position = await PositionModel.getPositionById(req.params.id);
      if (!position) {
        return res.status(404).json({ error: "Cargo não encontrado!" });
      }
      return res.status(200).json(position);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter cargo!" });
    }
  },

  async createPosition(req, res) {
    try {
      const novaPosition = await PositionModel.createPosition(req.body);
      return res.status(201).json(novaPosition);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar cargo!" });
    }
  },

  async updatePosition(req, res) {
    try {
      const updatedPosition = await PositionModel.updatePosition(
        req.params.id,
        req.body
      );
      if (!updatedPosition) {
        return res
          .status(404)
          .json({ error: "Cargo não encontrado para edição!" });
      }
      return res.status(200).json(updatedPosition);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao editar cargo!" });
    }
  },

  async deletePositionById(req, res) {
    try {
      const positionDeleted = await PositionModel.deletePositionById(
        req.params.id
      );
      if (!positionDeleted) {
        return res.status(404).json({ error: "Cargo não encontrado!" });
      }
      return res.status(200).json({ message: "Cargo deletado com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar cargo!" });
    }
  },
};

module.exports = PositionController;
