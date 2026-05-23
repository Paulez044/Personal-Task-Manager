// utils is the short for utilities which refers to a collection of helper functions or modules designed to perform common tasks on multiple functions
// These tasks often includes things like data validation, formatting or other repetitive operations that are used across different parts of the application

const mongoose = require("mongoose");

// Utility function to validate MongoDB ObjectIDs
const validateID = (id) => {
  const isValid = mongoose.Types.ObjectId.isValid(id); // CHECK IF THE ID IS A VALID MONGODB OBJECTID
  return isValid;
};

module.exports = validateID;
