import path from "path";
import {configDotenv} from "dotenv";

const rootPath = __dirname;
configDotenv()

const config = {
  rootPath,
  publicPath: path.join(rootPath, 'public'),
  db:'mongodb://localhost/control',
  google:{
    client_id:process.env.GOOGLE_CLIENT_ID,
    client_secret:process.env.GOOGLE_CLIENT_SECRET,
  },


};

export default config;