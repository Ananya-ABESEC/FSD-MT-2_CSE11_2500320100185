
const Customer = require("../models/Customer");

// 1. Register a new customer
exports.createCustomer = async (req, res) => {
  try {
    const customer = await Customer.create(req.body);

    res.status(201).json({
      message: "Customer registered successfully",
      data: customer
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// 2. Get all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();

    res.status(200).json({
      count: customers.length,
      data: customers
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// 3. Get customer by ID
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    res.status(200).json({
      data: customer
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid customer ID"
    });
  }
};

// 4. Update customer
exports.updateCustomer = async (req, res) => {
  try {
    const allowedFields = [
      "customerName",
      "email",
      "phone",
      "address",
      "idProofType"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    res.status(200).json({
      message: "Customer updated successfully",
      data: customer
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// 5. Delete customer
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    res.status(200).json({
      message: "Customer deleted successfully",
      data: customer
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid customer ID"
    });
  }
};
