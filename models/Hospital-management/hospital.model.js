import mongoose from "mongoose"

const hospitalSchema = new mongoose.Schema({
    neame: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    pincode: {
        type: String,
        required: true
    },
    speciality: [
        {
            type: String,
            required: true
        },
    ],
},
    { timestamps: true })

export const Hospital = mongoose.model("Hospital", hospitalSchema)