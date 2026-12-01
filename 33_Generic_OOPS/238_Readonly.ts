class playwrightConfig{
    private readonly _baseUrl:string;
    private readonly _browserName:string;
    private readonly _headless:boolean;

    constructor(baseUrl:string,browserName:string,headless:boolean){
        this._baseUrl = baseUrl;
        this._browserName = browserName;
        this._headless = headless;
    }

    get baseUrl():string{
        return this._baseUrl;
    }

    get browserName():string{
        return this._browserName;
    }

    get headless():boolean{
        return this._headless;
    }           


}

let config = new playwrightConfig("https://www.google.com","chromium",true);
console.log(config.baseUrl);
console.log(config.browserName);
console.log(config.headless);       

let config1 = new playwrightConfig("https://www.google.com","chromium",true);
console.log(config1.baseUrl);
console.log(config1.browserName);
console.log(config1.headless);      