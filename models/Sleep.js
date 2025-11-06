module.exports = (sequelize, DataType) => {
    const Sleep = sequelize.define("Sleep", {
        Sleep_date: {
            type: DataType.DATE,
            allowNull:false
        },
        Sleep_start: {
            type: DataType.TIME,
            allowNull:false
        },
        Sleep_end: {
            type: DataType.TIME,
            allowNull:false
        },
        Sleep_quality: {
            type: DataType.float,
            allowNull:false
        }
    });
    
    return User}
