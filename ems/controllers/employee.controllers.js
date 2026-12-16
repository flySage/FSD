import Employee from "./models/employee.js";

// Add new Employee
export const createEmployee = async (req, res) => {
    try{
        const employees = await Employee.create(req.body);
        res.status(201).json(employee);
    }
    catch(error){
        res.status(400).json({
            message: error.message,
        });
    }
};

// Read employee data
// GET /api/v1/employee

export const getEmployees = async(req, res) => {
    try{
        const employees = await Employee.find()
        res.status(200).json({
            data: {
                employees: employees,
                message: "All employees data fetched",
            },
        })
    }
    catch(error){
        res.status(404).json({
            message: error.message,
        })
    }
};

// Read employee by id
export const getEmployeeById = async(req, res) => {
    try{
        const employees = await Employee.findById(req.params.id)
        if(!employee){
            return res.status(404).json({
                message: "Employee Not Found",
            })
        }
        res.status(200).json(employee)
    }
    catch(error){
        res.status(404).json({
            message: error.message,
        })
    }
};

// Update Employee
export const updateEmployee = async(req, res) => {
    try{
        const employees = await Employee.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
    });
        if(!employee){
            return res.status(404).json({
                message: "Employee Not Found",
            })
        }
        res.status(200).json(employee);
    }
    catch(error){
        res.status(404).json({
            message: error.message,
        })
    }
};

// Delete Employee
export const DeleteEmployee = async(req, res) => {
    try{
        const employees = await Employee.findByIdAndDelete(req.params.id);
        if(!employee){
            return res.status(404).json({
                message: "Employee Not Found",
            })
        }
        res.status(200).json(employee);
    }
    catch(error){
        res.status(404).json({
            message: error.message,
        })
    }
};
