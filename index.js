//Name of the file : dropbox-file-upload.js
//Including the required modules
var request = require('request');
var fs = require('fs');

// Set DROPBOX_ACCESS_TOKEN in your environment before running this script.
var access_token = process.env.DROPBOX_ACCESS_TOKEN;
if (!access_token) {
  throw new Error('Missing DROPBOX_ACCESS_TOKEN environment variable');
}

//Name of the file to be uploaded
var filename = '44.png';
//reading the contents
var content = fs.readFileSync(filename);
//write your folder name in place of YOUR_PATH_TO_FOLDER
// For example if the folder name is njera then we can write it in the following way :
// "Dropbox-API-Arg": "{\"path\": \"/njera/"+filename+"\",\"mode\": \"overwrite\",\"autorename\": true,\"mute\": false}"
options = {
            method: "POST",
            url: 'https://content.dropboxapi.com/2/files/upload',
            headers: {
              "Content-Type": "application/octet-stream",
              "Authorization": "Bearer " + access_token,
              "Dropbox-API-Arg": "{\"path\": \"/YOUR_PATH_TO_FOLDER/"+filename+"\",\"mode\": \"overwrite\",\"autorename\": true,\"mute\": false}",
            },
            body:content
};

request(options,function(err, res,body){
     console.log("Err : " + err);
     console.log("res : " + res);
     console.log("body : " + body);
 })
