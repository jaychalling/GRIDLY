import { Database } from '@nozbe/watermelondb'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'
import { mySchema } from './schema'
import Goal from './models/Goal'
import Action from './models/Action'

// First, create the adapter to the underlying database:
const adapter = new SQLiteAdapter({
    schema: mySchema,
    // (You might want to comment out migrationEvents for now)
    // migrations, 
    // dbName: 'myapp', // optional database name or file system path
    // jsi: true, /* Platform.OS === 'ios' */
    // onSetUpError: error => {
    //   // Database failed to load -- offer the user to reload the app or log out
    // }
})

// Then, make a Watermelon database from it!
export const database = new Database({
    adapter,
    modelClasses: [
        Goal,
        Action,
    ],
})
