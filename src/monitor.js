import os from 'os';

export function mostrarMonitor(){
  console.clear();
  console.log("Monitor del sistema");
  console.log("CPU:",os.cpus()[0].model);
  console.log("Memoria libre:",(os.freemem()/1e6).toFixed(2),"MB");
}
