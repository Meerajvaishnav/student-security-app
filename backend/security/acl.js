const ACL = {
  admin: {
    academicRecords: ["read", "write", "delete"],
    results: ["read", "write", "delete"],
    fees: ["read", "write", "delete"]
  },

  teacher: {
    academicRecords: ["read", "write"],
    results: ["read", "write"],
    fees: []
  },

  student: {
    academicRecords: ["read"],
    results: ["read"],
    fees: ["read"]
  }
};

// Middleware function
const checkPermission = (resource, action) => {
  return (req, res, next) => {
    const { role } = req.user;

    if (!ACL[role] || !ACL[role][resource]) {
      return res.status(403).json({ message: "Access denied" });
    }

    if (!ACL[role][resource].includes(action)) {
      return res.status(403).json({ message: "Permission not allowed" });
    }

    next();
  };
};

module.exports = { ACL, checkPermission };
