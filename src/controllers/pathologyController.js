const PathologyModel = require("../models/pathologyModel");
const PathologyRoomModel = require("../models/pathologyRoomModel");
const PhotographyModel = require("../models/photographyModel");
const PhotographyPatholyModel = require("../models/photographyPathologyModel");
const fs = require("fs");

const PathologyController = {
  async getAllPathology(req, res) {
    try {
      const pathology = await PathologyModel.getAllPathology();
      return res.status(200).json(pathology);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar patologias!" });
    }
  },

  async getPathologyById(req, res) {
    try {
      const pathology = await PathologyModel.getPathologyById(req.params.id);
      if (!pathology) {
        return res.status(404).json({ error: "Patologia não encontrada!" });
      }
      return res.status(200).json(pathology);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter patologia!" });
    }
  },

  async createPathology(req, res) {
    try {
      const novaPathology = await PathologyModel.createPathology(req.body);

      try {
        const pathologyRoomData = {
          id_pathology: novaPathology.id_pathology,
          id_room: req.body.roomId,
        };
        await PathologyRoomModel.createPathologyRoom(pathologyRoomData);
        try {
          let photographyBuffer = null;
          if (req.file) {
            photographyBuffer = fs.readFileSync(req.file.path);
            fs.unlinkSync(req.file.path);
          }
          photography = await PhotographyModel.createPhotography(
            photographyBuffer
          );
          try {
            const photographyPatologyData = {
              id_pathology: novaPathology.id_pathology,
              id_photography: photography.id_photography,
            };
            await PhotographyPatholyModel.createPhotographyPathology(
              photographyPatologyData
            );
            return res.status(201).json(novaPathology);
          } catch (error) {
            console.error(error);
            return res.status(500).json({
              error: "Erro ao atribuir uma fotografia a uma patologia!",
            });
          }
        } catch (error) {
          console.error(error);
          return res.status(500).json({ error: "Erro ao criar fotografia!" });
        }
      } catch (error) {
        console.error(error);
        return res
          .status(500)
          .json({ error: "Erro ao atribuir patologia à uma sala!" });
      }
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar patologia!" });
    }
  },

  async updatePathology(req, res) {
    try {
      const updatedPathology = await PathologyModel.updatePathology(
        req.params.id,
        req.body
      );
      if (!updatedPathology) {
        return res
          .status(404)
          .json({ error: "Patologia não encontrada para edição!" });
      }
      return res.status(200).json(updatedPathology);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao editar a patologia!" });
    }
  },

  async deletePathologyById(req, res) {
    try {
      const pathologyDeleted = await PathologyModel.deletePathologyById(
        req.params.id
      );
      if (!pathologyDeleted) {
        return res.status(404).json({ error: "Patologia não encontrada!" });
      }
      return res
        .status(200)
        .json({ message: "Patologia deletada com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar patologia!" });
    }
  },
};

module.exports = PathologyController;
