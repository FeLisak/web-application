const PathologyRoomModel = require("../models/pathologyRoomModel");

const PathologyRoomController = {
  async getAllPathologyRoom(req, res) {
    try {
      const pathologyRoom = await PathologyRoomModel.getAllPathologyRoom();
      return res.status(200).json(pathologyRoom);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao listar patologias da sala!" });
    }
  },

  async getPathologyRoomById(req, res) {
    try {
      const pathologyRoom = await PathologyRoomModel.getPathologyRoomById(
        req.params.id
      );
      if (!pathologyRoom) {
        return res
          .status(404)
          .json({ error: "Patologia da sala não encontrada!" });
      }
      return res.status(200).json(pathologyRoom);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao obter patologia da sala!" });
    }
  },

  async createPathologyRoom(req, res) {
    try {
      const novaPathologyRoom = await PathologyRoomModel.createPathologyRoom(
        req.body
      );
      return res.status(201).json(novaPathologyRoom);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao registrar patologia na sala!" });
    }
  },

  async updatePathologyRoom(req, res) {
    try {
      const updatedPathologyRoom = await PathologyRoomModel.updatePathologyRoom(
        req.params.id,
        req.body
      );
      if (!updatedPathologyRoom) {
        return res
          .status(404)
          .json({ error: "Patologia da sala não encontrada para edição!" });
      }
      return res.status(200).json(updatedPathologyRoom);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao editar patologia na sala!" });
    }
  },

  async deletePathologyRoomById(req, res) {
    try {
      const pathologyRoomDeleted =
        await PathologyRoomModel.deletePathologyRoomById(req.params.id);
      if (!pathologyRoomDeleted) {
        return res
          .status(404)
          .json({ error: "Patologia da sala não encontrada!" });
      }
      return res
        .status(200)
        .json({ message: "Patologia da sala deletada com sucesso!" });
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao deletar patologia da sala!" });
    }
  },
};

module.exports = PathologyRoomController;
