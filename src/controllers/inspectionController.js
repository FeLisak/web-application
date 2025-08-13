const path = require("path");
const fs = require("fs");
const inspectionModel = require("../models/inspectionModel");
const inspectionAddressModel = require("../models/inspectionAddressModel");
const inspectionAddressService = require("../services/inspectionAddressServices");
const appUserInspectionModel = require("../models/appUserInspectionModel");

const inspectionController = {
  async getAllInspections(req, res) {
    try {
      const inspection = await inspectionModel.getAllInspections();
      return res.status(200).json(inspection);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar inspeções!" });
    }
  },

  async getInspectionById(req, res) {
    try {
      const inspection = await inspectionModel.getInspectionById(req.params.id);
      if (!inspection) {
        return res.status(404).json({ error: "Inspeção não encontrada!" });
      }
      return res.status(200).json(inspection);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter o inspeção!" });
    }
  },

  async createInspection(req, res) {
    try {
      const addressData = {
        street_inspection_address: req.body.street,
        number_inspection_address: req.body.number,
        neighborhood_inspection_address: req.body.neighborhood,
        city_inspection_address: req.body.city,
        state_inspection_address: req.body.state,
        cep_inspection_address: req.body.cep,
        reference_inspection_address: req.body.refence,
      };
      const formatedForm = await inspectionAddressService.prepareInspectionData(
        addressData
      );
      const address = await inspectionAddressModel.createInspectionAddress(
        formatedForm
      );

      try {
        let floorPlanBuffer = null;
        if (req.file) {
          floorPlanBuffer = fs.readFileSync(req.file.path);
          fs.unlinkSync(req.file.path);
        }
        const inspectionData = {
          title_inspection: req.body.title_inspection,
          name_building_inspection: req.body.name_building_inspection,
          start_date_inspection: req.body.start_date_inspection,
          floor_plan_inspection: floorPlanBuffer,
          id_project: req.body.id_project,
          id_inspection_type: req.body.id_inspection_type,
          id_inspection_status: req.body.id_inspection_status,
          id_inspection_address: address.id_inspection_address,
        };
        const inspection = await inspectionModel.createInspection(
          inspectionData
        );
        try {
          const inspetorIds = req.body.id_user_inspection
            ? Array.isArray(req.body.id_user_inspection)
              ? req.body.id_user_inspection
              : req.body.id_user_inspection.split(",")
            : [];
          const coordinatorId = req.body.id_coordinator;

          for (const id of inspetorIds) {
            if (id == coordinatorId) continue;
            await appUserInspectionModel.createAppUserInspection({
              id_inspection: inspection.id_inspection,
              id_app_user: id,
              id_position: 2,
            });
          }
          if (coordinatorId) {
            await appUserInspectionModel.createAppUserInspection({
              id_inspection: inspection.id_inspection,
              id_app_user: coordinatorId,
              id_position: 1,
            });
          }
          return res.redirect("/inspections/");
        } catch (error) {
          await appUserInspectionModel.deleteAppUserInspectionById(
            inspection.id_inspection
          );
          console.error(error);
          return res
            .status(500)
            .json({ error: "Erro ao criar usuários da inspeção!" });
        }
      } catch (error) {
        await inspectionAddressModel.deleteInspectionAddressById(
          address.id_inspection_address
        );
        console.error(error);
        return res.status(500).json({ error: "Erro ao criar inspeção!" });
      }
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar endereço!" });
    }
  },

  async getInspectionImage(req, res) {
    try {
      const inspection = await inspectionModel.getInspectionById(req.params.id);
      if (!inspection || !inspection.floor_plan_inspection) {
        return res.status(404).send("Imagem não encontrada");
      }
      res.set("Content-Type", "image/png");
      res.send(inspection.floor_plan_inspection);
    } catch (error) {
      console.error(error);
      res.status(500).send("Erro ao buscar imagem");
    }
  },

  async updateInspection(req, res) {
    try {
      let floorPlanBuffer = undefined;
      if (req.file) {
        floorPlanBuffer = fs.readFileSync(req.file.path);
        fs.unlinkSync(req.file.path);
      }

      const currentInspection = await inspectionModel.getInspectionById(
        req.params.id
      );

      const inspectionData = {
        title_inspection: req.body.title_inspection,
        name_building_inspection: req.body.name_building_inspection,
        start_date_inspection: req.body.start_date_inspection,
        conclusion_date_inspection: req.body.conclusion_date_inspection || null,
        floor_plan_inspection:
          floorPlanBuffer !== undefined
            ? floorPlanBuffer
            : currentInspection.floor_plan_inspection,
        id_inspection_type: req.body.id_inspection_type,
        id_inspection_status: req.body.id_inspection_status,
        id_inspection_address: req.body.id_inspection_address,
      };

      const inspection = await inspectionModel.updateInspection(
        req.params.id,
        inspectionData
      );
      return res.status(201).json(inspection);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao editar inspeção!" });
    }
  },

  async deleteInspectionById(req, res) {
    try {
      const inspection = await inspectionModel.deleteInspectionById(
        req.params.id
      );
      if (!inspection) {
        return res.status(404).json({ error: "Inspeção não encontrada!" });
      }
      return res
        .status(200)
        .json({ message: "Inspeção deletada com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar inspeção!" });
    }
  },
};

module.exports = inspectionController;
