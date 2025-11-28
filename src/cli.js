export function iniciarCLI(){
  console.log("CLI iniciada. Comandos: hola, tiempo, salir");
  process.stdin.setEncoding('utf8');
  process.stdin.on('data',data=>{
    const cmd=data.trim();
    if(cmd==='hola') console.log("Hola desde la CLI integrada");
    else if(cmd==='tiempo') console.log("Uptime:",process.uptime());
    else if(cmd==='salir'){ console.log("Saliendo CLI"); process.exit(0); }
    else console.log("Comando no reconocido");
  });
}
