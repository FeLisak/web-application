const RoomModel = require("../models/roomModel");
const RoomInspectionModel = require("../models/roomInspectionModel");
const path = require("path");
const { console } = require("inspector");

const RoomController = {
  async getAllRoom(req, res) {
    try {
      const room = await RoomModel.getAllRoom();
      return res.status(200).json(room);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar sistemas" });
    }
  },

  async getRoomById(req, res) {
    try {
      const { id } = req.params;
      const room = await RoomModel.getRoomById(id);
      if (!room) {
        return res.status(404).json({ error: "Sistemas não encontrada" });
      }
      return res.status(200).json(room);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter a sistemas" });
    }
  },

  async createRoom(req, res) {
    try {
      const data = {
        name_room: req.body.name_room,
        observation_room: req.body.observation_room,
      };
      const newRoom = await RoomModel.createRoom(data);

      try {
        const placeRoomData = {
          id_room: newRoom.id_room,
          id_place: req.body.placeId,
        };
        const inspection = await RoomInspectionModel.createRoomInspection(
          placeRoomData
        );
        return res.redirect("/ambients/" + placeRoomData.id_place);
      } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao criar inspeção!" });
      }
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar ambiente!" });
    }
  },

  async updateRoom(req, res) {
    try {
      const { id } = req.params;
      const data = req.body;
      const updatedRoom = await RoomModel.updateRoom(id, data);
      if (!updatedRoom) {
        return res
          .status(404)
          .json({ error: "Sala não encontrada para atualização" });
      }
      return res.status(200).json(updatedRoom);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar a sala" });
    }
  },

  async deleteRoomById(req, res) {
    try {
      const { id } = req.params;
      const roomDeleted = await RoomModel.deleteRoomById(id);
      if (!roomDeleted) {
        return res.status(404).json({ error: "Sistemas não encontrada" });
      }
      return res
        .status(200)
        .json({ message: "Ambiente deletado com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar a sistemas" });
    }
  },
};

module.exports = RoomController;
