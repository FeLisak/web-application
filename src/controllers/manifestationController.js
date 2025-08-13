const ManifestationModel = require("../models/manifestationModel");

const ManifestationController = {
  async getAllManifestation(req, res) {
    try {
      const manifestations = await ManifestationModel.getAllManifestation();
      return res.status(200).json(manifestations);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar manifestações!" });
    }
  },

  async getManifestationBySystemId(req, res) {
    try {
      const manifestation = await ManifestationModel.getManifestationBySystemId(
        req.params.id
      );
      if (!manifestation) {
        return res.status(404).json({ error: "Manifestação não encontrada!" });
      }
      return res.status(200).json(manifestation);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter manifestação!" });
    }
  },

  async getManifestationById(req, res) {
    try {
      const manifestation = await ManifestationModel.getManifestationById(
        req.params.id
      );
      if (!manifestation) {
        return res.status(404).json({ error: "Manifestação não encontrada!" });
      }
      return res.status(200).json(manifestation);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter manifestação!" });
    }
  },

  async createManifestation(req, res) {
    try {
      const newManifestation = await ManifestationModel.createManifestation(
        req.body
      );
      return res.status(201).json(newManifestation);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar manifestação!" });
    }
  },

  async updateManifestation(req, res) {
    try {
      const updatedManifestation = await ManifestationModel.updateManifestation(
        req.params.id,
        req.body
      );
      if (!updatedManifestation) {
        return res
          .status(404)
          .json({ error: "Manifestação não encontrada para edição!" });
      }
      return res.status(200).json(updatedManifestation);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao editar manifestação!" });
    }
  },

  async deleteManifestationById(req, res) {
    try {
      const manifestationDeleted =
        await ManifestationModel.deleteManifestationById(req.params.id);
      if (!manifestationDeleted) {
        return res.status(404).json({ error: "Manifestação não encontrada!" });
      }
      return res
        .status(200)
        .json({ message: "Manifestação deletada com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar manifestação!" });
    }
  },
};

module.exports = ManifestationController;
