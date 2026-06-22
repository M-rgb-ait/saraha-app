"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebasePushNotificationProvider = void 0;
const firebase_admin_1 = __importDefault(require("firebase-admin"));
class FirebasePushNotificationProvider {
    client;
    constructor(config) {
        this.client = firebase_admin_1.default.initializeApp({
            credential: firebase_admin_1.default.credential.cert(config),
        });
    }
    async send(token, data) {
        await this.client.messaging().send({ token, data });
    }
    async sendAll(token, data) {
        await Promise.all(token.map((token) => this.send(token, data)));
    }
}
exports.FirebasePushNotificationProvider = FirebasePushNotificationProvider;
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
