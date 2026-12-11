// -- HANDLE WHEN YOU SEND A MESSAGE----------------

function sender(topic, command, value) {
  const besked = {
    from: senderId,
    value,
    command,
  };

  client.publish(topic, JSON.stringify(besked));
}
