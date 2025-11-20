const Model = require("../models/task.models");

const find = async (req, res) => {
  try {
    const newFind = await Model.find({});
    
    res.status(200).send(newFind);
  } catch (error) {
    res.ststus(404).send({ message: "something went wrong" });
  }
};

const findById = async (req, res) => {

   const { id } = req.params;
  try {
   
    const document = await Model.findById(id);
   
      res.status(200).send(document);
  } catch (error) {
    res.status(404).send({ message: "id is not correct"+error });
  }
};

const create = async (req, res) => {

  let newPost = new Model(req.body);
  try {
    
    await newPost.save();
    res.status(201).send(newPost);
  } catch (error) {
    res.status(500).send({ message: "something went wrong" + "" + error });
  }
};

const update = async (req, res) => {

  const { id } = req.params;
  try {
    
    let listUpdate = Model.findByIdAndUpdate(id, req.body, { new: true ,});
    res.status(200).send(listUpdate);
  } catch (error) {
    res.status(500).send({ message: "internal server error" + error });
  }
};

const remove = async (req, res) => {

  let { id } = req.params;
  try {
    
    await Model.findByIdAndDelete(id);
    res.sendStatus(200);
  } catch (error) {
    res.status(500).send({ message: "internal server error" + error });
  }
};

module.exports = { find, findById, create, update, remove };
