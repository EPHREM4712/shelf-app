
import 'react-native-url-polyfill/auto';
import { Client, Account } from 'react-native-appwrite';

export const client = new Client()
  .setEndpoint('https://nyc.cloud.appwrite.io/v1')
  .setProject('6af5bc3d001bbc3373ab');

export const account = new Account(client);
