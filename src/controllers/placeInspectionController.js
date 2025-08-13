const PlaceInspectionModel = require("../models/placeInspectionModel");

const PlaceInspectionController = {
  async getAllPlaceInspection(req, res) {
    try {
      const placeInspections =
        await PlaceInspectionModel.getAllPlaceInspection();
      return res.status(200).json(placeInspections);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao listar edifícios da inspeção!" });
    }
  },

  async getPlaceInspectionById(req, res) {
    try {
      const placeInspection = await PlaceInspectionModel.getPlaceInspectionById(
        req.params.id
      );
      if (!placeInspection) {
        return res
          .status(404)
          .json({ error: "Edifício da inspeção não encontrado!" });
      }
      return res.status(200).json(placeInspection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao obter edifício da inspeção!" });
    }
  },

  async getInspectionByPlace(req, res) {
    try {
      const placeInspection = await PlaceInspectionModel.getInspectionByPlace(
        req.params.id
      );
      if (!placeInspection) {
        return res
          .status(404)
          .json({ error: "Edifício da inspeção não encontrado!" });
      }
      return res.status(200).json(placeInspection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao obter edifício da inspeção!" });
    }
  },

  async createPlaceInspection(req, res) {
    try {
      const newPlaceInspection =
        await PlaceInspectionModel.createPlaceInspection(req.body);
      return res.status(201).json(newPlaceInspection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao criar edifício da inspeção!" });
    }
  },

  async updatePlaceInspection(req, res) {
    try {
      const updatedPlaceInspection =
        await PlaceInspectionModel.updatePlaceInspection(
          req.params.id,
          req.body
        );
      if (!updatedPlaceInspection) {
        return res.status(404).json({
          error: "Edifício da inspeção não encontrado para edição!",
        });
      }
      return res.status(200).json(updatedPlaceInspection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao editar edifício da inspeção!" });
    }
  },

  async deletePlaceInspectionById(req, res) {
    try {
      const wasDeleted = await PlaceInspectionModel.deletePlaceInspectionById(
        req.params.id
      );
      if (!wasDeleted) {
        return res
          .status(404)
          .json({ error: "Edifício da inspeção não encontrado!" });
      }
      return res
        .status(200)
        .json({ message: "Edifício da inspeção deletado com sucesso!" });
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao deletar edifício da inspeção!" });
    }
  },
};

module.exports = PlaceInspectionController;
