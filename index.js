
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');


function createMain() {
  const mainWin = new BrowserWindow({
    width: 810,
    height: 600,
	autoHideMenuBar: true,
	icon: __dirname + './img/a5.ico',
    webPreferences: {
      nativeWindowOpen: false
    },
    title: "My 	CV App",
    icon: path.join(__dirname, "./img/a2.ico") 
  });



  // new window create
  mainWin.webContents.setWindowOpenHandler(({ url }) => {
    return {
      action: 'allow',
      overrideBrowserWindowOptions: {
        width: 860,
        height: 700,
        frame: true,         
        autoHideMenuBar: true,  
        title: "My CV App",         
        icon: path.join(__dirname, "./img/a5.ico")      
      }
    };
  });

  mainWin.loadFile('index.html');
  
}

app.whenReady().then(createMain);





