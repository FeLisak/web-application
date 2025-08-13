const SystemModel = require("../models/systemModel");

const SystemController = {
  async getAllSystem(req, res) {
    try {
      const system = await SystemModel.getAllSystem();
      return res.status(200).json(system);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar sistemas!" });
    }
  },

  async getSystemById(req, res) {
    try {
      const system = await SystemModel.getSystemById(req.params.id);
      if (!system) {
        return res.status(404).json({ error: "Sistema não encontrado!" });
      }
      return res.status(200).json(system);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter a sistema!" });
    }
  },

  async createSystem(req, res) {
    try {
      const novaSystem = await SystemModel.createSystem(req.body);
      return res.status(201).json(novaSystem);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar a sistema!" });
    }
  },

  async updateSystem(req, res) {
    try {
      const updatedSystem = await SystemModel.updateSystem(
        req.params.id,
        req.body
      );
      if (!updatedSystem) {
        return res
          .status(404)
          .json({ error: "Sistema não encontrado para edição!" });
      }
      return res.status(200).json(updatedSystem);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar a sistema!" });
    }
  },

  async deleteSystemById(req, res) {
    try {
      const systemDeleted = await SystemModel.deleteSystemById(req.params.id);
      if (!systemDeleted) {
        return res.status(404).json({ error: "Sistema não encontrado!" });
      }
      return res.status(200).json({ message: "Sistema deletado com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar a sistema!" });
    }
  },
};

module.exports = SystemController;
