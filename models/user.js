const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const App = require("./app");

const User = sequelize.define("User", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    username: {
        type: DataTypes.STRING, 
        allowNull: false
    },
    email: { 
        type: DataTypes.STRING,
        allowNull: false, 
        unique: true
    },
    password: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    role: { 
        type: DataTypes.ENUM("USER", "ADMIN"), 
        defaultValue: "USER" 
    }
}, { 
    timestamps: true 
});

// Relations
App.hasMany(User, { foreignKey: "app_id" });
// Here app_id is the foreign key that points to the primary key i.e id of app
User.belongsTo(App, { foreignKey: "app_id" });

module.exports = User;
