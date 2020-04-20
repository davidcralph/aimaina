module.exports = (client, member) => {
    member.addRole(member.guild.find(role => role.name == 'Bot'));
};