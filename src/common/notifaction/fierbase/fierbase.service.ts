import fs from "node:fs";
import { INotifactionProvder } from "../notifaction.interface";
import admin from "firebase-admin";
import path from "node:path";
const config = JSON.parse(
  fs.readFileSync(
    path.resolve(
      "./src/common/config/social-app-c45-g3-8662f-firebase-adminsdk-fbsvc-a736d0e074.json",
    ),
  ) as unknown as string,
);
export class FirebasePushNotificationProvider implements INotifactionProvder {
  private client: admin.app.App;
  constructor() {
    this.client = admin.initializeApp({
      credential: admin.credential.cert(config),
    });
  }
  async send(
    token: string,
    data: { title: string; body: string },
  ): Promise<void> {
    await this.client.messaging().send({ token, data });
  }
  async sendAll(
    token: string[],
    data: { title: string; body: string },
  ): Promise<void> {
    await Promise.all(token.map((token: string) => this.send(token, data)));
  }
}

//all this in front end
//BM_9HayuC3v7QGXfmQYGZy9TT92gxepUsVh3tulpw3SGvTDyjsqiXvKsk0HVkGcxW6os3wc06rLWzbl0PpftKk4
// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCBoYYAO71EPDbC83jVMrlLOb5TU_4YEi4",
//   authDomain: "social-app-c45-g3-8662f.firebaseapp.com",
//   projectId: "social-app-c45-g3-8662f",
//   storageBucket: "social-app-c45-g3-8662f.firebasestorage.app",
//   messagingSenderId: "339678835165",
//   appId: "1:339678835165:web:dceefdfaedb92614de4634",
//   measurementId: "G-B0XXC18DQ6"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// npm install firebase

//backend
// var admin = require("firebase-admin");

// var serviceAccount = require("path/to/serviceAccountKey.json");

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount)
// });
