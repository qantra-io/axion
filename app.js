const config = require('./config/index.config.js');
const Cortex = require('ion-cortex');
const ManagersLoader = require('./loaders/ManagersLoader.js');
const mongoose =require('mongoose');

const mongoDB = mongoose.connect("mongodb://localhost:27017/",{
    useNewUrlParser:true,
    useCreateIndex:true,
    useUnifiedTopology: true
}).then(()=>console.log('DB connected'))

const cache = require('./cache/cache.dbh')({
    prefix: config.dotEnv.CACHE_PREFIX,
    url: config.dotEnv.CACHE_REDIS
});


let cortex = null;
if (config.dotEnv.CORTEX_PREFIX && cache && mongoDB) {
    try {
        cortex = new Cortex({
            prefix: config.dotEnv.CORTEX_PREFIX,
            cache,
            database: mongoDB,
        });
    } catch (error) {
        console.error("Failed to initialize Cortex:", error.message);
    }
} else {
    console.warn("⚠️ Warning: Cortex is not initialized due to missing parameters.");
}

module.exports = {
    cortex,
    mongoDB,
    cache,
};
