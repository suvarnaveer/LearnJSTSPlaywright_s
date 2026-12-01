class BasePage{
    constructor(name) {
        this.name = name;
    }

    open(){
        console.log(`Opening ${this.name} page`);
    }
}

class AuthPage extends BasePage{
    login(user){
        console.log(`Logging in ${user} on ${this.name} page`);
    }
}

class AdminPage extends AuthPage{
    constructor(){
        super("Admin");
    }
manageUsers(){
        console.log(`Managing users on ${this.name} page`);
    }
}

let admin=new AdminPage();
admin.open();
admin.login("pramod");
admin.manageUsers();