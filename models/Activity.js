module.exports = (sequelize, DataType) => {
    const Activity = sequelize.define("Activity", {
        Activity_Type: {
            type: DataType.STRING,
            allowNull:false
        },
        start_Time: {
            type: DataType.DATETIME,
            allowNull:false
        },
        End_Time: {
            type: DataType.DATETIME,
            allowNull:false
        },
        Calories_burned: {
            type: DataType.float,
            allowNull:false

        }
    });
    
}



