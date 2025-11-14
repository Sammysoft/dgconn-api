
class Roles {
    static ADMIN = 'admin';
    static USER = 'user';

    static roles = [this.ADMIN, this.USER]

    async isPermitted(role: string) {
        return !!Roles.roles.includes(role);
    }
}

export default new Roles();