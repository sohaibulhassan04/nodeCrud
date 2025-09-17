import {sequelize} from "../config/db.js";
import User from "../model/User.js";

export const addUser = async (req, res) => {
    const transaction = await sequelize.transaction();
  try {
    const params = req.body;
    const user = await User.create(params, { transaction });
    await transaction.commit();
    res.status(201).json({
      message: "User created successfully",
      data: user
    });
    
  } catch (error) {
      res.status(500).json(error);
      console.log("error", error);
      // global.cli.log('error while in getAllCargoSales: ', error);
      await transaction.rollback();
  }
}