const PlaceModel = require("../models/placeModel");

const placeFormService = {
  async getPlaceFormData(user, placeId, inspectionId) {
    let place = null;
    if (placeId) {
      place = await PlaceModel.getPlaceById(placeId);
    }
    return {
      pageTitle: place ? "Editar edifício" : "Criar edifício",
      place,
      inspectionId,
      isAdmin: user?.isAdmin || false,
      user,
      id: user?.id || null,
      email: user?.email || null,
    };
  },
};

module.exports = placeFormService;
