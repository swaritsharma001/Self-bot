module.exports = {
    name: 'g!spam',
    execute(message) {
        let m = ["Grind for top 1"];

        let i = 0;
        let interval = setInterval(() => {
            if (i >= 100) {
                clearInterval(interval); // Stop when done
                return;
            }

            message.channel.send(m[Math.floor(Math.random() * m.length)]);
            i++;
        }, 100); // 900ms delay (safe for Discord)
    }
};
