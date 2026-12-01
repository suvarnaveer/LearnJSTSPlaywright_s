class BasePage{
    setup(){
        console.log("BasePage setup");
    }
}

class AppPage extends BasePage{
    setup(){
        super.setup();
        console.log("AppPage setup");
    }
}

let appPage=new AppPage();
appPage.setup();
let basePage=new BasePage();
basePage.setup();