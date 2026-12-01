enum Browser {
    Chrome = "CHROME",
    Firefox = "FIREFOX",
    Edge = "EDGE",
    Safari = "SAFARI"
}

function launchBrowser(browser: Browser):void {
    switch (browser) {
        case Browser.Chrome:
            console.log("Launching Chrome browser...");
            break;
        case Browser.Firefox:
            console.log("Launching Firefox browser...");
            break;
        case Browser.Edge:
            console.log("Launching Edge browser...");
            break;
        case Browser.Safari:
            console.log("Launching Safari browser...");
            break;
        default:
            console.log("Unknown browser.");
    }
}

launchBrowser(Browser.Chrome); // Launching Chrome browser...
launchBrowser(Browser.Firefox); // Launching Firefox browser...