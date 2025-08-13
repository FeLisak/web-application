const inspectionModel = require("../models/inspectionModel");

const inspectionService = {
  async prepareInspectionData(data) {
    if (
      !data.street_inspection_address ||
      !data.number_inspection_address ||
      !data.neighborhood_inspection_address ||
      !data.city_inspection_address ||
      !data.state_inspection_address
    ) {
      throw new Error("Endereço incompleto.");
    }
    data.cep_inspection_address = data.cep_inspection_address.replace(
      /\D/g,
      ""
    );
    data.number_inspection_address = String(data.number_inspection_address);

    return data;
  },

  async isInspectionTitleUnique(title) {
    const exists = await inspectionModel.findByTitle(title);
    return !exists;
  },
};

module.exports = inspectionService;
