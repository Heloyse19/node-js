const Aluno = require('../models/Aluno');

exports.create = async (req, res) => {
    try{
        const aluno = await Aluno.create(req.body);
        res.status(201).json(aluno);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

exports.findAll = async(req, res) => {
    try{
        const alunos = await Aluno.find();
        res.json(alunos);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};