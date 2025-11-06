module.exports = (sequelize, DataType) => {
    const Device = sequelize.define("Activitytype", {
        id: {
            type: DataType.INT,
            allowNull:false
        },
        name: {
            type: DataType.STRING,
            allowNull:false
        },
        category: {
            type: DataType.STRING,
            allowNull:false
        },
        intensityLevel: {
            type: DataType.STRING,
            allowNull:false
        },
        isOutdoor: {
            type: DataType.BOOLEAN,
            allowNull:false
        },
        caloriesPerHours:{
            type: DataType.FLOAT,
            allowNull:false
        }

    });
    Activitytype.associate = (models) => {
        Activitytype.belongsto(models.Activitytype);
        
    };
    return User
    }
    
