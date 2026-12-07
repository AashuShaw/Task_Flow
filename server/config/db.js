module.exports = () => require('mongoose').connect(process.env.MONGO_URI);
