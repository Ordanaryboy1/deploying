const express = require("express");
const multer = require('multer')
const  employeeRoutes= express.Router();
const controller = require("../../Controller/Employee/employee");
const validateSchema = require("../../Controller/Employee/employeeValid");


const config = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, './image')
    },
    filename: function (req, file, cb){
        cb(null, `image-${Date.now()}.${file.originalname}`)
    }
})

const upload = multer({
    storage: config
})


/**
 * @swagger
 * /get:
 *   get:
 *     summary: Get all data
 *     responses:
 *       200:
 *         description: Success
 */

/**
 * @swagger
 * /add:
 *   post:
 *     summary: Add a new entry
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: Entry added
 */

/**
 * @swagger
 * /put/{id}:
 *   put:
 *     summary: Replace a record
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Detail'
 *     responses:
 *       200:
 *         description: Updated
 */

/**
 * @swagger
 * /patch/{id}:
 *   patch:
 *     summary: Update fields
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateDetail'
 *     responses:
 *       200:
 *         description: Patched
 */

/**
 * @swagger
 * /delete/{id}:
 *   delete:
 *     summary: Delete a record
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted
 */

 employeeRoutes.post('/upload', upload.single('image'), validateSchema, controller.post);
 employeeRoutes.get("/get",  controller.getAll);
 employeeRoutes.put("/put/:id",  controller.put);
 employeeRoutes.patch("/patch/:id",  controller.patch);
 employeeRoutes.delete("/delete/:id",  controller.del);
module.exports =  employeeRoutes;
