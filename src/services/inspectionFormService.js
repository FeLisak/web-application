const inspectionModel = require("../models/inspectionModel");
const inspectionTypeModel = require("../models/inspectionTypeModel");
const inspectionStatusModel = require("../models/inspectionStatusModel");
const userModel = require("../models/userModel");
const inspectionAddressModel = require("../models/inspectionAddressModel");

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:3000";

async function getInspectionFormData(user, inspectionId) {
  const [statusList, typeList, userList, projectList] = await Promise.all([
    inspectionStatusModel.getAllInspectionStatus(),
    inspectionTypeModel.getAllInspectionType(),
    userModel.getAllUser(),
    inspectionModel.getAllProjects(),
  ]);
  let inspection = null;
  let address = null;
  if (inspectionId) {
    inspection = await inspectionModel.getInspectionById(inspectionId);
    if (inspection && inspection.id_inspection_address) {
      address = await inspectionAddressModel.getInspectionAddressById(
        inspection.id_inspection_address
      );
    }
  }

  const response = await fetch(
    `${API_BASE_URL}/api/v1/userinspections/${user?.id}`
  );
  let isCoordinator = false;
  const data = await response.json();
  data.forEach((inspection) => {
    if (
      inspection.id_inspection == inspectionId &&
      inspection.id_position == 1
    ) {
      return (isCoordinator = true);
    }
  });

  return {
    user,
    inspection,
    address,
    statusList,
    typeList,
    userList,
    projectList,
    isAdmin: user?.isAdmin === true,
    isCoordinator,
  };
}

module.exports = { getInspectionFormData };
