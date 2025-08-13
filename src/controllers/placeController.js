const { inspect } = require("util");
const PlaceModel = require("../models/placeModel");
const path = require("path");
const PlaceInspectionModel = require("../models/placeInspectionModel");

const PlaceController = {
  async getAllPlace(req, res) {
    try {
      const place = await PlaceModel.getAllPlace();
      return res.status(200).json(place);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar edifícios!" });
    }
  },

  async getPlaceById(req, res) {
    try {
      const place = await PlaceModel.getPlaceById(req.params.id);
      if (!place) {
        return res.status(404).json({ error: "Edifício não encontrado!" });
      }
      return res.status(200).json(place);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter edifício!" });
    }
  },

  async createPlace(req, res) {
    try {
      const data = {
        name_place: req.body.name,
        observation_place: req.body.description,
      };
      const newPlace = await PlaceModel.createPlace(data);
      try {
        const inspectionRoomData = {
          id_place: newPlace.id_place,
          id_inspection: req.body.inspectionId,
        };
        const inspection = await PlaceInspectionModel.createPlaceInspection(
          inspectionRoomData
        );
        return res.redirect("/buildings/" + inspectionRoomData.id_inspection);
      } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao criar inspeção!" });
      }
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar edifício!" });
    }
  },

  async updatePlace(req, res) {
    try {
      const data = {
        name_place: req.body.name,
        observation_place: req.body.description,
      };
      const updatedPlace = await PlaceModel.updatePlace(req.params.id, data);
      if (!updatedPlace) {
        return res
          .status(404)
          .json({ error: "Edifício não encontrado para edição!" });
      }
      return res.status(200).json(updatedPlace);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao editar edifício!" });
    }
  },

  async deletePlaceById(req, res) {
    try {
      const placeDeleted = await PlaceModel.deletePlaceById(req.params.id);
      if (!placeDeleted) {
        return res.status(404).json({ error: "Edifício não encontrado!" });
      }
      return res
        .status(200)
        .json({ message: "Edifício deletado com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar edifício!" });
    }
  },
};

module.exports = PlaceController;
