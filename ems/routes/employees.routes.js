import express from 'express'
const router = express.Router()

import { createEmployee, getEmployees, getEmployeeById, updateEmployee, deleteEmployees, } from "./controllers/employee.controllers.js"

router.post("/", createEmployee);
router.get("/", getEmployees);
router.get("/:id", getEmployeeById);
router.put(":/id", updateEmployee);
router.delete("/:id", deleteEmployees);