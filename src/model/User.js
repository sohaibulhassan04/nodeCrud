import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export default sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        unique: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    dob: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    countryId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    stateId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    income: {
        type: DataTypes.DECIMAL(6,3),
        allowNull: false
    }

    }, {    
    timestamps: true
});
    