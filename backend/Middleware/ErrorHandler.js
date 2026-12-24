import express from 'express'

const errorHandler = (err,req,res,next) =>{
    res.status(err.statusCode | 400).json({
        success:false,
        message:err.message || "Something went wrong"
    })
}

export default errorHandler;