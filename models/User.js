module.exports = (sequelize, DataType) => {
    const User = sequelize.define("User", {
        Name: {
            type: DataType.STRING,
            allowNull:false
        },
        Email: {
            type: DataType.STRING,
            allowNull:false
        },
        Date_of_Birth: {
            type: DataType.DATE,
            allowNull:false
        },
        Gender: {
            type: DataType.STRING,
            allowNull:false

        }
    });
    User.associate = (models) => {
        User.belongsto(models.Device);
        User.belongsto(models.Activity);
        User.belongsto(models.Heart_Rate);
        User.belongsto(models.Sleep);
    };
    return User
}