const express = require("express");
const AcademicRecord = require("../models/AcademicRecord"); 
const { checkPermission } = require("../security/acl");
const { encrypt, decrypt } = require("../security/encryption");
const crypto = require("crypto");

const router = express.Router();

/* Simulated authentication using headers */
router.use((req, res, next) => {
  const role = req.headers["x-user-role"];
  const userId = req.headers["x-user-id"];

  if (!role || !userId) {
    return res.status(401).json({ message: "User not authenticated" });
  }

  req.user = { role: role.trim().toLowerCase(), id: userId };
  next();
});

/* ================= CREATE Academic Record (Teacher/Admin) ================= */
router.post(
  "/create",
  checkPermission("academicRecords", "write"),
  async (req, res) => {
    try {
      const { studentId, academicData } = req.body;

      if (!studentId || !academicData) {
        return res.status(400).json({ message: "Missing fields" });
      }

      // Encrypt academic data (marks, grades, attendance, etc.)
      const encrypted = encrypt(JSON.stringify(academicData));

      // Hash-based digital signature (teacher signature)
      const signature = crypto
        .createHash("sha256")
        .update(JSON.stringify(academicData))
        .digest("hex");

      const newRecord = new AcademicRecord({
        studentId,
        encryptedData: encrypted,
        signature,
        createdBy: req.user.id, 
      });

      await newRecord.save();

      res.json({
        message: "Academic record created, encrypted and stored successfully",
        encryptedData: encrypted
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

/* ================= VIEW Academic Record (Decrypt) ================= */
router.get(
  "/:id",
  checkPermission("academicRecords", "read"),
  async (req, res) => {
    try {
      const record = await AcademicRecord.findById(req.params.id);

      if (!record) {
        return res.status(404).json({ message: "Academic record not found" });
      }

      const decryptedData = decrypt(record.encryptedData);

      res.json({
        message: "Academic record decrypted successfully",
        data: JSON.parse(decryptedData)
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

/* ================= DELETE Academic Record (Admin only) ================= */
router.delete(
  "/delete/:id",
  checkPermission("academicRecords", "delete"),
  async (req, res) => {
    try {
      await AcademicRecord.findByIdAndDelete(req.params.id);
      res.json({ message: "Academic record deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
