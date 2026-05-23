// STEP 14: Controller is like a manager that handles the logic for specific part of your application. it decides what should happen when a request comes in and cordinate between the request and response

const Task = require("../model/task");
const validateID = require("../utilities/validateID");

// ========== CONTROLLER TO CREATE/POST A NEW TASK =============
const createTask = async (req, res) => {
  const { title, description, tag } = req.body; // destructure the request fields from the request body

  if (!title) {
    return res.status(400).json({ message: "Please provide  a title" });
  }

  if (!description) {
    return res.status(400).json({ message: "Please provide descripton" });
  }

  if (!tag) {
    return res.status(400).json({ message: "Please provide a tag" });
  }

  const task = await Task.create(req.body);
  res.status(201).json({ message: "Task created successfully" });
};

//======== CONTROLLER TO GET ALL TASK ================
const getAllTask = async (req, res) => {
  const tasks = await Task.find({});
  res.status(200).json({ tasks });
};

// ========== EDIT TASK CONTROLLER ===============
const editTask = async (req, res) => {
  const { id } = req.params; // GET THE TASK ID FROM THE REQUEST PARAMETERS

  if (!validateID(id)) {
    return res.status(400).json({ message: `ID: ${id} is not valid` });
  }

  const task = await Task.findOneAndUpdate({ _id: id }, { ...req.body }); // UPDATE THE TASK WITH THE NEWLY PROVIDED DATA
  res.status(200).json({ message: "Task Updated Successfully" });
};

// STEP 19: BECAUSE EDIT & DELETE WORKS WITH ID WE HAVE TO MAKE SURE THE ID TASKS WE WANT TO DELETE OR EDIT IS A VALID ID.
// WE HAVE TO DO A FUNCTION TO MAKE SURE THE IDS ARE VALID IN A FOLDER CALLED UTILITIES

// STEP 15: CREATE A ROUTES FOLDER IN SERVER FOLDER

//========== DELETE A TASK BY ID CONTROLLER ================
const deleteTask = async (req, res) => {
  const { id } = req.params;

  if (!validateID(id)) {
    return res.status(400).json({ message: `ID: ${id} is not valid` });
  }

  const task = await Task.findOneAndDelete({ _id: id });
  res.status(200).json({ message: "Task Deleted" });
};

//=========== CONTROLLER TO GET EACH TASK ===================
const eachTask = async (req, res) => {
  const { id } = req.params;

  if (!validateID(id)) {
    return res.status(400).json({ message: `ID: ${id} is not valid` });
  }

  const task = await Task.findOne({ _id: id });
  res.status(200).json({ task });
};

module.exports = { createTask, getAllTask, editTask, deleteTask, eachTask };
