MediaSourceHandle.exports = (sequelize, DataTypes) => {
    const Heart_Rate = sequelize.define("Heart_Rate", {
        Timestamp:{
            type: DataType.DATETIME,
            allowNull:false
        },
        Bpm:{
            type: DataType.INTEGER,
            allowNull:false

        }
    });
    
return User
    }
