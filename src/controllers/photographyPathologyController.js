const photographyPathologyModel = require("../models/photographyPathologyModel");

const PhotographyPathologyController = {
  async getAllPhotographyPathology(req, res) {
    try {
      const photographyPathology =
        await photographyPathologyModel.getAllPhotographyPathology();
      return res.status(200).json(photographyPathology);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao listar fotografias da patologia!" });
    }
  },

  async getPhotographyPathologyById(req, res) {
    try {
      const photographyPathology =
        await photographyPathologyModel.getPhotographyPathologyById(
          req.params.id
        );
      if (!photographyPathology) {
        return res
          .status(404)
          .json({ error: "Fotografia da patologia não encontrada!" });
      }
      return res.status(200).json(photographyPathology);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao obter fotografia da patologia!" });
    }
  },

  async createPhotographyPathology(req, res) {
    try {
      const novaPotographyPathology =
        await photographyPathologyModel.createPhotographyPathology(req.body);
      return res.status(201).json(novaPotographyPathology);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao registrar fotografia da patologia!" });
    }
  },

  async updatePhotographyPathology(req, res) {
    try {
      const updatedphotographyPathology =
        await photographyPathologyModel.updatePhotographyPathology(
          req.params.id,
          req.body
        );
      if (!updatedphotographyPathology) {
        return res.status(404).json({
          error: "Fotografia da patologia não encontrada para edição!",
        });
      }
      return res.status(200).json(updatedphotographyPathology);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao editar fotografia da patologia!" });
    }
  },

  async deletePhotographyPathologyById(req, res) {
    try {
      const photographyPathologyDeleted =
        await photographyPathologyModel.deletePhotographyPathologyById(
          req.params.id
        );
      if (!photographyPathologyDeleted) {
        return res
          .status(404)
          .json({ error: "Fotografia da patologia não encontrada!" });
      }
      return res
        .status(200)
        .json({ message: "Fotografia da patologia deletada com sucesso!" });
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao deletar fotografia da patologia!" });
    }
  },
};

module.exports = PhotographyPathologyController;
