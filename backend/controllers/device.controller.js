import Device from "../models/device.model.js";
import mongoose from "mongoose";


export const registerNewDevice = async(req, res) =>{
    const deviceID = req.body.deviceID;

    try{
        var newDevice = new Device();
        newDevice.deviceID = deviceID;

        await newDevice.save();
        res.status(200).json({success: true, data: [newDevice]});
    }catch(error){
        res.status(500).json({success: false, message: "Server Error"});
    }
}
export const getDevices = async(req, res) =>{}
export const updateDevices = async(req, res) =>{}