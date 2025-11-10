const lodash = require('lodash');
const axios = require('axios');


// Vulnerable test application for BlackDuck SCA
console.log('Test project with vulnerable npm dependencies');
console.log('lodash version:', lodash.VERSION);
console.log('axios version:', axios.VERSION);
