const sequelize = require("../config/db");
const User = require("../model/User");

const addUser = async (req, res) => {
    const transaction = await sequelize.transaction();
  try {
    const params = req.body;
    console.log("params", params);
    const user = await User.create(params, { transaction });
    await transaction.commit();
    res.status(201).json({
      message: "User created successfully",
      data: user
    });
    
  } catch (error) {
      res.status(500).json(error);
      await transaction.rollback();
  }
}