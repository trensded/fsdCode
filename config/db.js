const mongoose = require('mongoose')


const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/trendsedDB')
        console.log('DB Connected')
    }
    catch (err) {
        console.log('Some error occured')
    }

}


module.exports = connectDB