const { DataTypes } = require("sequelize")
const sequelize = require("../config/db")

const App = sequelize.define("App", {
    id:{
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    name:{
        type: DataTypes.STRING,
        allowNull: false
    },
    client_id:{
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        unique: true,
    },
    client_secret:{
        type: DataTypes.STRING,
        allowNull: false
    }
},{
    timestamps: true
});

module.exports = App;