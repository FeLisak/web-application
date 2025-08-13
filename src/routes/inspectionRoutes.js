const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const inspectionController = require("../controllers/inspectionController");
const inspectionModel = require("../models/inspectionModel");
const { generateInspectionPDF } = require("../services/pdfReportService");
const { generateInspectionXLSX } = require("../services/xlsxReportService");

router.get("/", inspectionController.getAllInspections);
router.get("/:id", inspectionController.getInspectionById);
router.post(
  "/create",
  upload.single("floorplant"),
  inspectionController.createInspection
);
router.put(
  "/:id",
  upload.single("floorplant"),
  inspectionController.updateInspection
);
router.delete("/:id", inspectionController.deleteInspectionById);
router.get("/:id/image", inspectionController.getInspectionImage);

router.get("/:id/download/pdf", async (req, res) => {
  try {
    const pdfBuffer = await generateInspectionPDF(
      req.params.id,
      inspectionModel
    );
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=relatorio-inspecao-${req.params.id}.pdf`
    );
    res.send(pdfBuffer);
  } catch (err) {
    console.error("Erro ao gerar PDF:", err);
    res.status(500).send("Erro ao gerar PDF");
  }
});

router.get("/:id/download/xlsx", async (req, res) => {
  try {
    const xlsxBuffer = await generateInspectionXLSX(req.params.id);
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=relatorio-inspecao-${req.params.id}.xlsx`
    );
    res.send(xlsxBuffer);
  } catch (err) {
    console.error("Erro ao gerar XLSX:", err);
    res.status(500).send("Erro ao gerar XLSX");
  }
});

module.exports = router;
