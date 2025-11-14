"use strict";
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
class Roles {
    async isPermitted(role) {
        return !!_a.roles.includes(role);
    }
}
_a = Roles;
Roles.ADMIN = 'admin';
Roles.USER = 'user';
Roles.roles = [_a.ADMIN, _a.USER];
exports.default = new Roles();
