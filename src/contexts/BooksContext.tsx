
import { createContext, useEffect, useState, type ReactNode } from 'react';
import { databsses as database } from '../lib/appwrite';
import { ID, Permission, Query, Role } from 'react-native-appwrite';
import { useUser } from './userContexts';


const DATABASE_ID = '6b17ff700017f205329a';
const COLLECTION_ID = '6b17ffd80034d8c1274b';

export const BooksContext = createContext<any>(undefined);

export function BooksProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<any[]>([]);
  const { user } = useUser();

  async function fetchBook() {
    if (!user?.$id) {
      setBooks([]);
      return;
    }

    try {
      const response = await database.listDocuments(
        DATABASE_ID,
        COLLECTION_ID,
        [Query.equal('useid', user.$id)]
      )
      setBooks(response.documents)
      console.log(response.documents)

    } catch (error) {
      console.error(error);
    }
  }

  async function fetchBookId(id: string) {
    try {

    } catch (error) {
      console.error(error);
    }
  }

  async function createBook(data: any) {
    try {
      if (!user || !user.$id) {
        throw new Error('User is not authenticated');
      }

      const newBook = await database.createDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTION_ID,
        documentId: ID.unique(),
       data: {
  ...data,
  useid: user.$id,
},
        permissions: [
          Permission.read(Role.user(user.$id)),
          Permission.update(Role.user(user.$id)),
          Permission.delete(Role.user(user.$id)),
        ],
      });

      return newBook;

    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async function deleteBook(id: string) {
    try {

    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {

    if(user){
      fetchBook()
    }else {
      setBooks([])
    }

  }, [user])

  return (
    <BooksContext.Provider
      value={{ books, fetchBook, fetchBookId, createBook, deleteBook }}
    >
      {children}
    </BooksContext.Provider>
  );
}
