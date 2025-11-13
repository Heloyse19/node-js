const mongoose = require('mongoose');

const alunoSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },

    idade: {
        type: Number,
        required: true
    },

    nota: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model('Aluno', alunoSchema);