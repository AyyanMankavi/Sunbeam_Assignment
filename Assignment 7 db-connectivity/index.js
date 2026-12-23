module.exports = {
    ...require('./users'),
    ...require('./courses'),
    ...require('./modules'),
    close: require('./db').close
};
