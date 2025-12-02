
//  NOTE TAKING APP (TypeScript Version)


//  Tuple Type
// This tuple holds a summary of a note: (id, title)
type NoteSummary = [number, string];



//  Note Class
// Represents a single note with id, title, content, and date created.
class Note {
    id: number;
    title: string;
    content: string;
    createdAt: Date;

    constructor(id: number, title: string, content: string) {
        // Assign values to properties
        this.id = id;
        this.title = title;
        this.content = content;
        this.createdAt = new Date();  // Automatically set time created
    }

    // Returns a tuple summary of this note
    getSummary(): NoteSummary {
        return [this.id, this.title];
    }
}


//  NoteManager Class
// This class stores and manages multiple notes.
class NoteManager {
    // Array that holds all notes
    private notes: Note[] = [];

    // Create a new note and store it in the array
    addNote(title: string, content: string): Note {
        const newNote = new Note(this.notes.length + 1, title, content);
        this.notes.push(newNote);
        return newNote;
    }

    // Edit the content of a note
    editNote(id: number, newContent: string): boolean {
        const note = this.notes.find(n => n.id === id);
        if (!note) return false; // Note not found
        note.content = newContent;
        return true;
    }

    // Return array of note summaries
    listNotes(): NoteSummary[] {
        return this.notes.map(n => n.getSummary());
    }

    // Return a single note by ID
    getNote(id: number): Note | undefined {
        return this.notes.find(n => n.id === id);
    }
}



//  INTERACTIVE MENU (Terminal)

import * as readline from "readline";

// Create interface so user can type into terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Create a NoteManager to store all notes
const manager = new NoteManager();


// Small helper to ask questions and wait for user input
function ask(question: string): Promise<string> {
    return new Promise(resolve => rl.question(question, resolve));
}


//  MENU FUNCTION (Main Program)
// This displays the menu and lets the user choose actions
async function menu() {
    console.log("\nNOTE TAKING APP \n");
    console.log("1. Add Note");
    console.log("2. Edit Note");
    console.log("3. List Notes");
    console.log("4. View Note");
    console.log("5. Exit");

    // Wait for user's choice
    const choice = await ask("Choose an option: ");

    switch (choice) {
        case "1":
            // Create a new note
            const title = await ask("Enter title: ");
            const content = await ask("Enter content: ");
            manager.addNote(title, content);
            console.log("Note added!");
            break;

        case "2":
            // Edit a note
            const idToEdit = Number(await ask("Enter note ID to edit: "));
            const newContent = await ask("Enter new content: ");
            if (manager.editNote(idToEdit, newContent)) {
                console.log("Note updated!");
            } else {
                console.log("Note not found.");
            }
            break;

        case "3":
            // List summaries of all notes
            console.log("All Notes:");
            console.log(manager.listNotes());
            break;

        case "4":
            // View a specific note
            const id = Number(await ask("Enter note ID to view: "));
            const note = manager.getNote(id);
            if (note) {
                console.log(`\n#${note.id}: ${note.title}`);
                console.log(note.content);
            } else {
                console.log("Note not found.");
            }
            break;

        case "5":
            // End the program
            console.log("Goodbye!");
            rl.close();
            return;

        default:
            console.log("Invalid option.");
    }

    // Show menu again after completing each action
    menu();
}

// Start the program
menu();