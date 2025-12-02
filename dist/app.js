"use strict";
//  NOTE TAKING APP (TypeScript Version)
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
//  Note Class
// Represents a single note with id, title, content, and date created.
class Note {
    constructor(id, title, content) {
        // Assign values to properties
        this.id = id;
        this.title = title;
        this.content = content;
        this.createdAt = new Date(); // Automatically set time created
    }
    // Returns a tuple summary of this note
    getSummary() {
        return [this.id, this.title];
    }
}
//  NoteManager Class
// This class stores and manages multiple notes.
class NoteManager {
    constructor() {
        // Array that holds all notes
        this.notes = [];
    }
    // Create a new note and store it in the array
    addNote(title, content) {
        const newNote = new Note(this.notes.length + 1, title, content);
        this.notes.push(newNote);
        return newNote;
    }
    // Edit the content of a note
    editNote(id, newContent) {
        const note = this.notes.find(n => n.id === id);
        if (!note)
            return false; // Note not found
        note.content = newContent;
        return true;
    }
    // Return array of note summaries
    listNotes() {
        return this.notes.map(n => n.getSummary());
    }
    // Return a single note by ID
    getNote(id) {
        return this.notes.find(n => n.id === id);
    }
}
//  INTERACTIVE MENU (Terminal)
const readline = require("readline");
// Create interface so user can type into terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// Create a NoteManager to store all notes
const manager = new NoteManager();
// Small helper to ask questions and wait for user input
function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}
//  MENU FUNCTION (Main Program)
// This displays the menu and lets the user choose actions
function menu() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log("\nNOTE TAKING APP \n");
        console.log("1. Add Note");
        console.log("2. Edit Note");
        console.log("3. List Notes");
        console.log("4. View Note");
        console.log("5. Exit");
        // Wait for user's choice
        const choice = yield ask("Choose an option: ");
        switch (choice) {
            case "1":
                // Create a new note
                const title = yield ask("Enter title: ");
                const content = yield ask("Enter content: ");
                manager.addNote(title, content);
                console.log("Note added!");
                break;
            case "2":
                // Edit a note
                const idToEdit = Number(yield ask("Enter note ID to edit: "));
                const newContent = yield ask("Enter new content: ");
                if (manager.editNote(idToEdit, newContent)) {
                    console.log("Note updated!");
                }
                else {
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
                const id = Number(yield ask("Enter note ID to view: "));
                const note = manager.getNote(id);
                if (note) {
                    console.log(`\n#${note.id}: ${note.title}`);
                    console.log(note.content);
                }
                else {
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
    });
}
// Start the program
menu();
//# sourceMappingURL=app.js.map