const photographyModel = require("../models/photographyModel");

const PhotographyController = {
  async getAllPhotography(req, res) {
    try {
      const photography = await photographyModel.getAllPhotography();
      return res.status(200).json(photography);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar fotografias!" });
    }
  },

  async getPhotographyById(req, res) {
    try {
      const photography = await photographyModel.getPhotographyById(
        req.params.id
      );
      if (!photography) {
        return res.status(404).json({ error: "Fotografia não encontrada!" });
      }
      res.set("Content-Type", "image/png");
      return res.send(photography.code_photography);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter fotografia!" });
    }
  },

  async createPhotography(req, res) {
    try {
      const novaPotography = await photographyModel.createPhotography(req.body);
      return res.status(201).json(novaPotography);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao registar a fotografia!" });
    }
  },

  async updatePhotography(req, res) {
    try {
      const updatedphotography = await photographyModel.updatePhotography(
        req.params.id,
        req.body
      );
      if (!updatedphotography) {
        return res
          .status(404)
          .json({ error: "Fotografia não encontrada para edição!" });
      }
      return res.status(200).json(updatedphotography);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao editar fotografia!" });
    }
  },

  async deletePhotographyById(req, res) {
    try {
      const photographyDeleted = await photographyModel.deletePhotographyById(
        req.params.id
      );
      if (!photographyDeleted) {
        return res.status(404).json({ error: "Fotografia não encontrada!" });
      }
      return res
        .status(200)
        .json({ message: "Fotografia deletada com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar fotografia!" });
    }
  },
};

module.exports = PhotographyController;
