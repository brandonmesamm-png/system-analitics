import {registroAccesos} from './registro.js';
import {iniciarCLI} from './cli.js';
import {mostrarMonitor} from './monitor.js';

console.log("=== System Analitics ===");

registroAccesos();

setInterval(mostrarMonitor,5000);

iniciarCLI();
