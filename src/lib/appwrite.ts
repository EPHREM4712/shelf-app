
import 'react-native-url-polyfill/auto';
import { Client, Account, Avatars, Databases } from 'react-native-appwrite';

export const client = new Client()
  .setEndpoint('https://nyc.cloud.appwrite.io/v1')
  .setProject('6af5bc3d001bbc3373ab');

export const account = new Account(client);
export const avatars = new Avatars(client)
export const databsses = new Databases(client)
