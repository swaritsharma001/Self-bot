const {Client, Collection} = require("discord.js-selfbot-v13")
const client = new Client()
const fs = require("fs")
const path = require("path")

client.commands = new Collection();
client.specialCmd = new Collection();
client.on("ready", ()=>{
  console.log("Client is ready", client.user.tag)
})

const commandFiles = fs.readdirSync(path.join(__dirname, 'commands')).filter(file => file.endsWith('.js'));
const privateCommandFiles = fs.readdirSync(path.join(__dirname, 'Pvtcommands')).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    
    const command = require(`./commands/${file}`);
    client.commands.set(command.name, command);
}

for (const file of privateCommandFiles) {
    
    const command = require(`./commands/${file}`);
    client.specialCmd.set(command.name, command);
}


client.on("messageCreate", async (message)=>{
  const args = message.content.trim().split(/ +/);
    const commandName = args.shift().toLowerCase();
  
  if (client.commands.has(commandName)) {
      try {
          client.commands.get(commandName).execute(message, args, client);
      } catch (err) {
          console.error(err);
      }
  }
 //Special Command code

    if(client.specialCmd.has(commandName)){
        if(message.author.id === client.user.id){
            try{
                client.specialCmd.get(commandName).execute(message, args, client);
            }catch(err){
                message.channel.send("Error: " + err)
            }
            
        }
    }
  
})

client.login("M")


