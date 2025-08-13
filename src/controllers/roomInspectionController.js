const RoomInspectionModel = require("../models/roomInspectionModel");

const roomInspectionController = {
  async getAllRoomInspection(req, res) {
    try {
      const room_inspection = await RoomInspectionModel.getAllRoomInspection();
      return res.status(200).json(room_inspection);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao inspecionar o ambiente" });
    }
  },

  async getRoomInspectionById(req, res) {
    try {
      const { id } = req.params;
      const room_inspection = await RoomInspectionModel.getRoomInspectionById(
        id
      );
      if (!room_inspection) {
        return res
          .status(404)
          .json({ error: "Inspeção do ambiente não encontrado" });
      }
      return res.status(200).json(room_inspection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao obter a inspeção do ambiente" });
    }
  },

  async getPlaceByRoom(req, res) {
    try {
      const roomPlace = await RoomInspectionModel.getPlaceByRoom(req.params.id);
      if (!roomPlace) {
        return res
          .status(404)
          .json({ error: "Edifício da inspeção não encontrado!" });
      }
      return res.status(200).json(roomPlace);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao obter edifício da inspeção!" });
    }
  },

  async createRoomInspection(req, res) {
    try {
      const roomInpection = await RoomInspectionModel.createRoomInspection(
        req.body
      );
      return res.status(201).json(roomInpection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao criar a inspeção do ambiente" });
    }
  },

  async updateRoomInspection(req, res) {
    try {
      const { id } = req.params;
      const roomInpection = await RoomInspectionModel.updateRoomInspection(
        id,
        req.body
      );
      return res.status(201).json(roomInpection);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao atualizar a inspeção do ambiente" });
    }
  },

  async deleteRoomInspectionById(req, res) {
    try {
      const { id } = req.params;
      const roomInspection = await RoomInspectionModel.deleteRoomInspectionById(
        id
      );
      if (!roomInspection) {
        return res
          .status(404)
          .json({ error: "Inspeção do ambiente não encontrado" });
      }
      return res
        .status(200)
        .json({ message: "Inspeção do ambiente deletada com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar o Ambiente" });
    }
  },
};

module.exports = roomInspectionController;
