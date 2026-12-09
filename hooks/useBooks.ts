import {useContext} from 'react';
import {BooksContext} from '../src/contexts/BooksContext'

export function useBooks() {
    const context = useContext(BooksContext)

    if (!context) {
        throw new Error("useUser must be used within a Books Provider")
    }

    return context
   
}